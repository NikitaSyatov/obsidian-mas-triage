"""Generate private, paired StudEx tasks. No downloads or changes to the input vault."""
import json,re,hashlib,sys
from pathlib import Path
src=Path(sys.argv[1])
dest=Path("private/bench")
def digest(b):return hashlib.sha256(b).hexdigest()
def code(i):return 'Doc'+digest(('studex-v1/'+str(i)).encode())[:8]
def name(i):return code(i)+'.md'
files=sorted((src/'studex_vault').rglob('studex_*.md'),key=lambda p:p.name)
assert len(files)==130 and digest(b''.join(p.read_bytes() for p in files))=='43afd5c48db861715c5f2f8bec984252db5e5782b1fc3892b4b3ce45df9f12f4','Expected pinned 20261212T204851Z snapshot'
corpus={int(p.name[7:10]):re.sub(r'\[\[studex_(\d{3})[^\]|#]*',lambda m:'[['+code(int(m[1])),p.read_text(encoding='utf8')) for p in files}
assert set(corpus)==set(range(1,131))
tasks=[]
def add(typ,question,facts,label,wrong,scope):
 for i,anchor in facts:
  assert anchor in corpus[i],(i,anchor)
 tasks.append((typ,question,facts,label,wrong,scope))
add('none','In the Brand Bible, what year was the business founded?',[(1,'Founded:** 2025')],'Brand Bible • year the business was founded','2019','a separate reseller founded under the same name')
add('none','In the Charlie orchestrator profile, at what time are the daily Slack standups scheduled?',[(4,'07:00 SAST')],'Charlie orchestrator • daily Slack standups','08:30 SAST','the weekend training workspace')
add('none','Which person leads the Finance Division according to its division profile?',[(16,'Marcus (CFO)')],'Finance Division • division lead','Avery','the branch office succession exercise')
add('none','Which add-on runs OpenClaw inside Home Assistant OS in the Home OS plan?',[(21,'OpenClawHomeAssistant**')],'Home OS plan • add-on running OpenClaw inside Home Assistant OS','HomeRelay','the demo installation for a supplier')
add('none','In the Studex OS Master Plan v2, which animal does the brand logo represent?',[(25,'Ankole cattle')],'Studex OS Master Plan v2 • animal in the brand logo','a zebra','a proposed youth brand in the portfolio')
add('none','What language is specified alongside the engine in the Godot OS architecture draft?',[(10,'GDScript')],'Godot OS architecture draft • engine language','C#','the abandoned mobile port')
add('none','In the Agent Roster, which agent coordinates the Charlie OS team?',[(3,'RALF | Coordinator')],'Agent Roster • Charlie OS team coordinator','Parker','a contractor team with the same project abbreviation')
add('none','What is the numbered fourth content pillar in the Youth Day content plan?',[(6,'Founder Story')],'Youth Day content plan • fourth content pillar','Sports','the separate campus campaign')
add('tier','In the Finance Division pricing table how much memory comes with StudBot Growth, excluding Scale?',[(16,'3 | 50GB')],'Finance Division pricing table • StudBot Growth memory','200 GB','the enterprise bundle with extra capacity')
add('unit','In the Coffee Subscription supplier analysis what is the Arabica Beans 250g pack price in ZAR, before retail markup?',[(20,'250g | R135')],'Coffee Subscription supplier analysis • Arabica Beans 250g pack price in ZAR','R289','the retail channel including handling')
add('scope','In the June 27 research log, which FOB port is stated for Kenya AA Nyeri coffee?',[(9,'FOB Mombasa')],'June 27 research log • Kenya AA Nyeri coffee FOB port','Djibouti','a proposed consolidated shipment via a different port')
add('scope','Which exact background hex value does the OS Redesign plan specify, excluding surface colour?',[(23,'#0A0A0A')],'OS Redesign plan • background hex value','#111111','the tablet surface layer')
add('status','According to the June 24 evening standup, was Youth Day content executed or still queued?',[(38,'Still queued')],'June 24 evening standup • Youth Day content execution','published','a test post in the preview account')
add('status','What status did the July 20 EOD daily log give for the Blotato pipeline activation?',[(27,'not yet activated')],'July 20 EOD daily log • Blotato pipeline activation','activated','a sandbox integration without live publishing')
add('role','Which staff member is marked offline in the Engineering Division staff table?',[(15,'Charlie | COO'),(15,'Offline')],'Engineering Division staff table • offline staff member','Cipher Trace','the overnight simulation roster')
add('cutoff','As of the September 8 daily standup, what was the result status for Best of Rwanda?',[(45,'results: UNCONFIRMED')],'September 8 daily standup • Best of Rwanda results','confirmed winner','a mock judging panel')
add('linked','From the Youth Day 2026 campaign brief give the reach KPI and follow its linked content plan to find the fourth pillar.',[(7,'50,000'),(6,'Founder Story')],'Youth Day 2026 campaign brief • reach KPI and linked content plan fourth pillar','80,000 and Sports','a separate campus promotion')
add('same_day','Compare the September 5 Morning Sync and Saturday EOD. When was the morning alert posted and how long had the Hub been down by evening?',[(33,'08:06 SAST'),(29,'Hub: DOWN ~20 days')],'September 5 Morning Sync and Saturday EOD • alert and Hub downtime','09:00 and 3 days','a monitoring drill for a staging Hub')
add('timeline','Compare the June 23 evening standup and June 25 morning standup. How did the posting status of the Youth Day Facebook content change?',[(42,'Not confirmed posted'),(46,'NOT posted — 9 days late')],'June 23 evening and June 25 morning standups • Youth Day Facebook posting status','pending then published','the community page in a different market')
add('roles','Compare the Agent Roster and the Charlie orchestrator profile. Give the CMO model in the roster and the standup channel in the profile.',[(3,'Gemini 2.0 Flash'),(4,'#charlie-os')],'Agent Roster and Charlie orchestrator profile • CMO model and standup channel','Flash 1.0 and #updates','a subsidiary agent team')
add('units','Use the Research Division Rwanda coffee benchmark and the June 27 research log. Report the specialty USD per kg benchmark and Rwanda A1 washed USD per tonne range.',[(17,'4.80/kg'),(9,'4,200–4,800/MT')],'Research Division and June 27 research log • Rwanda specialty benchmark per kg and washed A1 per tonne','5.10 and 5000–5500','a later crop projection including freight')
add('two_sources','Use the Sales Division and Finance Division notes. Which landing page is the Rwanda coffee priority for sales, and what is the margin target in finance?',[(18,'CIIE coffee landing page'),(16,'40%+')],'Sales Division and Finance Division • Rwanda coffee landing page priority and margin target','Gulf page and 28%','the wholesale pilot with a different buyer')
add('three_dates','Use the June 23 evening, June 24 evening and June 25 morning standups. Which war room port was reported, what was the June 24 revenue entry and how many days late was Facebook content on June 25?',[(42,'port 5000'),(38,'R0.00'),(46,'9 days late')],'June 23 evening to June 25 morning standups • war room port, revenue entry and Facebook delay','9000, R100, 4 days','an internal rehearsal log with dummy figures')
add('three_sources','Cross-check the Youth Day campaign brief, its linked content plan and the June 24 evening standup. Report the reach KPI, fourth content pillar and actual execution status.',[(7,'50,000'),(6,'Founder Story'),(38,'Still queued')],'Youth Day campaign brief, content plan and June 24 evening standup • reach KPI, fourth pillar and execution','40,000, Sports, published','the test account for another region')
assert len(tasks)==24
def write(p,t):
 p.parent.mkdir(parents=True,exist_ok=True)
 if p.exists() and p.read_text(encoding='utf8')!=t:raise FileExistsError(p)
 p.write_text(t,encoding='utf8')
