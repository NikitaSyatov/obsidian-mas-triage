import {describe,it,expect} from 'vitest';
import {createResearchEngine} from '../../src/research/engines';
import {ResearchSession} from '../../src/research/session';
import {buildSearchIndex,searchVault} from '../../src/research/tools/search';
import {MetricsCollector} from '../../src/metrics/MetricsCollector';
import {billed} from '../../src/metrics/cost';
import {FsVaultAdapter} from '../../src/vault/FsVaultAdapter';
import {ResearchDeps} from '../../src/research/types';
import * as fs from 'fs';
const q={id:'unit',text:'Question',gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}};
const accept={verdict:'accept',issues:[],followUpQueries:[]};
const ask={verdict:'needs_research',issues:['gap'],followUpQueries:['Seal']};
const draft={action:'finish',finalAnswer:{answer:'No proof',citations:[],gaps:['unknown']}};
function make(responses:any[],cfg:any={}):ResearchDeps{
 const llm={complete:async()=>({text:JSON.stringify(responses.shift()),usage:{inputTokens:20,outputTokens:4}})};
 return {vault:new FsVaultAdapter('datasets/atlas/vault'),metrics:new MetricsCollector(),llm,
 searchIndex:buildSearchIndex([{path:'A.md',content:'Seal'+' '.repeat(1996)+'next',frontmatter:{}}]),
 budget:{maxLlmCalls:12,maxUsd:.05},config:{model:'gpt-4o-mini',maxTokensPerCall:100,...cfg}};
}
const run=(xs:any[],cfg:any={})=>createResearchEngine('self-reflection').solve(q,make(xs,cfg));
describe('Final protocol',()=>{
 it('switch and zero disable critic with identical draft',async()=>{
  for(const cfg of [{reflectionEnabled:false},{maxReflectionIterations:0}]){
   const a=await run([draft,accept],cfg);expect(a.usage.llmCalls).toBe(1);expect(a.status).toBe('completed');expect(a.reflection?.stop).toBe('disabled');
  }
 });
 it('counts checks, preserves snapshots, and reconciles usage',async()=>{
  const a=await run([draft,ask,{answer:'Seal [[A.md]]'},accept]);
  expect(a.reflection?.iterations[0].before?.answer).toBe('No proof');expect(a.reflection?.iterations[0].after?.answer).toContain('Seal');
  expect(a.reflection?.iterations[0].critique?.issues).toEqual(['gap']);
  expect(a.reflection?.iterations.map(x=>x.usage.inputTokens)).toEqual([40,20]);expect(a.usage.inputTokens).toBe(80);
  expect(a.trace.steps.filter(x=>x.usage).every(x=>Number.isFinite(x.wallClockMs))).toBe(true);
  expect(a.status).toBe('completed');expect(a.draft?.evidence).toHaveLength(0);
 });
 it('enforces iteration limit and rejects unreviewed output',async()=>{
  const a=await run([draft,ask],{maxReflectionIterations:1});expect(a.status).toBe('unverified');expect(a.usage.llmCalls).toBe(2);
  await expect(run([draft],{maxReflectionIterations:-1})).rejects.toThrow();
 });
 it('disables extra searches while preserving revision and recheck',async()=>{
  const a=await run([draft,ask,{answer:'Revised'},accept],{allowFollowUpSearch:false});
  expect(a.trace.steps.filter(x=>x.tool)).toHaveLength(0);expect(a.usage.llmCalls).toBe(4);expect(a.status).toBe('completed');
 });
 it('supports offsets within the index only',()=>{
  const sess=new ResearchSession(make([]),'react','unit');expect(sess.read('A.md@2000','test')).toBe('next');
  expect(sess.read('../A.md@2000','test')).toContain('Note not found');
 });
 it('peak, off-peak and cache',()=>{
  const u={inputTokens:1000000,outputTokens:0,cachedTokens:500000};
  expect(billed('deepseek-flash',{...u,requestedAt:'2026-12-13T02:00:00Z'})).toBeCloseTo(.0765);
  expect(billed('deepseek-flash',{...u,requestedAt:'2026-12-14T02:00:00Z'})).toBeCloseTo(.153);
 });
 it('projects disjoint, sources exist, bridge targets outside initial retrieval',async()=>{
  const v=new FsVaultAdapter('datasets/atlas/vault');const idx=buildSearchIndex(await Promise.all(v.listAllNotes().map(x=>v.readNote(x))));
  expect(idx.docs).toHaveLength(130); const ids=new Set();
  for(const split of ['dev','test'])for(const f of fs.readdirSync('datasets/atlas/'+split)){
   const t=JSON.parse(fs.readFileSync('datasets/atlas/'+split+'/'+f,'utf8'));
   expect(ids.has(t.family_id)).toBe(false);ids.add(t.family_id);expect(t.has_trap).toBe(t.trap_type!=='none');
   for(const g of t.gold.expectedFacts)expect(idx.byPath.get(g.sourceNote)?.content).toContain(g.keyword);
   const top=searchVault(t.text,10,idx).map(x=>x.path);
   if(t.required.length===2){expect(top).toContain(t.required[0]);expect(top).not.toContain(t.required[1]);}
  }
  expect(ids.size).toBe(29);
 });
 it('triage canonical links and tags are all selectable',async()=>{
  const v=new FsVaultAdapter('datasets/synthetic_vault');const ctx=await v.getVaultContext();
  for(const f of fs.readdirSync('datasets/gold')){
   const g=JSON.parse(fs.readFileSync('datasets/gold/'+f,'utf8'));
   for(const t of g.expectedTags)expect(ctx.tags).toContain(t);
   for(const n of g.expectedLinks)expect(ctx.noteTitles).toContain(n);
  }
 });
});
