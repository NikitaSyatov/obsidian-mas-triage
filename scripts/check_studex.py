"""Recompute the non-private StudEx audit from the three exported JSON tables."""
from pathlib import Path
import json,csv,zipfile,hashlib,sys
def check(test,msg):
 if not test:raise ValueError(msg)
base=Path(__file__).resolve().parents[1]
d=base/'datasets/studex_ds'
r=base/'results/deepseek/studex'
def j(p):return json.loads(p.read_bytes())
def csvrows(f):
 with (r/f).open(encoding='utf-8-sig',newline='') as stream:return list(csv.DictReader(stream))
with zipfile.ZipFile(r/'metrics.zip') as z:
 check(z.testzip() is None,'CRC')
 for f in ['summary.json','attempts.json','actions.json']:check(hashlib.sha256(z.read(f)).hexdigest()==j(r/'files.json')[f],f)
 h,attempts,acts=[json.loads(z.read(n+'.json')) for n in ['summary','attempts','actions']]
qs=j(d/'questions.json');qt=j(d/'stress.json');cases=j(r/'cases.json');traps=j(d/'decoys.json')
check(len(qs)==len(qt)==24 and len(traps)==48,'questions')
for o,t in zip(qs,qt):
 check(all(o[k]==t[k] for k in ('id','text','required','gold')) and len(t['added_documents'])==2,'pairs')
digest={n['path']:n['sha256'] for n in j(d/'index.json')}
check(len(digest)==178 and len(set(t['path'] for t in traps))==48,'notes')
for t in traps:check(hashlib.sha256((d/'decoys'/t['path']).read_bytes()).hexdigest()==digest[t['path']],'decoy')
check(len(attempts)==len(set(x['k'] for x in attempts))==h['completed']==386 and h['mode']=='real' and not h['pending'],'jobs')
calls=[c for a in attempts for c in a['calls']]
check(len(calls)==2255 and all(c['status']=='ok' and c['usage']['actualModel']=='deepseek-flash' for c in calls),'calls')
for f in ['inputTokens','outputTokens']:check(sum(c['usage'][f] for c in calls)==h[f],f)
check(abs(sum(c['usd'] for c in calls)-h['estimatedUsd'])<1e-8,'usd')
review={x['key']:x for x in csvrows('review.csv')}
check(len(review)==len(cases)==336 and len(acts)==1885,'cases')
from collections import defaultdict
steps=defaultdict(list)
for a in acts:steps[a['k']].append([a['step'],a['role'],a['tool'],a['paths']])
check(len(csvrows('recalculated.csv'))==14,'summary')
for b in csvrows('recalculated.csv'):
 g=[x for x in attempts if x['s']==b['group'] and x['v']==b['engine']]
 check(len(g)==len({x['id'] for x in g})==24,'group')
 sums=[0,0,0]
 for x in g:
  k=x['k'];a=cases[k];q=qs[x['n']]
  check(q['id']==x['id'] and set(q['required'])==set(x['required']),'gold')
  formal=x['status']=='completed' and not x['invalidCitationCount'] and set(q['required'])<=set(x['citations'])
  check((review[k]['strict']!='NA')==formal and a['a']==steps[k] and a['c']==x['citations'],'key '+k)
  points=[int(formal)]+[int(review[k][f]) if formal else 0 for f in ['strict','lenient']]
  check(points[1]==a['g'],'review '+k)
  sums=[a+b for a,b in zip(sums,points)]
 check(sums==[int(b[k]) for k in ['formal','strict','lenient']],'score')
 cost=sum(c['usd'] for x in g for c in x['calls'])
 check(abs(cost/sums[1]-float(b['usd_per_strict']))<1e-8,'cost')
 print(b['group'],b['engine'],sums[1],'/ 24')
for v,w in [('single',16),('parallel',17)]:
 t=[x['triage'] for x in attempts if x['s']=='triage' and x['v']==v]
 check(len(t)==25 and sum(a['folder']==a['refFolder'] for a in t)==w and sum(a['refLink'] in a['links'] for a in t)==11,'triage')
check(sum(len(x.get('iterations',[])) for x in attempts)==114,'critic')
print('PASS: 386 jobs, 2255 calls, 1885 actions, 114 checks. Fixed semantic labels reused.')
