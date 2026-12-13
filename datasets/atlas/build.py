"""Public artificial release notebook. The index contains only vault/*.md."""
from pathlib import Path
import json, random
root=Path(__file__).parent
for d in ['vault','test','dev']: (root/d).mkdir(exist_ok=True)
# project, field, decision, distractor, route (alias, linked record, conflict, missing)
test=[
('Amber','database','SQLite',None,'none'),
('Birch','owner','Mia Lane',None,'none'),
('Cirrus','region','Oslo',None,'none'),
('Drift','queue','RabbitMQ',None,'none'),
('Elm','browser','Firefox',None,'none'),
('Fennel','framework','Vue',None,'none'),
('Garnet','language','Kotlin',None,'none'),
('Heron','storage','MinIO',None,'none'),
('Indigo','database','DuckDB','Tundra','alias'),
('Juniper','owner','Bo Park','Marine','alias'),
('Kestrel','region','Lisbon','Cosmos','alias'),
('Lagoon','queue','NATS','Cliff','alias'),
('Mango','browser','Safari','Violet','bridge'),
('Nimbus','framework','Svelte','Coral','bridge'),
('Opal','language','Rust','Zephyr','bridge'),
('Prairie','storage','Ceph','Quartz','bridge'),
('Raven','database','PostgreSQL','MySQL','superseded'),
('Saffron','owner','Tim Fox','Kim Lake','superseded'),
('Thistle','region','Vienna','Bergen','archive'),
('Umber','queue','Redis','Kafka','archive'),
('Velvet','browser','Chromium','Opera','noise'),
('Willow','framework','React','Solid','noise'),
('Xenon','language',None,'Java','missing_answer'),
('Yarrow','storage',None,'S3','missing_answer')]
dev=[('Dune','database','MariaDB',None,'none'),('Maple','owner','Ann Day','Delta','alias'),('Rose','region','Lyon','Paris','superseded'),('Timber','queue',None,'SQS','missing_answer'),('Comet','framework','Angular','Stone','bridge')]
docs={}; rng=random.Random(582); ids=list(range(1,151)); rng.shuffle(ids)
def put(body,title=None):
 path=(title or 'Log-%03d'%ids.pop())+'.md'
 assert path not in docs
 docs[path]=body
 return path
for split,rows in [('dev',dev),('test',test)]:
 for i,(name,field,target,alt,kind) in enumerate(rows):
  path=[]; trap=kind!='none'; query=f'What is the approved {field} for {name}?'
  if kind in ('alias','bridge'):
   key='Alias' if kind=='alias' else 'Decision record'
   path.append(put(f'{name} release. Alias: {alt}.' if kind=='alias' else f'{name} release. {key}: [[{alt}]].'))
   path.append(put(f'{alt} sign-off. Selected {target}.',alt))
  else:
   if kind in ('superseded','archive','noise','missing_answer'):
    prefix={'superseded':'Revoked in February','archive':'Archive only, retired','noise':'Brainstorm only','missing_answer':'Proposal only, no approval'}[kind]
    put(f'{name} {field}. {prefix}: {alt}.')
   if target:
    change=f' Replaces {alt}.' if kind=='superseded' else ''
    path.append(put(f'{name} approved {field}: {target}.'+change))
  q=dict(id=f'{split}_{i+1:02}',text=query,has_trap=trap,trap_type=kind,family_id=name,split=split,required_hops=len(path),target=target,required=path,
    gold=dict(expectedFacts=[dict(id=f'F{j+1}',sourceNote=p,description=docs[p],keyword=target if j==len(path)-1 else alt,expected=True) for j,p in enumerate(path)],expectedContradictions=[],expectedGaps=[] if target else [f'No approved {field} for {name}']))
  (root/split/(q['id']+'.json')).write_text(json.dumps(q,indent=2)+'\n')
for name in 'Rain Lunar Fjord Oak Lake Rocket Acorn Aspen Mist Coraline Marsh Otter Haze Ocean River Pebble'.split():
 for field,value in [('database','Cassandra'),('region','Tokyo'),('queue','ActiveMQ'),('browser','Edge'),('language','Swift'),('owner','Jo Grey'),('framework','Ember'),('storage','Glacier')]:
  if len(docs)<130: put(f'{name} approved {field}: {value}.')
assert len(docs)==130
for p,t in docs.items(): (root/'vault'/p).write_text(t+'\n')
