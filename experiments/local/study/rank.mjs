import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
require('ts-node/register/transpile-only');
const {buildSearchIndex,searchVault,tokenize}=require('../../../src/research/tools/search');
const root='private/bench/',read=f=>fs.readFileSync(f,'utf8'),load=f=>JSON.parse(read(f));
const links=load(root+'mapping.json'),traps=new Set(links.decoys),scores=[];
for(const group of ['atlas','atlas_hard','studex','stress','size_control','withdrawn','out_of_scope']){
 const dir=group.startsWith('atlas')?'datasets/'+group:root+(group==='studex'?'studex':'stress');
 let data=fs.readdirSync(dir+'/vault').filter(f=>f.endsWith('.md')).sort().map(path=>({path,content:read(dir+'/vault/'+path)}));
 if(group==='withdrawn'||group==='out_of_scope')data=data.filter(x=>!traps.has(x.path)||links.decoys.indexOf(x.path)%2===Number(group==='out_of_scope'));
 if(group==='size_control')data=data.map(x=>traps.has(x.path)?{...x,content:tokenize(x.content).map(()=>'zzcontrol').join(' ')}:x);
 const index=buildSearchIndex(data);
 for(const file of fs.readdirSync(dir+'/test').filter(f=>f.endsWith('.json')).sort()){
  const q=load(dir+'/test/'+file),hits=searchVault(q.text,10,index).map(x=>x.path);
  const gold=q.required,first=i=>i<0?null:i+1;
  const ranks=gold.map(p=>first(hits.indexOf(p))),all=k=>gold.length?Number(ranks.every(i=>i&&i<=k)):null;
  scores.push({group,id:q.id,category:q.native_type||q.trap_type,required:gold.length,size:data.length,
   top1:gold.length?Number(gold.includes(hits[0])):null,top3:all(3),top10:all(10),
   recall10:gold.length?ranks.filter(Boolean).length/gold.length:null,firstTrap:Number(traps.has(hits[0])),trapCount:hits.filter(p=>traps.has(p)).length,
   ranks,top:hits});
 }
}
fs.writeFileSync(root+'rank.json',JSON.stringify(scores,null,2));
for(const g of new Set(scores.map(x=>x.group))){
 const rs=scores.filter(x=>x.group===g&&x.required);
 console.log(g,rs.length,...['top1','top3','top10','firstTrap'].map(k=>rs.reduce((n,r)=>n+r[k],0)));
}
