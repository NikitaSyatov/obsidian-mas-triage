import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { FsVaultAdapter } from '../src/vault/FsVaultAdapter';
import { OpenAiLlmClient } from '../src/llm/LlmClient';
import { MetricsCollector } from '../src/metrics/MetricsCollector';
import { createResearchEngine, RESEARCH_ENGINE_IDS } from '../src/research/engines';
import { buildSearchIndex, searchVault } from '../src/research/tools/search';
import { evidenceMetrics, scoreReview, SemanticReview } from '../src/research/review';
import { ResearchAnswer, ResearchQuestion } from '../src/research/types';
import { getPricingFor } from '../src/metrics/cost';
const args=process.argv.slice(2); const arg=(k:string,d:string)=>args.includes(k)?args[args.indexOf(k)+1]:d;
const write=(p:string,v:any)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');};
function variants(c:any):Record<string,{engine:string;[k:string]:any}>{
 return c.variants??Object.fromEntries(RESEARCH_ENGINE_IDS.map(engine=>[engine,{engine}]));
}
async function main(){
  const out=arg('--out','experiments/results/benchmark.json');
  if(args.includes('--score')) {
    const run=JSON.parse(fs.readFileSync(out,'utf8')); const ids=Object.keys(variants(run.config));const expected=new Set<string>();
    for(const q of run.questions)for(let i=0;i<run.config.repeats;i++)for(const v of ids)expected.add(JSON.stringify([q.id,i,v]));
    for(const r of run.runs)if(!expected.delete(JSON.stringify([r.questionId,r.repeat,r.engine])))throw Error('Duplicate or unexpected result');
    if(expected.size) throw new Error('Benchmark incomplete'); const reviews:Record<string,SemanticReview>=JSON.parse(fs.readFileSync(arg('--score',''),'utf8'));
    const rows=run.runs.map((r:any)=>{const review=reviews[r.reviewId]; if(!review && !r.error) throw new Error(`Missing review ${r.reviewId}`); const q=run.questions.find((q:any)=>q.id===r.questionId); const score=r.error?{quality:0,success:false}:scoreReview(r.answer,q,review);
      let draftScore;
      if(r.draftReviewId){const dr=reviews[r.draftReviewId];if(!dr)throw new Error(`Missing draft review ${r.draftReviewId}`);const draft={...r.answer,...r.answer.draft,status:r.answer.draft.status??'unverified',trace:{steps:[]}};draftScore=scoreReview(draft,q,dr);}
      return {...r,score,draftScore};});
    const summary=ids.map(engine=>{const rs=rows.filter((r:any)=>r.engine===engine); const n=rs.length; const sum=(f:(r:any)=>number)=>rs.reduce((a:number,r:any)=>a+f(r),0); const successes=sum(r=>Number(r.score.success)); const unknown=rs.some((r:any)=>r.answer.usage.failedCalls>0||r.error); const cost=sum(r=>r.answer.usage.costUsd); return {engine,n,quality:sum(r=>r.score.quality)/n,successRate:successes/n,firstAttemptSuccess:rs.filter((r:any)=>r.repeat===0&&r.score.success).length/rs.filter((r:any)=>r.repeat===0).length,meanMs:sum(r=>r.answer.usage.wallClockMs)/n,meanInputTokens:sum(r=>r.answer.usage.inputTokens)/n,meanOutputTokens:sum(r=>r.answer.usage.outputTokens)/n,costKnownLowerBound:cost,costPerSuccess:successes&&!unknown?cost/successes:null,unknownFailedCallCost:unknown};});
    const reflected=rows.filter((r:any)=>r.draftScore&&r.engine==="self-reflection");const reflection=reflected.length?{n:reflected.length,meanQualityDelta:reflected.reduce((a:number,r:any)=>a+r.score.quality-r.draftScore.quality,0)/reflected.length,corrected:reflected.filter((r:any)=>!r.draftScore.success&&r.score.success).length,regressed:reflected.filter((r:any)=>r.draftScore.success&&!r.score.success).length}:null;
    write(out.replace(/\.json$/,'')+'.scored.json',{summary,reflection,rows}); console.table(summary); return;
  }
  const c=JSON.parse(fs.readFileSync(arg('--config','experiments/configs/research_benchmark.json'),'utf8'));
  if(fs.existsSync(out))throw Error('Output already exists');
  const ds=c.model.startsWith('deepseek-');
  const key=ds?process.env.DEEPSEEK_API_KEY:process.env.OPENAI_API_KEY; if(!key) throw new Error('Real benchmark requires API key; no mock substitution');
  const vault=new FsVaultAdapter(c.vaultPath); const refs=vault.listAllNotes(); if(!refs.length) throw new Error('Empty vault');
  const notes=await Promise.all(refs.map(r=>vault.readNote(r))); const index=buildSearchIndex(notes);
  const questions:ResearchQuestion[]=fs.readdirSync(c.questionDir).filter((f:string)=>f.endsWith('.json')).sort().map((f:string)=>JSON.parse(fs.readFileSync(path.join(c.questionDir,f),'utf8')));
  if(!questions.length||new Set(questions.map(q=>q.id)).size!==questions.length) throw new Error('Missing or duplicate questions');
  for(const q of questions) {if(!q.text||!q.gold||!q.gold.expectedFacts.length&&!q.gold.expectedGaps.length) throw new Error(`Missing rubric ${q.id}`); for(const p of [...q.gold.expectedFacts.map(f=>f.sourceNote),...q.gold.expectedContradictions.flatMap(x=>[x.noteA,x.noteB])]) if(!index.byPath.has(p)) throw new Error(`Missing source ${p}`);}
  const llm=new OpenAiLlmClient(key,ds?'https://api.deepseek.com/chat/completions':undefined,c.model);
  const runs:any[]=[]; const reviewTemplate:Record<string,any>={}; const reviewPacket:any[]=[];
  const promptHash=crypto.createHash('sha256').update(fs.readdirSync('prompts/research').sort().map(f=>f+fs.readFileSync(path.join('prompts/research',f),'utf8')).join('\n')).digest('hex');
  const payload={config:c,promptHash,pricing:getPricingFor(c.model),mode:'real',questions,vaultHash:crypto.createHash('sha256').update(JSON.stringify(notes.map(n=>[n.path,n.content]))).digest('hex'),initialRetrieval:questions.map(q=>({id:q.id,top10:searchVault(q.text,10,index).map(h=>h.path)})),runs};
  for(const q of questions) for(let repeat=0;repeat<c.repeats;repeat++) for(const engine of Object.keys(variants(c))){
    const {engine:base,...opts}=variants(c)[engine];
    const metrics=new MetricsCollector();metrics.setRunMeta({model:c.model});const start=performance.now();let answer:ResearchAnswer;let error:string|undefined;
    try {answer=await createResearchEngine(base).solve({id:q.id,text:q.text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}}, {vault,llm,metrics,searchIndex:index,budget:c,config:{...c,...opts}});}
    catch(e){error=String(e);const ms=metrics.getAll();answer={text:'',citations:[],gaps:[],trace:{steps:[]},status:'incomplete',usage:{inputTokens:ms.reduce((a,m)=>a+m.inputTokens,0),outputTokens:ms.reduce((a,m)=>a+m.outputTokens,0),costUsd:ms.reduce((a,m)=>a+m.costUsd,0),wallClockMs:performance.now()-start}};}
    const reviewId=crypto.randomUUID();const draftReviewId=answer.draft?crypto.randomUUID():undefined;runs.push({questionId:q.id,repeat,engine,reviewId,draftReviewId,answer,error,structural:evidenceMetrics(answer,q)});
    if(!error){reviewTemplate[reviewId]={facts:Object.fromEntries(q.gold.expectedFacts.filter(f=>f.expected!==false).map(f=>[f.id,null])),contradictions:Object.fromEntries(q.gold.expectedContradictions.map(f=>[f.id,null])),gaps:Object.fromEntries(q.gold.expectedGaps.map(f=>[f,null])),allClaimsSupported:null,noIncorrectClaims:null,notes:''};reviewPacket.push({reviewId,question:q,answer:{text:answer.text,citations:answer.citations,gaps:answer.gaps,evidence:answer.evidence?.map(({path,excerpt})=>({path,excerpt}))}});}
    if(draftReviewId && answer.draft){reviewTemplate[draftReviewId]=JSON.parse(JSON.stringify(reviewTemplate[reviewId]));reviewPacket.push({reviewId:draftReviewId,question:q,answer:{...answer.draft,evidence:answer.draft.evidence.map(({path,excerpt})=>({path,excerpt}))}});}
    write(out,payload);write(out.replace(/\.json$/,'')+'.review-template.json',reviewTemplate);write(out.replace(/\.json$/,'')+'.review-packet.json',reviewPacket.sort((a,b)=>a.reviewId.localeCompare(b.reviewId))); console.log(q.id,repeat,engine,answer.status);
    if(error||answer.usage.failedCalls) throw Error('Stopped after failed request. Partial results retained.');
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
