// Local source-selection experiment. The only model inputs are question and visible excerpts.
// A menu may select one record, a pair, or abstention. A researcher can traverse a selected link.
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
require('ts-node/register/transpile-only');
const {tokenize}=require('../../../src/research/tools/search');
const hash=t=>createHash('sha256').update(t).digest('hex');
const plain=s=>s.replace(/\[\[([^\]]+)\]\]/g,'$1').replace(/\s+/g,' ').trim();
const title=p=>p.split('/').pop().replace(/\.md$/,'');
const abstain={answer:'No matching source.',citations:[],gaps:['Insufficient evidence']};
const unique=xs=>[...new Set(xs)];
function parse(data,u){
 const map=new Map(),add=(p,t)=>{if(t&&(!map.has(p)||map.get(p).length<t.length))map.set(p,t)};
 if(data)for(const e of data.evidence||[])add(e.path,e.excerpt);
 else {
  for(const m of u.matchAll(/^\[\d+\] title: (.+)\ncontent: ([\s\S]*?)(?=\n\n\[\d+\] title: |$END$)/gm))add(m[1],m[2]);
  if(u.includes('\nNOTES ('))for(const m of u.split(/\n\n(?=\[\d+\] title: )/).slice(1)) {
    const z=m.match(/^\[\d+\] title: (.+)\ncontent: ([\s\S]*)$/);if(z)add(z[1],z[2]);
  }
  for(const m of u.matchAll(/^Observation: (\[.*\])$/gm))for(const h of JSON.parse(m[1]))add(h.title,h.snippet);
  for(const m of u.split(/\nThought: /).slice(1)){
   const z=m.match(/Action: read\((.+)\)\nObservation: ([\s\S]*?)(?:\nRespond with|$)/);
   if(z&&!z[2].startsWith('Note not found:'))add(z[1],z[2]);
  }
 }
 return [...map].map(([path,text])=>({path,text}));
}
function windowOf(text,q){
 const str=plain(text),terms=unique(tokenize(q)),low=str.toLowerCase();
 let score=-1,part='';
 for(let i=0;i<str.length;i+=75){
  const block=low.slice(i,i+155),s=terms.filter(t=>block.includes(t)).length;
  if(s>score){score=s;part=str.slice(i,i+155)}
 }
 return part;
}
export function client(qwen,cacheFile){
 const cache=new Map();
 if(fs.existsSync(cacheFile))for(const l of fs.readFileSync(cacheFile,'utf8').trim().split('\n').filter(Boolean)){
  const [k,v]=JSON.parse(l);cache.set(k,Promise.resolve(v));
 }
 async function complete(sys,u,{agent,prompt}){
  const data=u.startsWith('{')?JSON.parse(u):null;
  const question=data?.question??u.replace(/^QUESTION: /,'').split('\n')[0];
  const sub=u.match(/Assigned subtask: (.*)/)?.[1]||'';
  const docs=parse(data,u);
  const qs=unique(tokenize(question)),half=Math.ceil(qs.length/2);
  const tail=qs.slice(-Math.max(3,half)).join(' ')||question;
  const search=query=>({action:'search',actionInput:query});
  const fixed=(v,why)=>({text:JSON.stringify(v),usage:{inputTokens:0,outputTokens:0,actualModel:'rule'},decision:{rule:why,ms:0}});
  async function pick(task,options,fn){
   const key=hash(JSON.stringify([task,options])),hit=cache.has(key);
   if(!hit)cache.set(key,(async()=>{
     const start=performance.now(),r=await qwen.pick(agent,task,options);
     r.decision.ms=Math.round(performance.now()-start);
     fs.appendFileSync(cacheFile,JSON.stringify([key,r])+'\n');return r;
   })());
   const r=await cache.get(key);
   return {text:JSON.stringify(fn(r.i)),decision:{...r.decision,role:agent,hit,key},usage:r.usage};
  }
  if(agent==='planner')return pick(question+'\nPick a search plan.',['Original + last concepts','Original + first concepts'],i=>({tasks:['full',i?'prefix':'suffix']}));
  const act=prompt.endsWith('/react.system.md');
  if(act&&!u.includes('Observation:'))return fixed(search(sub==='suffix'?tail:sub==='prefix'?qs.slice(0,Math.max(3,half)).join(' '):question),'initial query');
  const cards=docs.map(d=>windowOf(d.text,question));
  if(agent==='critic'){
   return pick(question+'\nDraft sources: '+data.draft.answer.slice(0,270)+'\nAvailable: '+cards.slice(0,3).map(x=>x.slice(0,75)).join(' | ')+'\nIs the evidence sufficient?',
    ['Accept the record selection','Find additional sources and revise'],i=>i?
    {verdict:'needs_research',issues:['Evidence may be incomplete'],followUpQueries:[tail]}:{verdict:'accept',issues:[],followUpQueries:[]});
  }
  if(agent==='aggregator'){
   const bs=data.branches.filter(Boolean);
   if(!bs.length)return fixed(abstain,'no candidates');
   const options=bs.map(b=>b.answer.slice(0,185));
   options.push('Combine both source sets');
   return pick(question+(data.evidence?'\nSources: '+cards.slice(0,4).map(x=>x.slice(0,82)).join(' | '):'')+'\nSelect supporting evidence.',options,i=>bs[i]||{
    answer:unique(bs.map(x=>x.answer)).join(' / '),citations:unique(bs.flatMap(b=>b.citations)),gaps:[]});
  }
  if(!docs.length)return fixed(act?{action:'finish',finalAnswer:abstain}:abstain,'empty retrieval');
  const read=[...u.matchAll(/^Action: read\((.+)\)$/gm)].map(m=>m[1]);
  const links=d=>[...d.text.matchAll(/\[\[([^|\]#]+)|Alias: ([A-Za-z]+)/g)].map(m=>m[1]||m[2]).filter(x=>!read.includes(x));
  const candidates=docs.slice(0,10),names=candidates.map((d,i)=>cards[i].slice(0,114));
  const sets=candidates.map((_,i)=>[i]);
  for(let i=0;i<Math.min(3,candidates.length);i++)for(let j=i+1;j<Math.min(3,candidates.length);j++){
   names.push('Together '+String.fromCharCode(65+i)+' and '+String.fromCharCode(65+j));sets.push([i,j]);
  }
  names.push('No qualifying source');
  const instruction=data?.critique?'\nRecheck after criticism.':'';
  return pick(question+instruction+'\nChoose evidence. Check date, scope, status and source. Follow a relevant pointer when necessary.',names,i=>{
    const chosen=(sets[i]||[]).map(j=>docs[j]);
    if(act&&read.length<4){
     const pointer=chosen.flatMap(links).find(x=>!docs.some(d=>title(d.path)===x));
     if(pointer&&!u.includes('Action: search('+pointer+')')){
      if(chosen.some(d=>d.text.includes('Alias: '+pointer)))return search(pointer);
      return {action:'read',actionInput:pointer};
     }
    }
    const selected=[...chosen];
    for(let k=docs.length-1;k>=0;k--){
     const d=docs[k];
     if(!selected.includes(d)&&selected.some(x=>d.text.includes('[['+title(x.path)+']]')||d.text.includes('Alias: '+title(x.path)+'.')))selected.unshift(d);
    }
    const finalAnswer=chosen.length?{answer:selected.map(x=>windowOf(x.text,question)).join(' | '),citations:selected.map(x=>x.path),gaps:[]}:abstain;
    return act?{action:'finish',finalAnswer}:finalAnswer;
  });
 }
 return {complete};
}
