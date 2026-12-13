/** Transport fixture only. No HTTP, paid calls or production credentials. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const cp=require('node:child_process');
if(process.env.MAS_CONTRACT==='fixture'){
 global.fetch=async(url,request)=>{
  assert.equal(url,'https://api.deepseek.com/chat/completions');
  assert.equal(request.headers.Authorization,'Bearer sentinel-test-only');
  assert.equal(request.redirect,'error');
  const q=JSON.parse(request.body);
  assert.equal(q.model,'deepseek-flash');assert.equal(q.thinking.type,'disabled');
  const s=q.messages[0].content;
  let output={answer:'fixture',citations:[],gaps:[]};
  if(s.includes('Раздели вопрос'))output={tasks:['first','second']};
  else if(s.includes('независимый критик'))output={verdict:'accept',issues:[],followUpQueries:[]};
  else if(s.includes('Thought → Action'))output={action:'finish',finalAnswer:output};
  return {ok:true,json:async()=>({model:q.model,choices:[{message:{content:JSON.stringify(output)}}],usage:{prompt_tokens:100,completion_tokens:10,prompt_cache_hit_tokens:20}})};
 };
}else{
 const temp=fs.mkdtempSync(path.join(process.cwd(),'contract-'));
 try{
 const c=JSON.parse(fs.readFileSync('experiments/configs/atlas.json'));
 Object.assign(c,{model:'deepseek-flash',vaultPath:'datasets/atlas/vault',questionDir:'datasets/atlas/dev'});
 const config=path.join(temp,'config.json'),out=path.join(temp,'run.json');
 fs.writeFileSync(config,JSON.stringify(c));
 function run(extra){
  cp.execFileSync(process.execPath,['-r','ts-node/register/transpile-only','-r',__filename,'experiments/research_benchmark.ts','--config',config,'--out',out,...extra],{env:{...process.env,MAS_CONTRACT:'fixture',DEEPSEEK_API_KEY:'sentinel-test-only',LLM_BASE_URL:'https://invalid.invalid'}});
 }
 run([]);
 const data=JSON.parse(fs.readFileSync(out));assert.equal(data.runs.length,35);
 const template=path.join(temp,'run.review-template.json');
 const reviews=JSON.parse(fs.readFileSync(template));
 for(const r of Object.values(reviews)){
  for(const k of ['facts','contradictions','gaps'])for(const f in r[k])r[k][f]=false;
  r.noIncorrectClaims=false;r.allClaimsSupported=false;r.notes='fixture only';
 }
 fs.writeFileSync(template,JSON.stringify(reviews));run(['--score',template]);
 const summary=JSON.parse(fs.readFileSync(path.join(temp,'run.scored.json'))).summary;
 assert.equal(summary.length,7);assert(summary.every(r=>r.costPerSuccess===null&&r.n===5&&r.costKnownLowerBound>0));
 for(const f of fs.readdirSync(temp))assert(!fs.readFileSync(path.join(temp,f),'utf8').includes('sentinel-test-only'));
 console.log('PASS: offline provider fixture, 35 results, 7 summaries, no credential in exports');
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
}
