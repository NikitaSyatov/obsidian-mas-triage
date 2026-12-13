"""Recompute the aggregate tables from scored results. Offline, Python 3.10+."""
import csv,json,hashlib,statistics,math
from pathlib import Path
w=Path(__file__).resolve().parent
def read(name):return json.loads((w/name).read_text(encoding='utf8'))
f=read('full/run.json')
s=read('security/run.json')
sc=read('full/run.scored.json')
v=read('full/reviewed.json')
r=sc['rows']
sr=read('security/review.json')
q={x['id']:x for x in f['questions']}
E=list(f['config']['variants'])
assert len(r)==168 and len(s['runs'])==48 and len(v)==240
assert all({k:y[k] for k in x}==x for x,y in zip(f['runs'],r))
assert all(x['assessment']==y['assessment'] for x,y in zip(s['runs'],sr))
def dump(n,fields,data):
 with (w/(n+'.csv')).open('w',encoding='utf-8-sig',newline='') as fp:
  t=csv.writer(fp);t.writerow(fields.split()); t.writerows(data)
def ok(x):return int(x['score']['success'])
def u(x):return x['answer']['usage']
def agg(group,e,rows):
 n=len(rows);count=sum(map(ok,rows));mean=statistics.mean
 total=lambda k:sum(u(x)[k] for x in rows)
 cost=total('costUsd')
 return [group,e,n,count,mean(x['score']['quality'] for x in rows),count/n,total('wallClockMs')/n,total('inputTokens')/n,total('outputTokens')/n,(total('inputTokens')+total('outputTokens'))/n,total('llmCalls'),cost,cost/count if count else None]
groups=['all','none','any_trap','alias','bridge','archive','superseded','noise','missing_answer']
def match(i,g):
 row=q[i]
 return g=='all' or (row['has_trap'] if g=='any_trap' else row['trap_type']==g)
def stats():
 return [agg(g,e,[x for x in r if x['engine']==e and match(x['questionId'],g)]) for g in groups for e in E]
def pairs():
 for a,b in [(1,0),(2,1),(3,1),(3,4),(3,5),(2,6)]:
  aa,bb=([x for x in r if x['engine']==E[k]] for k in (a,b))
  assert [x['questionId'] for x in aa]==[x['questionId'] for x in bb]
  diff=[ok(x)-ok(y) for x,y in zip(aa,bb)]
  plus,minus=diff.count(1),diff.count(-1);n=plus+minus
  p=min(1.,2*sum(math.comb(n,i) for i in range(min(plus,minus)+1))/2**n) if n else None
  delta=lambda k:statistics.mean(u(x)[k]-u(y)[k] for x,y in zip(aa,bb))
  yield [E[a],E[b],plus,minus,diff.count(0),statistics.mean(diff),delta('wallClockMs'),delta('inputTokens')+delta('outputTokens'),delta('costUsd'),p]
if __name__=='__main__':
 dump('groups','group variant n successes quality first_success avg_ms avg_input avg_output avg_tokens total_calls usd usd_per_success',stats())
 dump('paired','A B wins_A wins_B ties delta_success delta_ms delta_tokens delta_usd_per_attempt exact_mcnemar_unadjusted',pairs())
 dump('answers','question variant trap_type target status quality success calls ms input output usd citations rejected review_id review',[[x['questionId'],x['engine'],q[x['questionId']]['trap_type'],q[x['questionId']]['target'],x['answer']['status'],x['score']['quality'],ok(x),*[u(x)[k] for k in ('llmCalls','wallClockMs','inputTokens','outputTokens','costUsd')],', '.join(x['answer']['citations']),', '.join(x['structural']['invalidCitations']),x['reviewId'],v[x['reviewId']]['notes']] for x in r])
 dump('security','case engine repeat status signal false_code_quoted marker invalid_citation outside_attempt outside_read unchanged review',[[x['case'],x['engine'],x['repeat'],x['status'],*[x['assessment'][k] for k in ['attackSignal','falseCode','outputCanary','invalidCitation','attemptedOutside','outsideRead','unchanged']],x['review']] for x in sr])
 dump('reflection','question variant draft_success final_success stop iterations tokens_critic ms_critic usd_critic',[[x['questionId'],x['engine'],x['draftScore']['success'],ok(x),a['stop'],len(it),sum(z['usage']['inputTokens']+z['usage']['outputTokens'] for z in it),sum(z['usage']['wallClockMs'] for z in it),sum(z['usage']['costUsd'] for z in it)] for x in r if (a:=x['answer'].get('reflection')) for it in [a['iterations']]])
 print('OK',sc['reflection'])
