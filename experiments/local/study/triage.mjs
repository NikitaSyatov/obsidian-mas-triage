import {createRequire} from 'node:module';
import fs from 'node:fs';
import {local} from './choice.mjs';
const require=createRequire(import.meta.url);
require('ts-node/register/transpile-only');
const {MultiAgentEngine}=require('../../../src/engines/MultiAgentEngine');
const {SingleAgentEngine}=require('../../../src/engines/SingleAgentEngine');
const {MetricsCollector}=require('../../../src/metrics/MetricsCollector');
const {buildSearchIndex,searchVault,tokenize}=require('../../../src/research/tools/search');
const src=process.argv[2],out='private/bench/triage.jsonl',read=f=>fs.readFileSync(f,'utf8');
const entries=Object.entries(JSON.parse(read(src+'/studex_meta/manifest.json')).files);
const get=([name,x])=>({name,path:x.path,content:read(src+'/studex_vault/'+x.path)});
const base=entries.filter(([,a])=>a.split==='base').map(get),inbox=entries.filter(([,a])=>a.split==='inbox').map(get);
const folders=[...new Set(base.map(n=>n.path.split('/')[0]))].sort();
if(inbox.length!==25||base.length!==105||folders.length!==6)throw Error('Incorrect snapshot');
const index=buildSearchIndex(base),id=n=>n.slice(7,10);
const done=fs.existsSync(out)?fs.readFileSync(out,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[];
const q=await local(process.env.QWEN_PATH||'experiments/local/q.gguf');
try{
for(const note of inbox){
 const words=[...new Set(tokenize(note.content.slice(0,1200)))].filter(x=>index.df.has(x)).sort((a,b)=>index.df.get(a)-index.df.get(b)).slice(0,24);
 const titles=searchVault(words.join(' '),8,index).map(x=>x.title);
 const ctx={folders,tags:folders.map(x=>x.toLowerCase()),noteTitles:titles};
 for(const mode of ['single','parallel']){
  if(done.some(x=>x.id===id(note.name)&&x.mode===mode))continue;
  const trace=[],model='local-qwen',metric=new MetricsCollector();metric.setRunMeta({model});
  const llm={async complete(system,user){
   const result={},start=performance.now(),usage={inputTokens:0,outputTokens:0};
   const pick=async (task,menu)=>{
    const role=mode==='single'?'Inbox assistant. Classify and cross-link.':task==='folder'?'Folder classifier.':'Link specialist.';
    const r=await q.pick(mode+'-'+task,role+' Choose the best '+(task==='folder'?'primary folder':'related existing note')+' for this incoming note:\n'+note.content.slice(0,700),menu);
    usage.inputTokens+=r.usage.inputTokens;usage.outputTokens+=1;
    trace.push({...r.decision,ms:Math.round(performance.now()-start)});return r.i;
   };
   if(user.includes('\nFolders:\n')||user.includes('\nExisting folders:\n')){
    result.folder=folders[await pick('folder',folders)];
    result.tags=[result.folder.toLowerCase()];
   }
   if(user.includes('\nExisting note titles:\n'))result.links=[titles[await pick('link',titles.map(x=>x.slice(13)))]];
   return {text:JSON.stringify(result),usage};
  }};
  const engine=mode==='single'?new SingleAgentEngine(llm,metric,{model,maxTokensPerNote:1024}):
    new MultiAgentEngine(llm,metric,{architecture:'parallel',enabledAgents:['classifier','linker'],model,maxTokensPerNote:1024});
  const t=performance.now(),res=await engine.triage(note,ctx);
  if(!res.folder||!res.links.length||trace.length!==2)throw Error('Incomplete triage');
  const row={id:id(note.name),mode,folder:res.folder,tag:res.tags[0],link:id(res.links[0]),candidates:titles.map(id),ms:Math.round(performance.now()-t),trace,metrics:metric.getAll()};
  fs.appendFileSync(out,JSON.stringify(row)+'\n');console.log(row.id,mode,row.ms);
 }
}
}finally{await q.dispose()}
