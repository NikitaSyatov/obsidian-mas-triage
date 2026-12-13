"""Recompute the frozen post-run audit. Only Python 3 standard library is needed."""
import json, csv, zipfile, hashlib, sys, re, math
from pathlib import Path
from collections import Counter
base=Path(__file__).resolve().parent
def verify(condition,msg):
 if not condition:raise ValueError(msg)
z=zipfile.ZipFile(sys.argv[1] if len(sys.argv)>1 else base/'StudEx_results.zip')
verify(z.testzip() is None,'ZIP CRC error')
for n,digest in json.loads((base/'files.json').read_text(encoding='utf8')).items():
 verify(hashlib.sha256(z.read(n)).hexdigest()==digest,'Use original export. Mismatch in '+n)
if len(sys.argv)>2:
 with zipfile.ZipFile(sys.argv[2]) as m:
  verify(all(m.read(n)==z.read(n) for n in ('summary.json','attempts.json','actions.json')),'Metrics differ')
h,rows,answers=[json.loads(z.read(n+'.json')) for n in ('summary','attempts','answers')]
key={a['k']:a for a in answers}
with (base/'review.csv').open(encoding='utf-8-sig') as f:review={r['key']:r for r in csv.DictReader(f)}
verify(len(key)==len(review)==336 and key.keys()==review.keys(),'Missing answers')
verify(len(rows)==len(set(r['k'] for r in rows))==386 and all(r['state']=='done' for r in rows),'Missing or duplicate job')
calls=[c for r in rows for c in r['calls']]
verify(len(calls)==2255 and all(c['status']=='ok' and c['usage']['actualModel']=='deepseek-flash' for c in calls),'Call mismatch')
verify(abs(sum(c['usd'] for c in calls)-h['estimatedUsd'])<1e-8,'Cost mismatch')
for k,a in key.items():
 verify(hashlib.sha256(a['final']['text'].encode()).hexdigest()==review[k]['sha256'],'Changed text '+k)
def formal(x):
 return x['status']=='completed' and not x['invalidCitationCount'] and set(x['required'])<=set(x['citations'])
def score(x,mode):
 if not formal(x):return 0
 v=review[x['k']][mode];verify(v in ['0','1'],'Bad label '+x['k']);return int(v)
output=[['group','engine','N','formal','strict','lenient','strict_first','mean_citation_recall','avg_tokens','avg_seconds','usd','usd_per_strict']]
for s in ('studex','stress'):
 for v in h['config']['variants']:
  rr=[x for x in rows if x['s']==s and x['v']==v]
  verify(len(set(x['id'] for x in rr))==len(rr)==24,'Incomplete group')
  n=sum(score(x,'strict') for x in rr);cost=sum(c['usd'] for x in rr for c in x['calls'])
  tok=sum(c['usage']['inputTokens']+c['usage']['outputTokens'] for x in rr for c in x['calls'])
  output.append([s,v,len(rr),sum(map(formal,rr)),n,sum(score(x,'lenient') for x in rr),n/24,sum(x['recall'] for x in rr)/24,tok/24,sum(x['ms'] for x in rr)/24000,cost,cost/n if n else ''])
  print(s,v,n,'/ 24')
with (base/'recalculated.csv').open('w',encoding='utf-8-sig',newline='') as f:csv.writer(f).writerows(output)
for v in ['single','parallel']:
 tt=[x['triage'] for x in rows if x['s']=='triage' and x['v']==v]
 print(v,len(tt),'folder',sum(t['folder']==t['refFolder'] for t in tt),'links',sum(t['refLink'] in t['links'] for t in tt),'possible',sum(t['refLink'] in t['candidates'] for t in tt))
print('Checked',len(rows),'jobs /',len(calls),'API calls. Written recalculated.csv')
