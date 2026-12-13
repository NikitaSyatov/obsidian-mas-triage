// Reverse only the ten document options. Repoint the three combinations to the same documents.
import fs from 'node:fs';
import {local} from './choice.mjs';
const m=await local(process.env.QWEN_PATH||'experiments/local/q.gguf');
const base='private/bench/',out=base+'order.jsonl';
const read=f=>fs.readFileSync(f,'utf8').split('\n').filter(Boolean).map(JSON.parse);
const done=new Set(fs.existsSync(out)?read(out).map(r=>r.set+r.id):[]);
try{
for(const set of ['atlas','studex']){
 for(const r of read(base+set+'.jsonl').filter(x=>x.variant==='baseline')){
  if(done.has(set+r.questionId))continue;
  const d=r.answer.trace.steps.find(s=>s.decision?.letter).decision;
  const lines=d.prompt.split('<|im_start|>user\n')[1].split('\nAnswer with the letter only.')[0].split('\n');
  const menu=lines.slice(-14).map(s=>s.slice(3)),task=lines.slice(0,-14).join('\n');
  if(menu[10]!=='Together A and B'||r.initial.length!==10)throw Error('Unexpected menu');
  const reversed=[...menu.slice(0,10).reverse(),'Together J and I','Together J and H','Together I and H',menu[13]];
  const z=await m.pick('baseline',task,reversed);
  const a=d.letter.charCodeAt(0)-65,b=z.i<10?9-z.i:z.i;
  fs.appendFileSync(out,JSON.stringify({set,id:r.questionId,original:d.letter,reversed:z.decision.letter,sameLetter:d.letter===z.decision.letter,sameOption:a===b,reverseMapped:b,trace:z})+'\n');
 }
 console.log(set,'reversed');
}
}finally{await m.dispose()}
