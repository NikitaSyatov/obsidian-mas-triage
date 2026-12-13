"""Audit the published tables. No dependencies, network or private files."""
from pathlib import Path
import csv,sys
T=Path(sys.argv[1]) if len(sys.argv)>1 else Path('results/studex')
def table(label):
 with (T/(label+'.csv')).open(encoding='utf-8-sig') as f:return list(csv.DictReader(f))
def total(group,key):return sum(int(r[key]) for r in group)
def check(label,aggregated,keys,sums):
 base=table(label)
 for z in table(aggregated):
  sub=[r for r in base if all(r[x]==z[x] for x in keys)]
  assert len(sub)==int(z['n'])
  for key in sums:assert total(sub,key)==int(z[key]),(label,z,key)
check('reviewed_cases','reading',['mode','set'],['correct','tokens','ms','limit'])
check('cases','engines',['set','variant'],['exact','citedTrap','revisions','tokens'])
check('triage_cases','triage',['mode'],['folder','link','candidate','tokens','ms','bm25Folder','bm25Link','clusterMatch'])
check('budget_cases','budget',['set','variant'],['full','short','different','fullSteps','shortSteps'])
check('sampling_cases','sampling',['seed','set'],['correct','tokens','ms'])
cases=table('cases')
assert len(cases)==len({(r['set'],r['id'],r['variant']) for r in cases})==728
assert len(table('budget_cases'))==416
assert len(table('decisions'))==2796
assert len(table('order_cases'))==48
assert len(table('reviewed_cases'))==184
assert len(table('sampling_cases'))==144
for r in cases:
 need=set(r['expected'].split());found=set(r['returned'].split())
 assert int(r['exact'])==int(need==found and r['status']=='completed')
 assert int(r['cited'])==len(need&found)
for r in table('retrieval'):
 g=[x for x in table('retrieval_cases') if x['group']==r['set'] and int(x['required'])]
 for key in ['top1','top3','top10','firstTrap']:assert total(g,key)==int(r[key])
for r in table('paired'):
 assert int(r['after'])-int(r['before'])==int(r['improved'])-int(r['declined'])
 assert int(r['n'])==sum(int(r[x]) for x in ['improved','declined','tied'])
print('PASS: 728 primary and 416 reduced-budget runs, 50 Triage, 184 reviewed answers, 144 sampled answers, 48 order controls.')
