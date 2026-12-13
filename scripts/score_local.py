"""Recompute source and exact-answer scores for Atlas without an API or a judge model."""
from pathlib import Path
import csv, json, statistics, random, hashlib
from collections import Counter
folder=Path('results/final')
def read(p):return json.loads(Path(p).read_text())
cfg=read('experiments/configs/atlas.json')
def write(name,obj):(folder/name).write_text(json.dumps(obj,indent=2,ensure_ascii=False)+'\n')
def table(name,rows):
 with open(folder/name,'w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
def score(q,a):
 observed={e['path']:e['excerpt'].strip() for e in a['evidence']}
 cites=set(a['citations'])
 assert cites<=set(observed)
 # Partial credit for each required source and its quoted content.
 hits=[p for p in q['required'] if p in cites and observed[p].replace('[[','').replace(']]','') in a['text']]
 if q['required']:
  quality=len(hits)/len(q['required'])
  correct=quality==1 and cites==set(q['required']) and q['target'] in a['text'] and not a['gaps']
 else:
  correct=bool(a['gaps'] and not cites and a['text']=='No approved decision found.')
  quality=int(correct)
 return quality,int(correct and a['status']=='completed')
def agg(rows):
 avg=lambda field:statistics.mean(r[field] for r in rows)
 n=len(rows); ok=sum(r['success'] for r in rows)
 return dict(n=n,quality=avg('quality'),successes=ok,first_success=ok/n,mean_ms=avg('ms'),mean_input=avg('tin'),mean_output=avg('tout'),mean_tokens=avg('tokens'),total_ms=sum(r['ms'] for r in rows),cost_per_success_usd=sum(r['cost'] for r in rows)/ok if ok else None)
def run(split):
 meta=read(folder/(split+'.meta.json'))
 assert all(meta[k]==v for k,v in cfg.items())
 assert meta['adapterHash']==hashlib.sha256(Path('experiments/local/model.mjs').read_bytes()).hexdigest()
 qs={p.stem:read(p) for p in sorted(Path('datasets/atlas',split).glob('*.json'))}
 assert meta['questionHash']==hashlib.sha256(json.dumps(list(qs.values()),separators=(',',':')).encode()).hexdigest()
 tags=list(meta['variants'])
 remain={(q,v) for q in qs for v in tags};rows=[];reflection=[];answers={}
 for l in (folder/(split+'.jsonl')).read_text().splitlines():
  r=json.loads(l);q=qs[r['questionId']];v=r['variant'];a=r['answer'];key=(q['id'],v)
  remain.remove(key);answers[key]=a;u=a['usage'];steps=a['trace']['steps']
  assert r['repeat']==0 and not u['failedCalls'] and u['llmCalls']<=cfg['maxLlmCalls']
  calls=[t for t in steps if 'usage' in t]
  assert len(calls)==u['llmCalls'] and all(t['decision']['letter'] for t in calls)
  for m in ['inputTokens','outputTokens']:assert sum(t['usage'][m] for t in calls)==u[m]
  assert u['inputTokens']<=cfg['maxInputTokens'] and u['outputTokens']<=cfg['maxOutputTokens'] and u['costUsd']==0
  for e in a['evidence']:assert e['excerpt'] in Path('datasets/atlas/vault',e['path']).read_text()
  quality,success=score(q,a)
  rows.append(dict(question=q['id'],variant=v,trap_type=q['trap_type'],has_trap=q['has_trap'],quality=quality,success=success,ms=u['wallClockMs'],tin=u['inputTokens'],tout=u['outputTokens'],tokens=u['inputTokens']+u['outputTokens'],calls=u['llmCalls'],cost=u['costUsd'],status=a['status'],answer=a['text']))
  if v=='self-reflection':
   dq,ds=score(q,a['draft']);rf=a['reflection'];its=rf['iterations'];b=rf['draftUsage']
   reflection.append(dict(question=q['id'],draft_score=dq,final_score=quality,draft_success=ds,final_success=success,fixed=int(success>ds),regressed=int(success<ds),changed=int(a['text']!=a['draft']['text']),searches=sum(len(i['searches']) for i in its),checks=len(its),extra_ms=u['wallClockMs']-b['wallClockMs'],extra_tokens=u['inputTokens']+u['outputTokens']-b['inputTokens']-b['outputTokens'],stop=rf['stop']))
 assert not remain
 for q in qs:
  assert answers[q,'self-reflection']['draft']['text']==answers[q,'no-reflection']['text']
 summary=[dict(variant=v,**agg([r for r in rows if r['variant']==v])) for v in tags]
 groups=[dict(group=s,variant=v,**agg([r for r in rows if r['variant']==v and (r['trap_type']==s or s=='any_trap' and r['has_trap'])])) for s in sorted(set(r['trap_type'] for r in rows)|{'any_trap'}) for v in tags]
 rng=random.Random(42);paired=[]
 for x,y in [('react','baseline'),('parallel-research','react'),('self-reflection','react'),('self-reflection','no-reflection'),('self-reflection','no-research'),('parallel-research','no-evidence')]:
  s={(r['question'],r['variant']):r['success'] for r in rows}
  diffs=[s[q,x]-s[q,y] for q in qs]
  boot=sorted(sum(rng.choices(diffs,k=len(qs)))/len(qs) for _ in range(10000))
  paired.append(dict(a=x,b=y,wins=diffs.count(1),losses=diffs.count(-1),ties=diffs.count(0),delta=statistics.mean(diffs),lo=boot[249],hi=boot[9749]))
 for name,data in [('scores',rows),('summary',summary),('groups',groups),('reflection',reflection),('paired',paired)]:table(split+'_'+name+'.csv',data)
 write(split+'_summary.json',dict(summary=summary,paired=paired,groups=groups,reflection=reflection))
 print(split,[(r['variant'],r['successes'],round(r['quality'],3)) for r in summary])
 print('reflections',Counter(r['stop'] for r in reflection))
if __name__=='__main__':
 for split in ['dev','test']:run(split)
def sensitivity():
 rows=[];counter={}
 for l in (folder/'one-step.jsonl').read_text().splitlines():
  r=json.loads(l);q=read('datasets/atlas/test/'+r['questionId']+'.json');a=r['answer'];u=a['usage']
  assert u['llmCalls']==2 and not u['failedCalls']
  quality,success=score(q,a)
  assert q['id'] not in counter
  counter[q['id']]=success
  rows.append(dict(question=q['id'],variant=r['variant'],quality=quality,success=success,ms=u['wallClockMs'],tin=u['inputTokens'],tout=u['outputTokens'],tokens=u['inputTokens']+u['outputTokens'],cost=u['costUsd'],answer=a['text']))
 assert len(rows)==24
 table('one-step.csv',rows)
 summary=agg(rows)
 for l in (folder/'test.jsonl').read_text().splitlines():
  r=json.loads(l)
  if r['variant']!='react':continue
  q=read('datasets/atlas/test/'+r['questionId']+'.json')
  counter[q['id']]=score(q,r['answer'])[1]-counter[q['id']]
 summary['differences']=counter
 print('sensitivity',summary)
 write('one-step-summary.json',summary)
if __name__=='__main__' and (folder/'one-step.jsonl').exists():sensitivity()
