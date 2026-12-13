"""Reproduce the published Hard diagnostics on the saved, resumed study. No API calls."""
from pathlib import Path
import json, csv, math
from collections import Counter

root=Path('results/deepseek/hard')
def load(name):
    return json.loads((root/name).read_text(encoding='utf-8'))

run=load('run.json')
rows=load('run.scored.json')['rows']
questions={x['id']:x for x in run['questions']}
engines=list(run['config']['variants'])
retry=load('recovery.json')['excludedAttempts']
assert len(retry)==1 and retry[0]['answer']['usage']['failedCalls']==2
def key(r):
    return (r['questionId'],r['engine'])
assert key(retry[0])==('hard_14','parallel-research')
assert len(rows)==len(run['runs'])==224
assert {key(r) for r in rows}=={(q,e) for q in questions for e in engines}
reviews=load('reviewed.json')
assert len(reviews)==320
details=[]
summary={}
for r,raw in zip(rows,run['runs']):
    assert all(r[k]==v for k,v in raw.items())
    qid,e=key(r)
    q=questions[qid]
    a=r['answer']
    u=a['usage']
    assert not u['failedCalls']
    steps=[s for s in a['trace']['steps'] if s.get('usage')]
    assert len(steps)==u['llmCalls']
    for k in ('inputTokens','outputTokens'):
        assert sum(s['usage'][k] for s in steps)==u[k]
    costs=[s['usage'] for s in steps]
    assert math.isclose(sum(((s['inputTokens']-s['cachedTokens'])*.30+s['cachedTokens']*.006+s['outputTokens']*1.2)*.5/1e6 for s in costs),u['costUsd'])
    last=[s['toolOutput'] for s in steps if s['agent'] not in ('critic','worker-1','worker-2','planner')][-1]
    output=last.get('finalAnswer') or last
    assert output['answer']==a['text']
    seen={x['path'] for x in a['evidence']}
    need=set(q['required'])
    refs={s.removesuffix('.md')+'.md' for s in output['citations']}
    invalid=set(r['structural']['invalidCitations'])
    assert invalid.isdisjoint(seen)
    score=r['score']
    chain=q['trap_type'].startswith('chain_')
    if 'draft' in a:
        assert all(a['draft'][k]==a[k] for k in ('text','status','citations','gaps','evidence'))
    details.append(dict(id=qid,engine=e,trap=q['trap_type'],quality=score['quality'],success=int(score['success']),
        first=int(score['success'] and key(r)!=key(retry[0])),status=a['status'],
        required=len(need),observed=len(need&seen),explicit=int(need<=refs<=seen),
        route=int(need<=seen and need<=set(a['citations']) and q['target'] in a['text']) if chain else None,
        rejected=', '.join(sorted(invalid)),rejectedExplicit=', '.join(sorted(invalid&refs)),
        ms=u['wallClockMs'],tokens=u['inputTokens']+u['outputTokens'],calls=u['llmCalls'],usd=u['costUsd'],
        notes=reviews[r['reviewId']]['notes'],answer=a['text']))
for e in engines:
    d=[v for v in details if v['engine']==e]
    chains=[v for v in d if v['route'] is not None]
    extra=[r['answer']['usage'] for r in retry if r['engine']==e]
    n=sum(v['success'] for v in d)
    usd=sum(v['usd'] for v in d)+sum(v['costUsd'] for v in extra)
    summary[e]=dict(n=len(d),first=sum(v['first'] for v in d),resumed=n,
        routes=sum(v['route'] for v in chains),strictRoutes=sum(v['success'] for v in chains),
        explicit=sum(v['explicit'] for v in d),rejectedAnswers=sum(bool(v['rejected']) for v in d),
        rejectedLinks=sum(len(v['rejected'].split(', ')) for v in d if v['rejected']),
        knownUsd=round(usd,9),knownUsdPerSuccess=round(usd/n,10))
assert sum(t['first'] for t in summary.values())==136
assert sum(t['resumed'] for t in summary.values())==137
assert [v['routes'] for v in summary.values()]==[0,12,4,12,12,12,4]
with (root/'audit.csv').open('w',encoding='utf-8-sig',newline='') as f:
    writer=csv.DictWriter(f,fieldnames=details[0].keys(),delimiter=';')
    writer.writeheader()
    writer.writerows(details)
(root/'audit.json').write_text(json.dumps(summary,indent=2)+'\n',encoding='utf-8')
print('Hard: verified 224 results, 96 paired drafts and one interrupted attempt.')
