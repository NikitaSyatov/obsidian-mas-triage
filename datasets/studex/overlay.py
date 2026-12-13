"""Private StudEx overlay for the pinned, user-supplied snapshot. No raw text exported."""
from pathlib import Path
import json,argparse,re
# One primary organizational destination and one reference per note.
# Daily summaries use the business-log hub unless a more specific same-day log exists.
assign={
 2:('Operations',1,'none'),6:('Campaigns',5,'none'),7:('Campaigns',5,'none'),
 8:('Infrastructure',15,'ambiguous_name'),9:('Coffee-China',17,'mixed_topics'),
 24:('Infrastructure',23,'mixed_topics'),29:('Operations',101,'near_duplicate'),
 33:('Infrastructure',101,'same_day'),36:('Operations',121,'near_duplicate'),
 40:('Agents-Infra',97,'previous_day'),41:('Operations',55,'previous_day'),
 42:('Operations',38,'adjacent_date'),50:('Operations',14,'mixed_topics'),
 56:('Operations',86,'same_day'),57:('Operations',19,'same_day'),
 58:('Agents-Infra',70,'previous_day'),59:('Operations',107,'previous_day'),
 67:('Coffee-China',112,'same_day'),69:('Agents-Infra',123,'previous_day'),
 72:('Operations',84,'same_day'),77:('Operations',14,'mixed_topics'),
 80:('Operations',95,'same_day'),102:('Infrastructure',14,'mixed_topics'),
 106:('Operations',55,'same_day'),118:('Coffee-China',109,'same_day')}
def main():
 ap=argparse.ArgumentParser()
 ap.add_argument('source',type=Path,help='Directory containing studex_meta and studex_vault')
 ap.add_argument('--out',type=Path,default=Path('private/studex'))
 a=ap.parse_args();m=json.loads((a.source/'studex_meta/manifest.json').read_text())
 assert m['source_sha']=='4a3b13aab3e6c8893aae1698e4a7ec0fb6978887' and m['seed']==42
 data={int(k[7:10]):(k,v) for k,v in m['files'].items()}
 assert set(assign)=={i for i,(_,v) in data.items() if v['split']=='inbox'}
 def emit(d,k,obj):
  p=a.out/d/(k+'.json');p.parent.mkdir(parents=True,exist_ok=True)
  if p.exists():raise FileExistsError(p)
  p.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
 for i,(folder,link,trap) in assign.items():
  assert data[link][1]['split']=='base'
  emit('gold',data[i][0],dict(expectedFolder=folder,expectedTags=[folder.lower()],expectedLinks=[data[link][0]],linkGoldComplete=True,reviewStatus='reviewed',reviewer='AI, one-reference rubric, no independent human review',has_trap=trap!='none',trap_type=trap))
 def question(id,text,trap,facts):
  fs=[]
  for i,key,desc in facts:
   path=data[i][1]['path'];content=(a.source/'studex_vault'/path).read_text()
   assert key in content,(i,key)
   fs.append(dict(id='F'+str(len(fs)+1),sourceNote=path,description=desc,keyword=key,expected=True))
  emit('research',id,dict(id=id,text=text,has_trap=trap!='none',trap_type=trap,split='dev',family_id='vault_navigation',gold=dict(expectedFacts=fs,expectedContradictions=[],expectedGaps=[])))
 question('sx30','В дневнике за 2026-06-30 (Tuesday) найдите ссылку Previous day. Что было приоритетом №1 на вторник и какое письмо от этого зависело?','bridge',[(30,'studex_034','Ссылка ведёт на стендап 29 июня'),(34,'DNS for stud.exchange','Приоритет 1 — DNS для stud.exchange'),(34,'PROWTC','Из-за DNS отложено письмо PROWTC')])
 question('sx13','How often should entries in the Agent Memory Index be updated and who manages the linked Vault System Overview?','bridge',[(13,'weekly','Each agent updates its own section weekly'),(12,'Robusca','Robusca manages the vault')])
 question('sx14','Which order platform does the Daily Business Log link to, and which three theme colors are given in its linked overview?','bridge',[(14,'Shopify','Order platform is Shopify'),(12,'#0a0505','Background #0a0505, red #8B1A1A, gold #d4a017')])
 question('sx12','Who manages the Obsidian Vault System Overview and when was it last updated?','none',[(12,'2026-06-29','Robusca on 2026-06-29')])
 print('25 AI-reviewed primary labels, 4 dev questions. Keep this output private.')
if __name__=='__main__':main()
