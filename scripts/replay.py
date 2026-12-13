"""Generate a standalone, offline trace reader using only public experiment artifacts."""
from pathlib import Path
import json
folder=Path('results/final')
data={}
for log in ('test','one-step'):
 for line in (folder/(log+'.jsonl')).read_text().splitlines():
  r=json.loads(line);q=r['questionId']
  d=data.setdefault(q,dict(q=json.loads(Path('datasets/atlas/test',q+'.json').read_text()),answers={}))
  a=r['answer']
  d['answers'][r['variant']]=dict(text=a['text'],status=a['status'],usage=a['usage'],calls=[dict(role=s['agent'],choice=s['decision']['chosen'],prompt=s['decision']['prompt']) for s in a['trace']['steps'] if 'decision' in s],sources={e['path']:e['excerpt'] for e in a['evidence']})
  if r['variant']=='baseline':d['initial']=r['initial']
template="""<!doctype html><html lang="ru"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Atlas · Трассы эксперимента</title>
<style>
*{box-sizing:border-box}body{background:#f1f5f6;color:#102d3e;margin:0;font:16px/1.5 system-ui}main{max-width:1180px;margin:auto;padding:28px}h1{font-size:clamp(23px,3vw,36px);line-height:1.2;margin:.5em 0}article{padding:24px;border:1px solid #d5e0e1;background:white;border-radius:16px}header,.row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:space-between}b,summary{color:#006e65}header{color:#365369;font-size:14px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:18px;margin:18px 0}select,button{padding:10px 14px;max-width:100%;border:1px solid #95b0b3;border-radius:9px;font:inherit;color:#12333e;background:white;cursor:pointer}button{background:#076c63;color:white}summary{cursor:pointer}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;background:#f3f6f7;padding:12px}p{overflow-wrap:anywhere}.result{border-left:4px solid #e1914b;padding:12px;background:#fff7ef}small{color:#4d6477;font-size:14px}details{margin:.75em 0;border-top:1px solid #e1eaeb;padding-top:.7em}
</style><main><header><b>ATLAS &nbsp; / &nbsp; MAS</b><span>Запись эксперимента • Qwen2.5 0.5B • без сети</span><button id="demo">Вернуться к Indigo</button></header>
<h1 id="title"></h1><div class="row"><select id="q" aria-label="Вопрос"></select><span id="meta"></span></div><details><summary>Что попало в исходный Top-10</summary><pre id="initial"></pre></details>
<div class="grid"><article><select id="left" aria-label="Первое решение"></select><div id="a"></div></article><article><select id="right" aria-label="Второе решение"></select><div id="b"></div></article></div>
<article><b>Эталон и проверка источников</b><div id="gold"></div></article><p><small>Показаны сохранённые решения модели. Откройте любой шаг, чтобы увидеть исходные варианты. Генерация ограничена одной буквой, программа собирает ответ из выбранных фрагментов. Данные синтетические.</small></p></main>
<script>
const data=DATASET, el=id=>document.getElementById(id);
function add(p,tag,str,cl){const e=document.createElement(tag);e.textContent=str;if(cl)e.className=cl;p.append(e);return e}
function option(id,k,v){add(el(id),'option',v).value=k}
for(const [id,d] of Object.entries(data))option('q',id,id+' • '+d.q.family_id);
for(const s of ['left','right'])for(const v of ['baseline','react','parallel-research','self-reflection','no-reflection','no-research','no-evidence','react-one-tool'])option(s,v,v)
function draw(){
 const d=data[el('q').value];el('title').textContent=d.q.text;el('meta').textContent=d.q.trap_type+'  /  '+d.q.split;
 el('initial').textContent=d.initial.map(p=>p+'   '+(d.answers.baseline.sources[p]||'')).join('\\n');
 const g=el('gold');g.replaceChildren();add(g,'p',d.q.target||'Решения нет. Нужно явно указать пробел.');
 for(const f of d.q.gold.expectedFacts)add(g,'p',f.sourceNote+' — '+f.description);
 for(const [k,id] of [['left','a'],['right','b']]){
  const r=d.answers[el(k).value],p=el(id);p.replaceChildren();const u=r.usage;
  add(p,'p',u.wallClockMs+' мс   /   '+(u.inputTokens+u.outputTokens)+' токенов   /   '+u.llmCalls+' выз.','meta');
  for(const [i,t] of r.calls.entries()){const z=add(p,'details','');add(z,'summary',(i+1)+' · '+t.role+' → '+t.choice);add(z,'pre',t.prompt)}
  add(p,'p',r.text,'result');const z=add(p,'details','');add(z,'summary','Наблюдавшиеся фрагменты');add(z,'pre',Object.entries(r.sources).map(([k,v])=>k+' — '+v).join('\\n'));
 }
}
function reset(){el('q').value='test_09';el('left').value='react';el('right').value='parallel-research';draw()}
el('demo').onclick=reset;for(const id of ['left','right','q'])el(id).onchange=draw;reset();
</script></html>"""
Path('Demo_Qwen.html').write_text(template.replace('DATASET',json.dumps(data,ensure_ascii=False).replace('<','\\u003c')),encoding='utf8')
