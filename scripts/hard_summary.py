"""Summarize real or fixture runs, separating detection from repair."""
import argparse,json,statistics,collections
from pathlib import Path
def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('folder',type=Path,help='Directory containing run.json and optional run.scored.json')
    folder=ap.parse_args().folder
    load=lambda name:json.loads((folder/name).read_text(encoding='utf8'))
    run=load('run.json')
    mode=run['config']['protocol']
    assert mode in ('critic','hard')
    questions={q['id']:q for q in run['questions']}
    engines=list(run['config']['variants'])
    rows=run['runs']
    assert len(rows)==len(questions)*len(engines)==(32 if mode=='critic' else 224)
    assert {(x['engine'],x['questionId']) for x in rows}=={(e,q) for e in engines for q in questions}
    assert all(not x['answer']['usage']['failedCalls'] for x in rows)
    scored=(folder/'run.scored.json').exists()
    if scored:
        scores=load('run.scored.json')['rows']
        assert len(rows)==len(scores) and all(all(s[k]==v for k,v in x.items()) for x,s in zip(rows,scores))
        rows=scores
    excluded=load('recovery.json')['excludedAttempts'] if (folder/'recovery.json').is_file() else []
    def key(r):
        return r['questionId'],r['engine'],r.get('repeat',0)
    assert all(key(x) in {key(r) for r in rows} and x['answer']['usage']['failedCalls'] for x in excluded)
    def aggregate(rs):
        u=[x['answer']['usage'] for x in rs]
        cost=sum(v['costUsd'] for v in u)
        result=dict(n=len(rs),calls=sum(v['llmCalls'] for v in u),meanMs=statistics.mean(v['wallClockMs'] for v in u),
                    meanTokens=statistics.mean(v['inputTokens']+v['outputTokens'] for v in u),estimatedUsd=cost)
        if scored:
            hits=sum(x['score']['success'] for x in rs)
            result.update(successes=hits,firstSuccess=hits/len(rs),quality=statistics.mean(x['score']['quality'] for x in rs),usdPerSuccess=cost/hits if hits else None)
        if excluded:
            keys={key(r) for r in rs}
            lost=[x for x in excluded if key(x) in keys]
            retried={key(x) for x in lost}
            known=cost+sum(x['answer']['usage']['costUsd'] for x in lost)
            result.update(excludedAttempts=len(lost),knownTotalUsd=known,
                          knownCostIncomplete=any(x['answer']['usage']['failedCalls'] for x in lost))
            if scored:
                first=sum(x['score']['success'] and key(x) not in retried for x in rs)
                result.update(firstSuccess=first/len(rs),successAfterRecovery=hits/len(rs),
                              retainedUsdPerSuccess=result['usdPerSuccess'],usdPerSuccess=known/hits if hits else None)
        if mode=='critic':
            good=rs[0]['engine']=='valid-draft'
            first=[((x['answer']['reflection']['iterations'] or [{}])[0].get('critique') or {}).get('verdict','invalid') for x in rs]
            flagged=sum(v in ('revise','needs_research') for v in first)
            result.update(firstVerdicts=dict(collections.Counter(first)),revisions=sum(any(it['revised'] for it in x['answer']['reflection']['iterations']) for x in rs))
            result['falseAlarms' if good else 'errorsFlagged']=flagged
            if scored:result['validToFailed' if good else 'flawedToSuccess']=len(rs)-hits if good else hits
        return result
    groups={'all':lambda q:True,'any_trap':lambda q:q['has_trap']}
    for typ in sorted({q['trap_type'] for q in questions.values()}):groups[typ]=lambda q,t=typ:q['trap_type']==t
    report={k:{e:aggregate([x for x in rows if x['engine']==e and ok(questions[x['questionId']])]) for e in engines} for k,ok in groups.items()}
    if mode=='critic':
        def first(x):return ((x['answer']['reflection']['iterations'] or [{}])[0].get('critique') or {}).get('verdict')
        lookup={(x['questionId'],x['engine']):first(x) for x in rows}
        report['pairsBothClassifiedCorrectly']=sum(lookup[q,'valid-draft']=='accept' and lookup[q,'flawed-draft'] in ('revise','needs_research') for q in questions)
    elif scored:
        by={(x['questionId'],x['engine']):int(x['score']['success']) for x in rows}
        report['paired']={}
        for a,b in [('react','baseline'),('parallel-research','react'),('self-reflection','react'),('self-reflection','no-reflection'),('self-reflection','no-research'),('parallel-research','no-evidence')]:
            diff=[by[q,a]-by[q,b] for q in questions]
            report['paired'][a+' vs '+b]=dict(wins=diff.count(1),losses=diff.count(-1),ties=diff.count(0))
        report['reflection']=load('run.scored.json')['reflection']
    print(json.dumps(report['all'],indent=2))
    (folder/('analysis.json' if scored else 'unscored.json')).write_text(json.dumps(report,indent=2)+'\n')
if __name__=='__main__':main()
