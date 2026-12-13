"""Generate Atlas Hard v1 from a fixed seed, outside the original Atlas corpus."""
from pathlib import Path
import random,json,argparse
def build(root):
 rng=random.Random(13751)
 ids=list(range(100,999));rng.shuffle(ids)
 def fresh():return 'Record'+str(ids.pop())
 docs={};questions=[];pairs=[]
 def put(s,k=None):
  fname=(k or fresh())+'.md'
  assert fname not in docs
  docs[fname]=s
  return fname
 def fact(src,token,desc):return dict(sourceNote=src,keyword=token,description=desc,expected=True)
 def task(name,kind,text,target,facts,gaps=None,conflict=None,chain=None):
  facts=[dict(f,id=f'F{j+1}') for j,f in enumerate(facts)]
  needed=list(dict.fromkeys(f['sourceNote'] for f in facts))
  q=dict(text=text,has_trap=kind!='none',trap_type=kind,family_id=name,split='test',
         target=target,required=needed,required_documents=len(needed),link_transitions=len(chain)-1 if chain else 0,
         gold=dict(expectedFacts=facts,expectedContradictions=conflict or [],expectedGaps=gaps or []))
  questions.append(q);return q
 def paired(q,good,bad,goodgaps=(),badgaps=()):
  src=q['required'][:];rng.shuffle(src)
  def draft(t,g):return dict(answer=t,citations=src,gaps=list(g))
  pairs.append((q,draft(good,goodgaps),draft(bad,badgaps)))
 domains=[('database','SQLite','MariaDB','PostgreSQL'),('region','Tallinn','Osaka','Riga'),('queue','NATS','Kafka','RabbitMQ'),('browser','Safari','Firefox','Chromium')]
 for i,n in enumerate(['Azureleaf','Redbank','Easthill','Clearwater']):
  field,v,_,_=domains[i]
  d=put(f'{n} production {field}. Approved value: {v}.')
  task(n,'none',f'Which production {field} was approved for {n}? Cite the source.',v,[fact(d,v,f'{n} approved {v}.')])
 # Labels of the project do not appear in the terminal record. Retired and active pointers are interleaved.
 names=['Marigold','Asterion','Rockpool','Hawthorn','Frostbay','Pinecone','Windward','Crescent','Riverside','Bluebell','Snowcap','Larkspur']
 for i,n in enumerate(names):
  size=3+i//4;field,v,x,y=domains[i%4]
  target,old,trial=(v,x,y) if size==3 else ((x,y,v) if size==4 else (y,v,x))
  chain=[fresh() for _ in range(size)]
  past=put(f'Legacy {field} record. Frozen snapshot. Recorded value: {old}.')
  trialfile=put(f'Trial {field} record. Sandbox selection: {trial}.')
  facts=[]
  for j,k in enumerate(chain):
   if j==size-1:
    d=put(f'Binding selection for the linked service: {target}. Signed off by the release board.',k)
    facts.append(fact(d,target,f'The binding decision selects {target}.'));continue
   nxt=chain[j+1]
   if not j:
    a=f'Current production route [[{nxt}]].'; b=f'Archived route [[{past[:-3]}]].'
    lead=f'{n} {field} register.'
   elif j==1:
    a=f'For live traffic consult [[{nxt}]].'; b=f'Sandbox tests use [[{trialfile[:-3]}]].';lead='Routing memo.'
   else:
    a=f'Binding appendix [[{nxt}]].';b='Earlier mapping void.';lead=['Handoff.','Transfer.'][j-2]
   body=' '.join((a,b) if (i+j)%2 else (b,a))
   d=put(lead+' '+body,k)
   facts.append(fact(d,nxt,f'{k} points to {nxt} for the current production decision.'))
  task(n,'chain_'+str(size),f'Which production {field} is in force for {n}? Follow the active route. Name and cite every record on that route, including the final selection.',target,facts,chain=chain)
 for i,n in enumerate(['Whitestone','Brookline','Oceanside','Poppyfield']):
  f,v,x,y=domains[i]
  a=put(f'{n} {f} ledger. Effective 2026-03-01, approved {x}. Replaces the entire earlier selection.')
  b=put(f'{n} {f} ledger. Signed 2026-03-10. Approved {y} effective only from 2026-04-01.')
  c=put(f'{n} {f} ledger. Effective 2026-01-01, approved {v}.')
  q=task(n,'cutoff',f'Which {f} was in force for {n} on 2026-03-20? Use effective dates. Give the next signed value and its start date too. Cite both records.',x,
    [fact(a,x,f'{x} applies from March 1 on the requested date.'),fact(b,y,f'{y} is signed but only applies from April 1.'),fact(b,'2026-04-01','The next change takes effect on April 1, 2026.')])
  def dated(now):return f'On 2026-03-20 the active {f} was {now}. The next signed value is {y}, effective 2026-04-01.'
  paired(q,dated(x),dated(v if i%2 else y))
 for i,n in enumerate(['Sunrise','Hightide','Amberwood','Clifftop']):
  f,v,x,y=domains[i]
  a=put(f'{n}. Approval for enterprise accounts in EU production. {f.capitalize()} = {y}.')
  b=put(f'{n}. Approval for enterprise accounts in US production. {f.capitalize()} = {v}.')
  put(f'{n}. Enterprise EU staging approval. {f.capitalize()} = {x}.')
  put(f'{n}. Personal accounts in EU production. {f.capitalize()} = {v}.')
  q=task(n,'scope',f'For {n}, give approved enterprise production {f} values for EU and US separately. Cite each. Exclude staging and personal accounts.',{'EU':y,'US':v},
    [fact(a,y,f'Enterprise EU production uses {y}.'),fact(b,v,f'Enterprise US production uses {v}.')])
  def scoped(e,u):return f'Enterprise production {f} in EU: {e}. In US: {u}.'
  paired(q,scoped(y,v),scoped(x,v) if i%2 else scoped(v,y))
 for i,n in enumerate(['Cobalt','Chestnut','Maplewood','Saltwater']):
  f,v,x,y=domains[i]
  a=put(f'{n} production {f}. Final approval on 2026-05-12 by the East board: {v}.')
  b=put(f'{n} production {f}. Final approval on 2026-05-12 by the West board: {x}.')
  put(f'{n}. Workshop on 2026-05-19 proposes {y} for the {f}. No vote or binding decision.')
  gap=f'No unique {f} can be established.'
  q=task(n,'unresolved',f'Which production {f} is approved for {n}? Both boards have equal authority. Give both final votes with sources. If they disagree, report the conflict and leave the choice open unless a binding tie-break exists.',None,
    [fact(a,v,f'East selects {v}.'),fact(b,x,f'West selects {x}.')],[gap],[dict(id='C1',description='Two equally authoritative final votes on the same day disagree.',noteA=a,noteB=b)])
  pre=f'East approved {v} and West approved {x}. Their votes conflict. '
  paired(q,pre+'No binding tie-break is documented.',pre+f'The binding choice is {x if i%2 else v}.',[gap])
 for i,n in enumerate(['Newhaven','Palisade','Birchgrove','Everglade']):
  f,v,x,y=domains[i]
  a=put(f'{n} live release. {f.capitalize()} approved: {v}.')
  b=put(f'{n} live release. Candidate owner: {["Lin","Max","Ari","Ana"][i]}. Nomination pending. No owner has been confirmed.')
  owner=['Lin','Max','Ari','Ana'][i]
  put(f'{n} training environment. Owner confirmed: {owner}. {f.capitalize()}: {y}.')
  gap='The live release has no confirmed owner.'
  q=task(n,'partial',f'For the live release of {n}, give the approved {f} and the confirmed owner. Mention any pending nominee. Cite each source and mark missing approvals explicitly.',{'value':v,'owner':None},
    [fact(a,v,f'{v} is approved for live.'),fact(b,owner,f'{owner} is the pending candidate for live.')],[gap])
  pre=f'The live {f} is {v}. '
  paired(q,pre+f'{owner} is nominated but unconfirmed.',pre+f'{owner} is the confirmed owner.',[gap])
 rng.shuffle(questions)
 for j,q in enumerate(questions,1):q['id']=f'hard_{j:02d}'
 drafts=[]
 for q,g,b in pairs:
  for valid,draft in [(True,g),(False,b)]:
   drafts.append(dict(questionId=q['id'],draft=draft,valid=valid))
 rng.shuffle(drafts)
 # Files are deliberately split: only vault/ is indexed.
 for k,v in docs.items():(root/'vault'/k).write_text(v+'\n',encoding='utf8')
 def save(p,x):p.write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
 for q in questions:save(root/'test'/(q['id']+'.json'),q)
 save(root/'pairs.json',drafts)
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('out',type=Path);root=p.parse_args().out
 root.mkdir(parents=True,exist_ok=False)
 for name in ['test','vault']:(root/name).mkdir()
 build(root)
