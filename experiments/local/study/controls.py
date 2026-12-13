from score import *
out=[];case=[]
for g in sets:
 main={(x['questionId'],x['variant']):x['answer'] for x in lines(g)}
 z=lines(g+'-six')
 Q=gold(g)
 engines=['baseline','react','parallel-research','self-reflection']
 assert len(z)==4*len(Q) and {(x['questionId'],x['variant']) for x in z}=={(k,v) for k in Q for v in engines}
 for v in engines:
  sub=[]
  for x in z:
   if x['variant']!=v:continue
   k=x['questionId']; a=x['answer']; ref=main[k,v]
   assert not a['usage']['failedCalls'] and a['usage']['llmCalls']<=6
   ok=lambda t:int(set(t['citations'])==set(Q[k]['required']) and t['status']=='completed')
   stats=lambda t:(set(t['citations']),t['status'])
   sub.append(dict(set=g,id=k,variant=v,full=ok(ref),short=ok(a),different=int(stats(a)!=stats(ref)),fullSteps=ref['usage']['llmCalls'],shortSteps=a['usage']['llmCalls'],tokens=a['usage']['inputTokens']+a['usage']['outputTokens'],ms=a['usage']['wallClockMs'],
     cached=sum(int(s.get('decision',{}).get('hit',False)) for s in a['trace']['steps']),choices=a['usage']['outputTokens']))
  case.extend(sub)
  out.append(dict(set=g,variant=v,n=len(sub),**{s:sum(r[s] for r in sub) for s in ['full','short','different','fullSteps','shortSteps','tokens','ms','cached','choices']}))
save('budget',out);save('budget_cases',case)
if '--samples' in sys.argv:
 results=[];acts=[]
 labels={(r['set'],r['id'],r['hash']):r for r in readcsv(Path(__file__).with_name('samples.csv'))}
 base={(x['set'],x['id']):x for x in lines('free')}
 for seed in [41,42,43]:
  rows=lines('sample'+str(seed))
  assert len(rows)==len(set((x['set'],x['id']) for x in rows))==48
  sub=[]
  for r in rows:
   s,k=r['set'],r['id'];assert s in ('studex','stress') and r['hash']==base[s,k]['hash']
   grade=labels[s,k,sha256(r['answer'].encode()).hexdigest()]
   sub.append(dict(seed=seed,set=s,id=k,correct=int(grade['correct']),tokens=r['input']+r['output'],ms=r['ms'],limit=int(r['output']==64)))
  acts.extend(sub)
  for g in ['studex','stress']:
   f=[v for v in sub if v['set']==g]
   results.append(dict(seed=seed,set=g,n=len(f),correct=sum(v['correct'] for v in f),tokens=sum(v['tokens'] for v in f),ms=sum(v['ms'] for v in f),limit=sum(v['limit'] for v in f)))
 save('sampling',results);save('sampling_cases',acts)
