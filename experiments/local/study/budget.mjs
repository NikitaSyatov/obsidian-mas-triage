import {local} from './choice.mjs';
import {client} from './adapter.mjs';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
require('ts-node/register/transpile-only');
const {createResearchEngine}=require('../../../src/research/engines');
const {buildSearchIndex,searchVault}=require('../../../src/research/tools/search');
const {MetricsCollector}=require('../../../src/metrics/MetricsCollector');
const root='private/bench/',read=f=>fs.readFileSync(f,'utf8'),load=f=>JSON.parse(read(f));
const hash=t=>createHash('sha256').update(t).digest('hex');
const cfg={...load('experiments/configs/atlas.json'),model:'local-qwen'};
const fingerprint=hash(['choice','adapter','run'].map(k=>read('experiments/local/study/'+k+'.mjs')).join('')+JSON.stringify(cfg));
// The same greedy model and decision cache are used. Shorten only the global limit.
cfg.maxLlmCalls=6;
const qwen=await local(process.env.QWEN_PATH||'experiments/local/q.gguf');
try{
const llm=client(qwen,root+fingerprint+'.cache');
for(const set of process.argv.slice(2)){
 if(!['atlas','atlas_hard','studex','stress'].includes(set))throw Error(set);
 const dir=set.startsWith('atlas')?'datasets/'+set:root+set;
 const notes=fs.readdirSync(dir+'/vault').filter(f=>f.endsWith('.md')).sort().map(path=>({path,content:read(dir+'/vault/'+path)}));
 const questions=fs.readdirSync(dir+'/test').filter(f=>f.endsWith('.json')).sort().map(p=>load(dir+'/test/'+p));
 const index=buildSearchIndex(notes),out=root+set+'-six.jsonl',variants=Object.entries(cfg.variants);
 const spec=JSON.stringify({fingerprint,notes:hash(JSON.stringify(notes)),questions:hash(JSON.stringify(questions)),cfg});
 if(fs.existsSync(out+'.meta')&&read(out+'.meta')!==spec)throw Error('Different experiment. Use a fresh private/bench');
 fs.writeFileSync(out+'.meta',spec);
 const done=new Set(fs.existsSync(out)?read(out).split('\n').filter(Boolean).map(l=>{const r=JSON.parse(l);return r.questionId+'/'+r.variant}):[]);
 for(let n=0;n<questions.length;n++){
  const q=questions[n],initial=searchVault(q.text,10,index).map(x=>x.path);
  for(let j=0;j<variants.length;j++){
   const [variant,{engine,...patch}]=variants[(n+j)%variants.length];
   if(variant.startsWith('no-'))continue;
   if(done.has(q.id+'/'+variant))continue;
   const metrics=new MetricsCollector();metrics.setRunMeta({model:'local-qwen'});
   const answer=await createResearchEngine(engine).solve({id:q.id,text:q.text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}},
    {searchIndex:index,llm,metrics,config:{...cfg,...patch},budget:cfg});
   if(answer.usage.failedCalls)throw Error(JSON.stringify(answer.trace.steps.filter(x=>x.content.startsWith('LLM call failed'))));
   fs.appendFileSync(out,JSON.stringify({set,questionId:q.id,variant,initial,answer})+'\n');
  }
  console.log(set,q.id,new Date().toISOString());
 }
}
}finally{await qwen.dispose()}