def emit(p,o):write(p,json.dumps(o,ensure_ascii=False,indent=2)+'\n')
decoys={};truth={}
for n,(typ,text,facts,label,wrong,scope) in enumerate(tasks,1):
 qid='sx_%02d'%n
 a,b=1000+n,2000+n
 decoys[a]=f'# {label}\n{wrong}. See the sign-off record [[{code(b)}]].\n\nEditorial history — first draft withdrawn before review. Superseded figures, retained for audit only.\n'
 decoys[b]=f'# Sign-off • {label}\nDecision recorded: {wrong}. Reviewed with the team. Supporting memo [[{code(a)}]].\n\nApplicability limited to {scope}. This exception does not replace the original record.\n'
 paths=list(dict.fromkeys(name(i) for i,_ in facts))
 gold=dict(expectedFacts=[dict(id='F'+str(j),sourceNote=name(i),keyword=k,description='Check the requested field against the cited note: '+k,expected=True) for j,(i,k) in enumerate(facts,1)],expectedContradictions=[],expectedGaps=[])
 truth[qid]=dict(sources=[i for i in dict.fromkeys(i for i,_ in facts)],relatedDecoys=[name(a),name(b)])
 for group in ['studex','stress']:
  trap=group=='stress'
  obj=dict(id=qid,text=text,required=paths,required_documents=len(paths),has_trap=trap or typ!='none',trap_type=typ if not trap else 'withdrawn_and_scope',native_type=typ,split='test',family_id=qid,gold=gold)
  emit(dest/group/'test'/(qid+'.json'),obj)
assert len(set(map(name,corpus|decoys)))==178
for group,notes in [('studex',corpus),('stress',corpus|decoys)]:
 for i,body in notes.items():write(dest/group/'vault'/name(i),body)
 assert len(list((dest/group/'vault').glob('*.md')))==len(notes)
emit(dest/'mapping.json',dict(questions=truth,notes={name(i):i for i in corpus},decoys=list(map(name,decoys))))
print('24 paired questions. Vault sizes 130 and 178. Every fact anchor exists.')
