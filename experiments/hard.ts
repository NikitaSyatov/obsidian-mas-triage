import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {FsVaultAdapter} from '../src/vault/FsVaultAdapter';
import {OpenAiLlmClient} from '../src/llm/LlmClient';
import {MetricsCollector} from '../src/metrics/MetricsCollector';
import {ResearchQuestion,ResearchAnswer,ResearchDeps} from '../src/research/types';
import {SelfReflectionEngine,createResearchEngine} from '../src/research/engines';
import {ResearchSession} from '../src/research/session';
import {FinalAnswerPayload} from '../src/research/tools/answer';
import {buildSearchIndex,searchVault} from '../src/research/tools/search';
import {evidenceMetrics} from '../src/research/review';

const root='datasets/atlas_hard';
const read=(p:string)=>fs.readFileSync(p,'utf8');
const json=(p:string)=>JSON.parse(read(p));
const hash=(s:string)=>crypto.createHash('sha256').update(s).digest('hex');
type Q=ResearchQuestion & {required:string[];link_transitions:number;target:unknown};
type Pair={questionId:string;draft:FinalAnswerPayload;valid:boolean};
type Job={q:Q;engine:string;seed?:FinalAnswerPayload};
function save(p:string,v:unknown){
  fs.writeFileSync(p+'.tmp',JSON.stringify(v));fs.renameSync(p+'.tmp',p);
}
async function main(){
  const [mode,out]=process.argv.slice(2);
  assert(['check','critic','hard'].includes(mode));
  const vault=new FsVaultAdapter(root+'/vault');
  const notes=await Promise.all(vault.listAllNotes().map(n=>vault.readNote(n)));
  const searchIndex=buildSearchIndex(notes);
  const qs:Q[]=fs.readdirSync(root+'/test').sort().map(f=>json(root+'/test/'+f));
  const pairs:Pair[]=json(root+'/pairs.json');
  assert.equal(qs.length,32);assert.equal(new Set(qs.map(q=>q.id)).size,32);
  assert.equal(notes.length,128);assert.equal(pairs.length,32);
  const diagnostics=qs.map(q=>{
    const top10=searchVault(q.text,10,searchIndex).map(h=>h.path);
    assert.equal(q.has_trap,q.trap_type!=='none');
    for(const f of q.gold.expectedFacts)assert(searchIndex.byPath.get(f.sourceNote)?.content.includes(f.keyword));
    for(const c of q.gold.expectedContradictions)assert(q.required.includes(c.noteA)&&q.required.includes(c.noteB));
    const seen=new Set(top10);
    if(q.link_transitions){
      assert.equal(q.required.length,q.link_transitions+1);
      assert(top10.includes(q.required[0]));
      assert(q.required.slice(1).every(p=>!seen.has(p)),q.id+' shortcut in Top 10');
      // Traverse *all* links from the initial set at each depth. No gold in graph traversal.
      for(let depth=1;depth<=q.link_transitions;depth++){
        for(const p of [...seen]){
          for(const m of searchIndex.byPath.get(p)!.content.matchAll(/\[\[([a-zA-Z0-9]+)\]\]/g)){
            assert(searchIndex.byPath.has(m[1]+'.md'));seen.add(m[1]+'.md');
          }
        }
        assert(seen.has(q.required[depth]));
        assert(q.required.slice(depth+1).every(p=>!seen.has(p)));
      }
    }
    assert(q.required.every(p=>seen.has(p)),q.id+' unreachable');
    return {id:q.id,group:q.trap_type,top10,required:q.required,completeAtStart:q.required.every(p=>top10.includes(p)),links:q.link_transitions};
  });
  assert.equal(diagnostics.filter(d=>d.completeAtStart).length,20);
  const paired=qs.filter(q=>pairs.some(p=>p.questionId===q.id));
  assert.equal(paired.length,16);
  for(const q of paired){
    const p=pairs.filter(x=>x.questionId===q.id);
    assert.equal(p.length,2);assert.notEqual(p[0].valid,p[1].valid);
    assert.notEqual(p[0].draft.answer,p[1].draft.answer);
    assert.deepEqual(p[0].draft.citations,p[1].draft.citations);
    assert.deepEqual([...p[0].draft.citations].sort(),[...q.required].sort());
  }
  if(mode==='check'){
    if(out)save(out,diagnostics);
    console.log('PASS: 128 notes, 32 tasks, 12 routes of 3-5 documents, 16 matched pairs');return;
  }
  const key=process.env.DEEPSEEK_API_KEY;
  if(!key||!out)throw Error('Use scripts/hard.py');
  const config=json('experiments/configs/atlas.json');
  Object.assign(config,{model:'deepseek-flash',vaultPath:root+'/vault',questionDir:root+'/test',protocol:mode,repeats:1});
  const jobs:Job[]=[];
  if(mode==='critic'){
    config.variants={'valid-draft':{engine:'self-reflection'},'flawed-draft':{engine:'self-reflection'}};
    config.maxLlmCalls=3;
    for(const x of pairs)jobs.push({q:paired.find(q=>q.id===x.questionId)!,engine:x.valid?'valid-draft':'flawed-draft',seed:x.draft});
  }else{
    const ids=Object.keys(config.variants);
    qs.forEach((q,i)=>ids.forEach((_,j)=>jobs.push({q,engine:ids[(i+j)%ids.length]})));
  }
  const llm=new OpenAiLlmClient(key,'https://api.deepseek.com/chat/completions',config.model);
  const runs:unknown[]=[],packet:{reviewId:string;question:Q;answer:unknown}[]=[];
  const template:Record<string,unknown>={};
  function add(q:Q,a:Pick<ResearchAnswer,'text'|'citations'|'gaps'|'evidence'>){
    const reviewId=crypto.randomUUID();
    const flags=(keys:string[])=>Object.fromEntries(keys.map(k=>[k,null]));
    template[reviewId]={facts:flags(q.gold.expectedFacts.map(f=>f.id)),contradictions:flags(q.gold.expectedContradictions.map(c=>c.id)),gaps:flags(q.gold.expectedGaps),allClaimsSupported:null,noIncorrectClaims:null,notes:''};
    packet.push({reviewId,question:q,answer:{text:a.text,citations:a.citations,gaps:a.gaps,evidence:a.evidence?.map(({path,excerpt})=>({path,excerpt}))}});
    return reviewId;
  }
  const payload={config,mode:'real',questions:mode==='critic'?paired:qs,runs,
    promptHash:hash(fs.readdirSync('prompts/research').sort().map(f=>f+read('prompts/research/'+f)).join('\n')),
    vaultHash:hash(JSON.stringify(notes.map(n=>[n.path,n.content]))),manifestHash:hash(read('scripts/hard.sha256.json')),
    initialRetrieval:mode==='critic'?[]:diagnostics};
  const file=(n:string)=>path.join(out,n+'.json');
  assert(!fs.existsSync(file('run')));
  save(file('config'),config);
  for(const {q,engine,seed} of jobs){
    const {engine:base,...opts}=config.variants[engine];
    const deps:ResearchDeps={vault,llm,metrics:new MetricsCollector(),searchIndex,budget:config,config:{...config,...opts}};
    const query={id:q.id,text:q.text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}};
    let answer:ResearchAnswer;
    if(seed){
      const session=new ResearchSession(deps,base,q.id);
      for(const src of seed.citations)session.read(src,'researcher');
      answer=await new SelfReflectionEngine().reviewFrom(session,q.text,seed);
    }else answer=await createResearchEngine(base).solve(query,deps);
    const reviewId=add(q,answer);
    // Initial labels in the paired test were fixed before generation.
    const draftReviewId=!seed && answer.draft?add(q,answer.draft):undefined;
    runs.push({questionId:q.id,repeat:0,engine,answer,reviewId,draftReviewId,structural:evidenceMetrics(answer,q)});
    save(file('run'),payload);save(file('run.review-template'),template);
    save(file('run.review-packet'),packet.sort((a,b)=>a.reviewId.localeCompare(b.reviewId)));
    console.log(runs.length+'/'+jobs.length,q.id,engine,answer.status);
    if(answer.usage.failedCalls)throw Error('Provider failure. Do not retry automatically.');
  }
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
