"""Offline summaries. The two letter orders are paired measurements, not 64 tasks."""
from pathlib import Path
import collections,json,csv,sys
dest=Path('results/hard')
read=lambda p:json.loads(Path(p).read_text(encoding='utf8'))
source=Path(sys.argv[1]) if len(sys.argv)>1 else dest/'qwen.json'
root=Path('datasets/atlas_hard')
p=read(root/'pairs.json');y=read(source)
assert len(y['runs'])==64
D={}
for x in y['runs']:
    i=x['i'];q=p[i]['questionId']
    assert x['questionId']==q and x['verdict']==x['order']['AB'.index(x['letter'])]
    assert q not in x['prompt']
    order=x['order'][0]
    assert (i,order) not in D
    D[i,order]=x['verdict']
summary={}
for o in ('ACCEPT','REVISE'):
    hit=lambda i:D[i,o]==('ACCEPT' if p[i]['valid'] else 'REVISE')
    ids={a['questionId'] for a in p}
    summary[o+'_first']=dict(acceptedValid=sum(hit(i) for i,a in enumerate(p) if a['valid']),detectedFlawed=sum(hit(i) for i,a in enumerate(p) if not a['valid']),
        bothCorrect=sum(all(hit(i) for i,x in enumerate(p) if x['questionId']==q) for q in ids),
        accuracy=sum(map(hit,range(len(p))))/len(p))
summary['differentVerdict']=sum(D[i,'ACCEPT']!=D[i,'REVISE'] for i in range(len(p)))
summary['inputTokens']=sum(x['inputTokens'] for x in y['runs'])
summary['outputTokens']=sum(x['outputTokens'] for x in y['runs'])
summary['sumMs']=sum(x['wallClockMs'] for x in y['runs'])
print(json.dumps(summary,indent=2))
if len(sys.argv)==1:
    (dest/'qwen_summary.json').write_text(json.dumps(summary,indent=2)+'\n')
    with (dest/'qwen_pairs.csv').open('w',encoding='utf-8-sig',newline='') as f:
        c=csv.writer(f);c.writerow(['question','trap_type','valid','answer','accept_first','revise_first','changed'])
        for i,x in sorted(enumerate(p),key=lambda a:a[1]['questionId']):
            q=x['questionId']
            c.writerow([q,read(root/'test'/(q+'.json'))['trap_type'],x['valid'],x['draft']['answer'],D[i,'ACCEPT'],D[i,'REVISE'],D[i,'ACCEPT']!=D[i,'REVISE']])
    with (dest/'coverage.csv').open('w',encoding='utf-8-sig',newline='') as f:
        c=csv.writer(f);c.writerow(['id','group','required_docs','links','available_in_top10','full_set_in_top10'])
        for x in read(dest/'retrieval.json'):
            c.writerow([x['id'],x['group'],len(x['required']),x['links'],len(set(x['top10'])&set(x['required'])),x['completeAtStart']])
