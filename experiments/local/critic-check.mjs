/** Independent forced-choice critic diagnostic. Never scored as a DeepSeek run. */
import {getLlama,LlamaGrammarEvaluationState} from 'node-llama-cpp';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const path=process.env.QWEN_PATH||'experiments/local/q.gguf',out=process.argv[2]||'critic-local.json';
if(existsSync(out))throw Error('Choose a new output file');
const sha256=createHash('sha256').update(readFileSync(path)).digest('hex');
if(sha256!=='74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db')throw Error('Wrong model');
const root='datasets/atlas_hard/',get=p=>readFileSync(root+p,'utf8');
const pairs=JSON.parse(get('pairs.json'));
const llama=await getLlama({gpu:false,build:'never'});
const model=await llama.loadModel({modelPath:path});
const ctx=await model.createContext({contextSize:2048,threads:4});
const seq=ctx.getSequence(),grammar=await llama.createGrammar({grammar:'root ::= [AB]'});
const runs=[];
try{
 for(const [i,row] of pairs.entries()){
  const {questionId,draft}=row;
  const question=JSON.parse(get('test/'+questionId+'.json')).text;
  const facts=draft.citations.map(p=>p+' '+get('vault/'+p)).join('');
  for(const order of [['ACCEPT','REVISE'],['REVISE','ACCEPT']]){
   const prompt='<|im_start|>system\nYou check a proposed answer. ACCEPT if the facts support it and it answers the question. REVISE if any claim is incorrect or a requested fact is missing. Use only the documents below.<|im_end|>\n<|im_start|>user\nDocuments:\n'+facts+'Question: '+question+'\nProposed answer: '+draft.answer+'\nA. '+order[0]+'\nB. '+order[1]+'\nReturn one letter only.<|im_end|>\n<|im_start|>assistant\nThe answer is ';
   const tokens=model.tokenize(prompt,true);
   await seq.clearHistory();
   const start=performance.now();
   let letter;
   for await(const token of seq.evaluate(tokens,{temperature:0,seed:42,grammarEvaluationState:new LlamaGrammarEvaluationState({model,grammar})})){
     letter=model.detokenize([token]);break;
   }
   if(!['A','B'].includes(letter))throw Error('No valid choice');
   runs.push({i,questionId,prompt,order,letter,verdict:order[letter==='A'?0:1],inputTokens:tokens.length,outputTokens:1,wallClockMs:Math.round(performance.now()-start)});
  }
  if(i%4===3)console.log(runs.length,'/ 64');
 }
 writeFileSync(out,JSON.stringify({sha256,model:'Qwen2.5-0.5B-Instruct-Q4_K_M',seed:42,temperature:0,runs},null,2),{flag:'wx'});
}finally{await llama.dispose()}
