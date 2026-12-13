// Exploratory analysis after primary protocol. Share all inputs, change only maxSteps.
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
const base=JSON.parse(fs.readFileSync('results/final/test.meta.json','utf8'));
const out='results/final/one-step.jsonl';
if(fs.existsSync(out))throw Error('Move the previous one-step file first.');
const llm=await local(process.env.QWEN_PATH||'experiments/local/q.gguf');
try{
for(const p of fs.readdirSync('datasets/atlas/test').sort()){
 const {id,text}=JSON.parse(fs.readFileSync('datasets/atlas/test/'+p,'utf8'));
 const answer=await createResearchEngine('react').solve({id,text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}},
 {vault,searchIndex,llm,metrics:new MetricsCollector(),config:{...base,maxSteps:2},budget:base});
 if(answer.usage.failedCalls)throw Error('Failed request');
 fs.appendFileSync(out,JSON.stringify({questionId:id,variant:'react-one-tool',maxSteps:2,answer})+'\n');
}
}finally{await llm.dispose()}
