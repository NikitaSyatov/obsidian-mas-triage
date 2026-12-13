"""Source selection, retrieval and Triage audit. Raw notes and prompts stay in private/bench."""
from pathlib import Path
from collections import Counter,defaultdict
from hashlib import sha256
from statistics import mean
from math import comb
import csv,sys,json
P=Path('private/bench')
O=P/'tables'
O.mkdir(exist_ok=True)
sets=['atlas','atlas_hard','studex','stress']
sizes=dict(zip(sets,[24,32,24,24]))
def js(p):return json.loads(Path(p).read_bytes())
def lines(name):return [json.loads(l) for l in (P/(name+'.jsonl')).read_text(encoding='utf8').splitlines() if l]
def save(name,rows):
 with (O/(name+'.csv')).open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=rows[0]);w.writeheader();w.writerows(rows)
def readcsv(p):
 with Path(p).open(encoding='utf-8-sig') as f:return list(csv.DictReader(f))
def exact_p(a,b):
 n=a+b
 return round(min(1.,2*sum(comb(n,k) for k in range(min(a,b)+1))/2**n),7)
def paired(kind,arm,before,after):
 assert before.keys()==after.keys()
 dif=[after[k]-x for k,x in before.items()]
 w,l=dif.count(1),dif.count(-1)
 return dict(metric=kind,arm=arm,n=len(dif),before=sum(before.values()),after=sum(after.values()),improved=w,declined=l,tied=dif.count(0),p=exact_p(w,l))
def avg(v):return round(mean(v),5)
def gold(group):
 d=Path('datasets' if group.startswith('atlas') else P)/group/'test'
 return {q['id']:q for q in map(js,sorted(d.glob('*.json')))}
