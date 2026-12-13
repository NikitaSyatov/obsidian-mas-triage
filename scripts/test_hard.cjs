/** Offline protocol test only. Imports no production credentials. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
if(process.env.HARD_FIXTURE==='offline'){
 global.fetch=async (url,req)=>{
  assert.equal(url,'https://api.deepseek.com/chat/completions');
  assert.equal(req.headers.Authorization,'Bearer sentinel-fixture-only');
  const body=JSON.parse(req.body),[system,user]=body.messages.map(m=>m.content);
  assert(!/expectedFacts|expectedContradictions|trap_type|flawed-draft|valid-draft|hard_[0-9]/.test(user));
  let answer={answer:'fixture',citations:[],gaps:[]};
  if(system.includes('Раздели вопрос'))answer={tasks:['first','second']};
  else if(system.includes('независимый критик')){
   const x=JSON.parse(user);
   assert.deepEqual(Object.keys(x).sort(),['draft','evidence','question']);
   if(x.draft.answer==='fixture')answer={verdict:'accept',issues:[],followUpQueries:[]};
   else answer={verdict:'needs_research',issues:['fixture issue'],followUpQueries:['production']};
  }else if(system.includes('Thought → Action'))answer={action:'finish',finalAnswer:answer};
  return {ok:true,json:async()=>({model:'deepseek-flash',choices:[{message:{content:JSON.stringify(answer)}}],usage:{prompt_tokens:100,completion_tokens:10,prompt_cache_hit_tokens:0}})};
 };
}else{
 const temp=fs.mkdtempSync(path.join(process.cwd(),'hard-fixture-'));
 try{
  for(const mode of ['critic','hard']){
   const dir=path.join(temp,mode);fs.mkdirSync(dir);
   const env={PATH:process.env.PATH,HOME:process.env.HOME,HARD_FIXTURE:'offline',DEEPSEEK_API_KEY:'sentinel-fixture-only'};
   const node=(...args)=>cp.execFileSync(process.execPath,['-r','ts-node/register/transpile-only','-r',__filename,...args],{env});
   const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name+'.json'),'utf8'));
   node('experiments/hard.ts',mode,dir);
   const d=read('run'),packet=read('run.review-packet'),reviews=read('run.review-template');
   assert.equal(d.runs.length,mode==='critic'?32:224);
   assert.equal(packet.length,mode==='critic'?32:320);
   assert.deepEqual(packet.map(x=>x.reviewId).sort(),Object.keys(reviews).sort());
   if(mode==='critic'){
    for(const x of d.runs){
     const a=x.answer,it=a.reflection.iterations;
     assert.equal(a.usage.llmCalls,3);assert.equal(it.length,2);
     assert.equal(it[0].before.answer,a.draft.text);assert.equal(it[0].after.answer,'fixture');
     assert.deepEqual(it[0].searches,['production']);assert.equal(it[0].revised,true);
     assert.equal(it[1].critique.verdict,'accept');assert.equal(a.reflection.draftUsage.llmCalls,0);
    }
   }
   for(const review of Object.values(reviews)){
    for(const k of ['facts','contradictions','gaps'])for(const f in review[k])review[k][f]=false;
    Object.assign(review,{allClaimsSupported:false,noIncorrectClaims:false,notes:'Fixture only'});
   }
   fs.writeFileSync(path.join(dir,'reviewed.json'),JSON.stringify(reviews));
   const summary=()=>cp.execFileSync('python3',['scripts/hard_summary.py',dir]);
   summary();assert(!('successes' in Object.values(read('unscored').all)[0]));
   node('experiments/research_benchmark.ts','--out',path.join(dir,'run.json'),'--score',path.join(dir,'reviewed.json'));
   summary();const a=read('analysis');
   if(mode==='critic'){assert.equal(a.all['flawed-draft'].errorsFlagged,16);assert.equal(a.all['valid-draft'].falseAlarms,16)}
   else assert.equal(a.paired['react vs baseline'].ties,32);
   for(const f of fs.readdirSync(dir))assert(!fs.readFileSync(path.join(dir,f),'utf8').includes('sentinel-fixture-only'));
   console.log('PASS offline',mode,d.runs.length,'attempts',packet.length,'reviews');
  }
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
}
