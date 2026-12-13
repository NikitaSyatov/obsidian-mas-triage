"""Generate offline trace comparison from the scored Atlas run using the local viewer template."""
from pathlib import Path
import json
folder=Path('results/deepseek/hard')
full=json.loads((folder/'run.json').read_text(encoding='utf8'))
scored=json.loads((folder/'run.scored.json').read_text(encoding='utf8'))
review=json.loads((folder/'reviewed.json').read_text(encoding='utf8'))
data={q['id']:dict(q=q,answers={}) for q in full['questions']}
for k in full['initialRetrieval']:data[k['id']]['initial']=k['top10']
for r in scored['rows']:
 a=r['answer'];ev={e['path']:e['excerpt'].strip() for e in a['evidence']}
 actions=[]
 for s in a['trace']['steps']:
  if s['type']=='action':actions.append(s['agent']+'   /   '+s['content'])
 data[r['questionId']]['answers'][r['engine']]=dict(text=a['text'],sources=ev,refs=a['citations'],steps=actions,usage=a['usage'],status=a['status'],score=r['score'],notes=review[r['reviewId']]['notes'],bad=r['structural']['invalidCitations'],gaps=a['gaps'],crit=[z['critique']['verdict'] for z in a.get('reflection',{}).get('iterations',[])])
base=Path('Demo_Qwen.html').read_text(encoding='utf8').split('<script>')[0]
base=base.replace('Qwen2.5 0.5B','DeepSeek Flash').replace('Показаны сохранённые решения модели. Откройте любой шаг, чтобы увидеть исходные варианты. Генерация ограничена одной буквой, программа собирает ответ из выбранных фрагментов. Данные синтетические.','Показаны реальные ответы DeepSeek на синтетических заметках. Оценка ИИ по фактам Atlas. Время и токены включают все вызовы одной попытки.').replace('</style>','.pass,.fail{display:inline-block;font-size:14px;font-weight:bold;border-radius:6px;padding:4px 9px;color:#006554;background:#e1f4ef}.fail{background:#ffeadf;color:#90371d}.result{font-size:15px;max-height:230px;overflow:auto}article{min-width:0}li{font:13px/1.8 monospace;overflow-wrap:anywhere}pre{max-height:260px;overflow:auto}.refs{color:#006554;font-size:14px}ol{padding-left:26px}small{overflow-wrap:anywhere}</style>')
base=base.replace('Indigo','Larkspur').replace('ATLAS &','ATLAS HARD &').replace('фактам Atlas.', 'фактам Atlas Hard. У Parallel на hard_14 показана повторная попытка.').replace('<title>', '<title>Hard • ')
script=r"""<script>
const data=DATASET, el=id=>document.getElementById(id);
function add(p,tag,str,cl){const e=document.createElement(tag);e.textContent=str;if(cl)e.className=cl;p.append(e);return e}
function option(id,k,v){add(el(id),'option',v).value=k}
for(const [id,d] of Object.entries(data))option('q',id,id+' • '+d.q.family_id);
for(const s of ['left','right'])for(const v of Object.keys(data.hard_05.answers))option(s,v,v)
function draw(){
 const d=data[el('q').value];el('title').textContent=d.q.text;el('meta').textContent=d.q.trap_type+'  /  '+d.q.split;
 el('initial').textContent=d.initial.map(p=>p+'   '+(d.answers.baseline.sources[p]||'')).join('\n');
 const g=el('gold');g.replaceChildren();add(g,'p',(typeof d.q.target==='object'&&d.q.target?JSON.stringify(d.q.target):d.q.target)||'Решения нет. Нужно явно указать пробел.');
 for(const f of d.q.gold.expectedFacts)add(g,'p',f.sourceNote+' — '+f.description);
 for(const [k,id] of [['left','a'],['right','b']]){
  const r=d.answers[el(k).value],p=el(id);p.replaceChildren();const u=r.usage;
  add(p,'p',u.wallClockMs+' мс   /   '+(u.inputTokens+u.outputTokens)+' токенов   /   '+u.llmCalls+' выз.   /   $'+u.costUsd.toFixed(6));
  add(p,'span',(r.score.success?'Успех':'Не зачтено')+'    ·    '+r.status+'    ·    качество '+Math.round(r.score.quality*100)+'%',r.score.success?'pass':'fail');
  if(r.bad.length)add(p,'p','Отклонённые ссылки   /   '+r.bad.join(', '),'fail');
  add(p,'p',r.text,'result');add(p,'p','Источники   /   '+r.refs.join(', '),'refs');
  const z=add(p,'details','');z.open=true;add(z,'summary','Действия с заметками');let seq=add(z,'ol','');for(const t of r.steps)add(seq,'li',t);
  if(r.crit.length)add(z,'b','Критик   /   '+r.crit.join(', '));
  for (const [lab,desc] of [['Просмотренные фрагменты',Object.entries(r.sources).map(([k,v])=>k+' — '+v).join('\n')],['Пробелы по версии модели',r.gaps.join('\n')||'Не указаны'],['Обоснование оценки ИИ',r.notes]]){
   const f=add(p,'details','');add(f,'summary',lab);add(f,'pre',desc)
  }
 }
}
function reset(){el('q').value='hard_05';el('left').value='react';el('right').value='parallel-research';draw()}
el('demo').onclick=reset;for(const id of ['left','right','q'])el(id).onchange=draw;reset();
</script></html>"""
Path('Demo_Hard.html').write_text(base+script.replace('DATASET',json.dumps(data,ensure_ascii=False).replace('<','\\u003c')),encoding='utf8')