def audit():
 mapping=js(P/'mapping.json')
 traps=set(mapping['decoys'])
 Q={s:gold(s) for s in sets}
 for k,x in Q['studex'].items():
  y=Q['stress'][k]
  assert all(x[j]==y[j] for j in ('text','required','gold'))
  assert set(x['required']).isdisjoint(traps)
 for f in (P/'studex/vault').glob('*.md'):
  assert f.read_bytes()==(P/'stress/vault'/f.name).read_bytes()
 rank=js(P/'rank.json')
 assert len(rank)==len({(r['group'],r['id']) for r in rank})==176
 ranks={(x['group'],x['id']):x for x in rank}
 save('retrieval_cases',[{k:v for k,v in x.items() if k!='top'} for x in rank])
 a=[]
 for g in dict.fromkeys(x['group'] for x in rank):
  z=[r for r in rank if r['group']==g and r['required']]
  a.append(dict(set=g,documents=z[0]['size'],n=len(z),**{key:sum(r[key] for r in z) for key in ['top1','top3','top10','firstTrap']},meanRecall10=avg(r['recall10'] for r in z)))
 save('retrieval',a)
 pairs=[]
 for key in ['top1','top3','top10']:
  pairs.append(paired(key,'BM25',*[{r['id']:r[key] for r in rank if r['group']==g} for g in sets[2:]]))
 variants=list(js('experiments/configs/atlas.json')['variants'])
 runs=[];turns=[];fingerprints=set()
 for s in sets:
  rows=lines(s);fingerprints.add(js(P/(s+'.jsonl.meta'))['fingerprint'])
  assert len(rows)==7*sizes[s] and {(r['questionId'],r['variant']) for r in rows}=={(k,v) for k in Q[s] for v in variants}
  for r in rows:
   k,v,a=r['questionId'],r['variant'],r['answer']
   assert r['initial']==ranks[s,k]['top']
   q=Q[s][k];need=set(q['required']);u=a['usage']
   seen={e['path'] for e in a['evidence']};c=set(a['citations'])
   assert c<=seen and not u['failedCalls'] and 0<u['llmCalls']<=12
   calls=[x for x in a['trace']['steps'] if 'usage' in x]
   assert len(calls)==u['llmCalls'] and sum(x['usage']['inputTokens'] for x in calls)==u['inputTokens']
   choices=[x['decision'] for x in calls if x['usage']['outputTokens']]
   assert len(choices)==u['outputTokens']
   for step,x in enumerate(calls):
    d=x['decision']
    turns.append(dict(set=s,id=k,variant=v,step=step+1,role=x['agent'],choice=d.get('letter'),rule=d.get('rule'),cache=int(d.get('hit',False)),input=x['usage']['inputTokens'],output=x['usage']['outputTokens'],ms=x['wallClockMs'],decisionHash=d.get('key')))
   strict=lambda ans:int(set(ans['citations'])==need and ans['status']=='completed')
   it=a.get('reflection',{}).get('iterations',[])
   draft=strict(a['draft']) if 'draft' in a else None
   runs.append(dict(set=s,id=k,variant=v,category=q.get('native_type',q['trap_type']),needed=len(need),seen=len(seen&need),cited=len(c&need),extra=len(c-need),
    observedAll=int(need<=seen) if need else None,coverage=len(c&need)/len(need) if need else None,exact=strict(a),
    citedTrap=int(bool(c&traps)),status=a['status'],choices=len(choices),cacheHits=sum(x['hit'] for x in choices),tokens=u['inputTokens']+u['outputTokens'],ms=u['wallClockMs'],draft=draft,
    criticChecks=len(it),revisions=sum(x['revised'] for x in it),verdicts='/'.join(x['critique']['verdict'] for x in it),
    expected=' '.join(sorted(need)),returned=' '.join(sorted(c))))
 assert len(fingerprints)==1
 save('cases',runs);save('decisions',turns)
 table=[]
 for s in sets:
  for v in variants:
   z=[r for r in runs if r['set']==s and r['variant']==v]
   eligible=[r for r in z if r['needed']]
   count=lambda key:sum(r[key] for r in z)
   table.append(dict(set=s,variant=v,n=len(z),exact=count('exact'),positive=len(eligible),allObserved=sum(x['observedAll'] for x in eligible),meanCoverage=avg(x['coverage'] for x in eligible),citedTrap=count('citedTrap'),logicalCalls=count('choices'),cached=count('cacheHits'),tokens=count('tokens'),wallMs=count('ms'),revisions=count('revisions'),fixed=sum(x['draft']==0 and x['exact']==1 for x in z),regressed=sum(x['draft']==1 and x['exact']==0 for x in z)))
 save('engines',table)
 for v in variants:
  pairs.append(paired('exact',v,*[{r['id']:r['exact'] for r in runs if r['set']==g and r['variant']==v} for g in sets[2:]]))
 raw=lines('triage');audit_gold={p.name[7:10]:js(p) for p in (P/'overlay/gold').glob('*.json')}
 assert len(raw)==50 and {(x['mode'],x['id']) for x in raw}=={(m,k) for k in audit_gold for m in ['single','parallel']}
 files=js(Path(sys.argv[1])/'studex_meta/manifest.json')['files']
 cluster={k[7:10]:v['folder'] for k,v in files.items()}
 tri=[];tt=[]
 for x in raw:
  n=x['id'];g=audit_gold[n];f=g['expectedFolder'];link=g['expectedLinks'][0][7:10]
  assert x['tag']==x['folder'].lower() and len(x['trace'])==2
  tri.append(dict(id=n,mode=x['mode'],trap=g['trap_type'],reference=f,predicted=x['folder'],folder=int(x['folder']==f),originalCluster=cluster[n],clusterMatch=int(x['folder']==cluster[n]),refLink=link,predictedLink=x['link'],link=int(x['link']==link),candidate=int(link in x['candidates']),bm25Link=int(x['candidates'][0]==link),bm25Folder=int(cluster[x['candidates'][0]]==f),tokens=x['metrics'][0]['inputTokens']+2,ms=x['ms']))
 for mode in ['single','parallel']:
  z=[x for x in tri if x['mode']==mode]
  tt.append(dict(mode=mode,n=len(z),**{k:sum(r[k] for r in z) for k in ['folder','link','candidate','clusterMatch','bm25Folder','bm25Link','tokens','ms']},majority=max(Counter(r['reference'] for r in z).values())))
 save('triage_cases',tri);save('triage',tt)
 if '--review' in sys.argv:
  verdicts=readcsv(Path(__file__).with_name('review.csv'))
  d={(v['set'],v['id']):v for v in verdicts}
  rr=lines('free')
  assert len(rr)==len(d)==104 and {(x['set'],x['id']) for x in rr}==set(d)=={(s,k) for s in sets for k in Q[s]}
  ft=[]
  for x in rr:
   s,k=x['set'],x['id'];v=d[s,k]
   assert x['top']==ranks[s,k]['top'] and x['top'][:3]==[c['path'] for c in x['chunks']]
   assert v['hash']==sha256(x['answer'].encode()).hexdigest(),f'New answer for {s}/{k}. Reassess it before scoring.'
   ok=int(v['correct']);assert ok in [0,1] and v['note']
   ft.append(dict(set=s,id=k,category=ranks[s,k]['category'],nSources=ranks[s,k]['required'],top3=ranks[s,k]['top3'],exact=ok,reason=v['note'],tokens=x['input']+x['output'],ms=x['ms'],limit=int(x['output']==64)))
  save('free_cases',ft)
  pairs.append(paired('answer','Qwen',*[{r['id']:r['exact'] for r in ft if r['set']==g} for g in sets[2:]]))
  ftot=[]
  for s in sets:
   for label,check in [('all',lambda x:True),('direct',lambda x:x['category']=='none'),('1 doc',lambda x:x['nSources']==1),('2+ docs',lambda x:x['nSources']>1)]:
    z=[x for x in ft if s==x['set'] and check(x)]
    ftot.append(dict(set=s,group=label,n=len(z),correct=sum(x['exact'] for x in z),rate=avg(x['exact'] for x in z),tokens=sum(x['tokens'] for x in z),wallMs=sum(x['ms'] for x in z),truncated=sum(x['limit'] for x in z)))
  save('free',ftot)
 save('paired',pairs)
 print('OK',len(runs),'research runs,',len(turns),'steps,',len(raw),'triage cases')
if __name__=='__main__':audit()
