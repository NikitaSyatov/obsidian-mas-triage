'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {OpenAiLlmClient}=require('./src/llm/LlmClient');
const {SingleAgentEngine}=require('./src/engines/SingleAgentEngine');
const {MultiAgentEngine}=require('./src/engines/MultiAgentEngine');
const {createResearchEngine}=require('./src/research/engines');
const {buildSearchIndex,searchVault,tokenize}=require('./src/research/tools/search');
const {MetricsCollector}=require('./src/metrics/MetricsCollector');
const {billed}=require('./src/metrics/cost');
const {parseAgentJson}=require('./src/agents/parseJson');
const model='deepseek-flash', command=process.argv[2],fake=command==='test';
if(!['pilot','run','test'].includes(command))throw Error('Unknown command');
const settings=JSON.parse(fs.readFileSync(0,'utf8'));
const root=fake?settings.temp:'private/ledger', cfg={...require('./config.json'),model};
const doc=JSON.parse(fs.readFileSync('private/input.json','utf8')),labels=require('./labels.json');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const atomic=(p,x)=>{fs.writeFileSync(p+'.part',JSON.stringify(x),{mode:0o600});fs.renameSync(p+'.part',p)};
fs.mkdirSync(root,{recursive:true,mode:0o700});
if(fake)global.fetch=async()=>{throw Error('Offline test attempted network')};
const provider=new OpenAiLlmClient(settings.key,'https://api.deepseek.com/chat/completions',model);
const index={},questions=doc.questions,variants=Object.keys(cfg.variants);
for(const s of ['studex','stress']){
 const notes=doc.notes.filter(n=>!n.added||s==='stress').map(n=>({path:n.path,content:n.content})).sort((a,b)=>a.path<b.path?-1:1);
 index[s]=buildSearchIndex(notes);
}
const base=doc.notes.filter(n=>n.split==='base'),inbox=doc.notes.filter(n=>n.split==='inbox').sort((a,b)=>a.id-b.id);
const ti=buildSearchIndex(base),folders=[...new Set(base.map(n=>n.folder))].sort();
function plan(){
 const jobs=[],seen=new Set();
 function put(s,n,v){
  const k=[s,n,v].join('_');
  if(!seen.has(k)){jobs.push({k,s,n,v});seen.add(k)}
 }
 // Matched pilot items belong to the full design. Alternate corpora and rotate engines.
 for(const v of variants.slice(0,4))for(const s of ['studex','stress'])put(s,0,v);
 for(const v of ['single','parallel'])put('triage',0,v);
 for(let n=0;n<24;n++)for(let j=0;j<7;j++){
  const v=variants[(j+n)%7];
  for(const s of (n+j)%2?['stress','studex']:['studex','stress'])put(s,n,v);
 }
 for(let n=0;n<25;n++)for(const v of n%2?['parallel','single']:['single','parallel'])put('triage',n,v);
 assert.equal(jobs.length,386);return jobs;
}
const jobs=plan();
function manifest(){
 const m={fingerprint:settings.fingerprint,jobs,model,cfg,simulation:fake};
 if(fs.existsSync(root+'/plan.json'))assert.deepEqual(read(root+'/plan.json'),m,'Incompatible checkpoint');
 else atomic(root+'/plan.json',m);
}
function stub(agent,titles){
 if(agent==='single'||agent==='classifier'||agent==='linker'||agent==='extractor')
  return {folder:folders[0],links:titles.slice(0,1),tags:[folders[0].toLowerCase()],entities:[],confidence:.8};
 if(agent==='planner')return {tasks:['one','two']};
 if(agent==='critic')return {verdict:'accept',issues:[],followUpQueries:[]};
 return {action:'finish',answer:'offline',citations:[],gaps:[]};
}
function reserve(system,user,o){
 return ((Buffer.byteLength(system+user)+256)*.3+1.2*o.maxTokens)/1e6;
}
async function run(){
 manifest();
 const history=fs.readdirSync(root).filter(f=>f.endsWith('.job.json')).map(f=>read(root+'/'+f));
 const done=new Set(history.filter(x=>x.state==='done').map(x=>x.k));
 let used=history.flatMap(r=>r.calls).reduce((a,c)=>a+(c.usd??c.reserve),0);
 let count=0;
 for(const job of jobs.slice(0,command==='pilot'?10:jobs.length)){
  const {s,n,k,v}=job;
  if(done.has(k))continue;
  const item=s==='triage'?inbox[n]:questions[n];
  const row={...job,id:item.id,state:'started',started:new Date().toISOString(),calls:[]};
  const f=root+'/'+crypto.randomUUID()+'.job.json',save=()=>atomic(f,row);
  const start=performance.now(),metrics=new MetricsCollector();metrics.setRunMeta({model});
  const titles=[],responses=[];
  let blocked='',inflight=0;
  const llm={async complete(system,user,o){
   if(blocked)throw Error('Stopped');
   const a=o.agent||({0:'single',1:'classifier',2:'linker',3:'extractor'}[v==='single'?0:row.calls.length+1]);
   const est=reserve(system,user,o);
   if(used+inflight+est>settings.cap){blocked='CAP';throw Error('Cap reached')}
   const call={agent:a,reserve:est,start:new Date().toISOString(),status:'pending'};
   row.calls.push(call);inflight+=est;save();
   const t=performance.now();
   try{
    if(fake&&settings.failAt===count+1&&row.calls.length===1)throw Error('fixture timeout');
    const res=fake?{text:JSON.stringify(stub(a,titles)),usage:{actualModel:model,inputTokens:110,outputTokens:20,cachedTokens:0,requestedAt:call.start}}:
      await provider.complete(system,user,{...o,model});
    const u=res.usage;
    if(res.text.includes(settings.key))throw Error('Echoed credential');
    if(u.actualModel!==model)throw Error('Model mismatch');
    call.usage=u;call.usd=billed(model,u);used+=call.usd;
    call.status='ok';responses.push({agent:a,raw:res.text});
    return res;
   }catch(e){
    blocked=String(e.message).match(/failed: (\d{3})/)?.[1]||(/Model mismatch/.test(e.message)?'MODEL':'NETWORK_OR_FORMAT');
    call.status=blocked;used+=est;throw Error('Transport '+blocked);
   }finally{inflight-=est;call.ms=Math.round(performance.now()-t);save()}
  }};
  try{
   if(s==='triage'){
    const words=[...new Set(tokenize(item.content.slice(0,1200)))].filter(x=>ti.df.has(x)).sort((a,b)=>ti.df.get(a)-ti.df.get(b)).slice(0,24);
    const candidates=searchVault(words.join(' '),8,ti).map(h=>base.find(b=>b.path===h.path));
    titles.push(...candidates.map(x=>x.title));
    const ctx={folders,tags:folders.map(x=>x.toLowerCase()),noteTitles:titles};
    const args={model,maxTokensPerNote:2400,temperature:0};
    const agent=v==='single'?new SingleAgentEngine(llm,metrics,args):
      new MultiAgentEngine(llm,metrics,{...args,architecture:'parallel',enabledAgents:['classifier','linker','extractor'],useSharedMemory:false,useMessaging:false});
    const result=await agent.triage({path:item.path,content:item.content},ctx);
    const parsed=responses.map(x=>({role:x.agent,data:parseAgentJson(x.raw).data}));
    const pred=parsed.find(x=>['single','classifier'].includes(x.role))?.data;
    const link=parsed.find(x=>['single','linker'].includes(x.role))?.data;
    const [folder,ref]=labels[item.id];
    const valid=folders.includes(pred?.folder)&&Array.isArray(pred?.tags)&&Array.isArray(link?.links);
    const ids=result.links.map(t=>candidates.find(c=>c.title===t)?.id).filter(Boolean);
    row.triage={valid,folder:folders.includes(pred?.folder)?pred.folder:null,tags:result.tags,
     links:ids,candidates:candidates.map(c=>c.id),refFolder:folder,refLink:ref,folderOK:pred?.folder===folder,tagOK:result.tags.includes(folder.toLowerCase()),linkHit:ids.includes(ref)};
    row.raw=responses;
   }else{
    const {engine,...patch}=cfg.variants[v];
    row.answer=await createResearchEngine(engine).solve({id:item.id,text:item.text,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}},
     {searchIndex:index[s],llm,metrics,config:{...cfg,...patch},budget:cfg});
    row.top10=searchVault(item.text,10,index[s]).map(h=>h.path);
    if(row.answer.usage.failedCalls&&!blocked)blocked='ENGINE';
   }
  }catch{blocked=blocked||'ENGINE'}
  row.ms=Math.round(performance.now()-start);
  row.state=blocked?'failed':'done';row.error=blocked;save();
  if(blocked){console.error('Остановка '+k+' / '+blocked+'. Результаты сохранены.');process.exitCode=3;return}
  done.add(k);count++;
  console.log('['+done.size+'/386] '+k+' '+(row.answer?.status??(row.triage?.valid?'valid':'invalid'))+' | API '+row.calls.length+' | оценка с резервом $'+used.toFixed(4));
 }
 console.log('Завершено '+done.size+'/386. Новых заданий '+count+'.');
}
run().catch(()=>{console.error('Несовместимые файлы или ошибка записи. Проверьте свободное место и каталог проекта.');process.exitCode=2});
