"""Reproduce the two diagnostic series and privately inspect AI labels."""
from score import *
reviews=[]
for mode,file in [('free','review'),('oracle','oracle')]:
 labels={(x['set'],x['id']):x for x in readcsv(Path(__file__).with_name(file+'.csv'))}
 rows=lines(mode)
 assert len(rows)==len(labels)==(104 if mode=='free' else 80)
 assert {(x['set'],x['id']) for x in rows}==set(labels)
 for r in rows:
  s,k=r['set'],r['id']
  v=labels[s,k];q=gold(s)[k]
  assert v['hash']==sha256(r['answer'].encode()).hexdigest(),f'Review changed output at {s} {k}'
  if mode=='oracle':assert [c['path'] for c in r['chunks']]==q['required']
  reviews.append(dict(mode=mode,set=s,id=k,category=q.get('native_type',q['trap_type']),nSources=len(q['required']),correct=int(v['correct']),reason=v['note'],tokens=r['input']+r['output'],ms=r['ms'],limit=int(r['output']==64),
   question=q['text'],criteria=' / '.join(f['keyword'] for f in q['gold']['expectedFacts']),answer=r['answer'],context=' | '.join(c['text'] for c in r['chunks'])))
# Private inspection file is intentionally outside tables/.
with (P/'verification.json').open('w',encoding='utf8') as f:json.dump(reviews,f,ensure_ascii=False,indent=2)
save('reviewed_cases',[{k:v for k,v in x.items() if k not in ('answer','context','question','criteria')} for x in reviews])
result=[]
for g in ['atlas','atlas_hard','studex','stress']:
 for mode in ['free','oracle']:
  z=[r for r in reviews if r['set']==g and r['mode']==mode]
  if z:result.append(dict(set=g,mode=mode,n=len(z),correct=sum(r['correct'] for r in z),rate=avg(r['correct'] for r in z),tokens=sum(r['tokens'] for r in z),ms=sum(r['ms'] for r in z),limit=sum(r['limit'] for r in z)))
save('reading',result)
order=lines('order')
assert len(order)==len({(r['set'],r['id']) for r in order})==48
save('order_cases',[{k:v for k,v in x.items() if k!='trace'} for x in order])
counts=[]
for g in ['atlas','studex']:
 z=[x for x in order if x['set']==g]
 counts.append(dict(set=g,n=len(z),J=sum(x['original']=='J' for x in z),keptLetter=sum(x['sameLetter'] for x in z),changedSelection=sum(not x['sameOption'] for x in z)))
save('order',counts)
print(result,counts)
