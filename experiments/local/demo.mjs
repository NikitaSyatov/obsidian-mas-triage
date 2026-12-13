import {createRequire} from 'node:module';
import fs from 'node:fs';
import {local} from './model.mjs';
const require=createRequire(import.meta.url);
require('ts-node/register/transpile-only');
const {createResearchEngine}=require('../../src/research/engines');
const {buildSearchIndex}=require('../../src/research/tools/search');
const {FsVaultAdapter}=require('../../src/vault/FsVaultAdapter');
const {MetricsCollector}=require('../../src/metrics/MetricsCollector');
const vault=new FsVaultAdapter('datasets/atlas/vault');
const searchIndex=buildSearchIndex(await Promise.all(vault.listAllNotes().map(x=>vault.readNote(x))));
const cfg={...JSON.parse(fs.readFileSync('experiments/configs/atlas.json','utf8')),model:'local-qwen'};
const id=process.argv[2]||'test_09';
if(!/^test_(0[1-9]|1\d|2[0-4])$/.test(id))throw Error('Use test_01 through test_24');
const {text}=JSON.parse(fs.readFileSync('datasets/atlas/test/'+id+'.json','utf8'));
console.log(text);
const llm=await local(process.env.QWEN_PATH||'experiments/local/q.gguf');
try{
for(const engine of ['baseline','react','parallel-research','self-reflection']){
 console.log('\n'+engine);
 const a=await createResearchEngine(engine).solve({id,text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}},
 {vault,searchIndex,llm,metrics:new MetricsCollector(),config:cfg,budget:cfg});
 if(a.usage.failedCalls)throw Error('Failed request');
 for(const s of a.trace.steps)if(s.decision)console.log(s.agent,'→',s.decision.chosen);
 console.log('=>',a.text, a.usage.wallClockMs+' ms');
}
}finally{await llm.dispose()}
