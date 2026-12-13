import {createRequire} from 'node:module';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {local} from './model.mjs';
const require=createRequire(import.meta.url);
require('ts-node/register/transpile-only');
const {createResearchEngine}=require('../../src/research/engines');
const {buildSearchIndex,searchVault}=require('../../src/research/tools/search');
const {FsVaultAdapter}=require('../../src/vault/FsVaultAdapter');
const {MetricsCollector}=require('../../src/metrics/MetricsCollector');
const split=process.argv[2]||'dev';
if(!['dev','test'].includes(split))throw Error('Use dev or test');
const root='datasets/atlas/',out='results/final/'+split+'.jsonl';
const read=p=>fs.readFileSync(p,'utf8');
const hash=t=>createHash('sha256').update(t).digest('hex');
const cfg=JSON.parse(read('experiments/configs/atlas.json'));
const llm=await local(process.env.QWEN_PATH||'experiments/local/q.gguf');
try{
const v=new FsVaultAdapter(root+'vault'),notes=await Promise.all(v.listAllNotes().map(x=>v.readNote(x)));
const index=buildSearchIndex(notes);
const questions=fs.readdirSync(root+split).sort().map(p=>JSON.parse(read(root+split+'/'+p)));
const meta={...cfg,model:'local-qwen',mode:'local-extractive',modelHash:hash(fs.readFileSync(process.env.QWEN_PATH||'experiments/local/q.gguf')),adapterHash:hash(read('experiments/local/model.mjs')),vaultHash:hash(JSON.stringify(notes)),questionHash:hash(JSON.stringify(questions)),threads:4};
fs.mkdirSync('results/final',{recursive:true});
if(fs.existsSync(out))throw Error('Output already exists. Move it before a new run.');
fs.writeFileSync(out.replace('.jsonl','.meta.json'),JSON.stringify(meta,null,2));
const variants=Object.entries(cfg.variants);
for(let n=0;n<questions.length;n++){
 const q=questions[n],initial=searchVault(q.text,10,index).map(x=>x.path);
 for(let j=0;j<variants.length;j++){
  const [variant,{engine,...patch}]=variants[(j+n)%variants.length];
  const metrics=new MetricsCollector();metrics.setRunMeta({model:'local-qwen'});
  const answer=await createResearchEngine(engine).solve({id:q.id,text:q.text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}},
   {vault:v,searchIndex:index,llm,metrics,config:{...meta,...patch},budget:cfg});
  fs.appendFileSync(out,JSON.stringify({questionId:q.id,repeat:0,variant,engine,initial,answer})+'\n');
  console.log(q.id,variant,answer.status,answer.text.slice(0,85),answer.usage.wallClockMs);
  if(answer.usage.failedCalls)throw Error('Inference failed. Inspect trace');
 }
}
}finally{await llm.dispose()}
