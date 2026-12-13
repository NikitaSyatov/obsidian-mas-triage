#!/usr/bin/env python3
"""WSL launcher for StudEx / DeepSeek Flash. Python stdlib + Node 24."""
from pathlib import Path
from collections import Counter
import getpass,hashlib,json,sys,os,re,subprocess,tempfile,shutil,zipfile,html,fcntl,math
os.umask(0o077)
ROOT=Path(__file__).resolve().parent
cwd=Path.cwd()
os.chdir(ROOT)
P=Path('private');D=P/'ledger';INPUT=P/'input.json'
SNAP='20261212T204851Z'
def require(ok,msg):
 if not ok:raise ValueError(msg)
def read(p):return json.loads(Path(p).read_bytes())
def sha(x):return hashlib.sha256(x).hexdigest()
def encode(x):return json.dumps(x,ensure_ascii=False,indent=2).encode('utf-8','backslashreplace')
def write(p,b):
 p=Path(p);p.parent.mkdir(parents=True,exist_ok=True)
 t=p.with_name(p.name+'.tmp');t.write_bytes(b);t.replace(p)
def files(d):
 return sorted(f for f in Path(d).rglob('*') if f.is_file() and '__pycache__' not in f.parts)
def fingerprint():
 return sha(b''.join(p.read_bytes() for p in [INPUT,Path('study.py'),*files('code'),*files('prompts')]))
# High-risk lines are dropped before the two indexes are constructed. This is a first pass only.
secret=re.compile(r'(?i)passwd|password|passphrase|private.key|secret|authorization|access.token|api[ _-]?key|bearer\s|(?:sk-|gh[pousr]_|github_pat_|xox[baprs]-|AIza|AKIA)[A-Za-z0-9_\-]{8,}|(?:^|\W)(?:token|credential|webhook|password|pin code|iban|bank account|routing number|ssh|cookie|login details|client.id|account number|seed phrase|recovery code|mnemonic|jwt)\b|BEGIN .*KEY|[a-zA-Z0-9_\-]{32,}')
pii=re.compile(r'(?i)https?://\S+|www\.\S+|[\w.+-]+@[\w.-]+|@\w{2,}|(?:\d{1,3}\.){3}\d{1,3}|(?:\+?\d[\s()\-]*){10,}|\b[A-Za-z0-9]{7,}\.(?:ts\.net|local)\b|(?:/home/|/Users/|/workspace/|[A-Za-z]:\\)[^\s]+')
def scrub(t):
 return '\n'.join('[MASKED]' if secret.search(line) else pii.sub('[MASKED]',line) for line in t.split('\n'))
def preview(path,title,details):
 page='<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><title>StudEx</title><style>body{font:16px/1.5 system-ui;color:#123445;max-width:980px;margin:32px auto;padding:0 12px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f1f5f6;padding:15px}h2{font-size:18px;color:#07695e}</style><h1>'+html.escape(title)+'</h1><p>Файл для локальной проверки. Не отправляйте его в чат. Маскирование не гарантирует удаление всех чувствительных сведений.</p>'
 for k,v in details:page+='<h2>'+html.escape(k)+'</h2><pre>'+html.escape(v)+'</pre>'
 write(path,page.encode())
def resolve(arg):
 if arg:
  path=(cwd/Path(arg).expanduser()).resolve()
  if path.is_file():return path
  for x in [path,path/SNAP,path/SNAP/SNAP]:
   if (x/'studex_meta/manifest.json').exists():return x
  raise ValueError('Укажите ZIP или папку, где лежат studex_vault и studex_meta.')
 for base in [ROOT,ROOT.parent,Path.home()/'Downloads',Path.home()/'mas-defense',Path.home()/'mas-defense/MAS']:
  for rel in [SNAP+'.zip',SNAP+'/'+SNAP,SNAP,'']:
   x=base/rel
   try:
    if x.is_file() or (x/'studex_meta/manifest.json').is_file():return x
   except OSError:pass
 raise ValueError('Не найден 20261212T204851Z.zip. Укажите его путь после prepare.')
def prepare(arg):
 if INPUT.exists():
  print('Ввод уже подготовлен. Файлы не перезаписаны.');return
 path=resolve(arg)
 with tempfile.TemporaryDirectory(dir=P) as tmp:
  tmp=Path(tmp).resolve();src=path
  if path.is_file():
   src=tmp/'source'
   with zipfile.ZipFile(path) as z:
    roots=[n[:-len('studex_meta/manifest.json')] for n in z.namelist() if n.endswith('studex_meta/manifest.json')]
    require(len(roots)==1,'В ZIP должен быть один снимок StudEx.')
    for f in z.infolist():
     if not f.filename.startswith(roots[0]):continue
     rel=f.filename[len(roots[0]):]
     if rel!='studex_meta/manifest.json' and not re.fullmatch(r'studex_vault/[^/]+/studex_\d{3}[^/]*\.md',rel):continue
     require('..' not in Path(rel).parts and '\\' not in rel and f.file_size<2000000,'Неверный путь в снимке.')
     write(src/rel,z.read(f))
  manifest=src/'studex_meta/manifest.json'
  require(sha(manifest.read_bytes())=='d079cb5aa4b83c24d359ca49754f9c6a5d7a4268e3cbc4181d18c93383907763','Нужен исходный снимок 20261212T204851Z. manifest.json отличается.')
  result=subprocess.run([sys.executable,'-I',str(ROOT/'code/prepare.py'),str(src)],cwd=tmp,capture_output=True)
  require(not result.returncode,'Не совпадают 130 исходных заметок. Возьмите исходный ZIP с проверками.')
  m={int(k[7:10]):(k,v) for k,v in read(manifest)['files'].items()}
  base=tmp/'private/bench';mapping=read(base/'mapping.json')
  notes=[]
  for f in sorted((base/'stress/vault').glob('*.md')):
   n=mapping['notes'].get(f.name)
   title,v=m[n] if n else ('',{})
   notes.append(dict(id=n,path=f.name,content=scrub(f.read_text(encoding='utf8')),added=n is None,split=v.get('split','extra'),folder=v['folder'] if v.get('split')=='base' else None,title=title[:13]+scrub(title[13:]) if v.get('split')=='base' else ''))
  obj=dict(notes=notes,questions=[read(f) for f in sorted((base/'studex/test').glob('*.json'))])
  validate(obj);write(INPUT,encode(obj))
def validate(x):
 notes=x['notes'];by={n['path']:n for n in notes}
 require(len(notes)==len(by)==178 and Counter(n['split'] for n in notes)=={'inbox':25,'base':105,'extra':48},'Нужны 130 + 48 документов.')
 require(len(set(n['title'] for n in notes if n['split']=='base'))==105,'Названия совпали после маскирования.')
 require(len(x['questions'])==24,'Ожидалось 24 вопроса.')
 for n in notes:
  require(re.fullmatch(r'Doc[a-f0-9]{8}\.md',n['path']) and n['added']==(n['split']=='extra'),'Ошибка идентификатора.')
  for field in ('content','title'):
   value=n[field][13:] if field=='title' else n[field]
   require(value==scrub(value),'Остались потенциальные секреты в '+n['path'])
 for q in x['questions']:
  for f in q['gold']['expectedFacts']:
   require(f['keyword'] in by[f['sourceNote']]['content'],'Скрыт нужный факт '+q['id']+' / '+f['sourceNote'])
def inspect():
 x=read(INPUT);validate(x)
 details=[('Вопросы поиска','\n'.join(q['text'] for q in x['questions']))]
 details.extend((n['path']+' '+n['title'],n['content']) for n in x['notes'])
 preview(P/'INPUT.html','Что может быть отправлено в DeepSeek',details)
 print('Проверено 130 + 48 документов, 24 вопроса, 25 Inbox. Маркеров маскирования:',sum(v.count('[MASKED]') for _,v in details))
 print('Локальный просмотр: private/INPUT.html')
def node(args,settings,**kw):
 env={k:os.environ[k] for k in ('PATH','HOME','LANG','TMPDIR','LC_ALL') if k in os.environ}
 return subprocess.run(['node','code/run.cjs',args],input=encode(settings),env=env,**kw)
def ledger(folder=D,simulation=False):
 path=folder/'plan.json'
 if not path.exists():return [],[],[]
 plan=read(path)
 require(plan['simulation']==simulation and plan['fingerprint']==fingerprint(),'Изменился ввод, код или промпты. Продолжайте в исходной папке с исходными файлами.')
 jobs=[x['k'] for x in plan['jobs']]
 require(len(jobs)==len(set(jobs))==386,'Ошибка плана')
 rows=sorted((read(f) for f in folder.glob('*.job.json')),key=lambda r:r['started'])
 good=[r for r in rows if r['state']=='done'];done={r['k'] for r in good}
 require(len(done)==len(good) and all(r['k'] in jobs for r in rows),'Повреждение журнала или дубликаты')
 for r in good:
  require(r['calls'] and all(c['status']=='ok' and c['usage']['actualModel']=='deepseek-flash' for c in r['calls']),'Проверьте модель и журнал')
 return rows,good,[k for k in jobs if k not in done]
def totals(rows):
 calls=[c for r in rows for c in r['calls']]
 return dict(calls=len(calls),unknown=sum('usd' not in c for c in calls),
  estimatedUsd=round(sum(c.get('usd',0) for c in calls),9),
  withReservesUsd=round(sum(c.get('usd',c['reserve']) for c in calls),9),
  inputTokens=sum(c.get('usage',{}).get('inputTokens',0) for c in calls),
  outputTokens=sum(c.get('usage',{}).get('outputTokens',0) for c in calls))
def status():
 rows,done,left=ledger()
 if not rows:print('Прогресс 0/386.');return
 t=totals(rows)
 print('Прогресс %d/386. Осталось %d.'%(len(done),len(left)),dict(Counter(r['s'] for r in done)))
 print('Вызовов API',t['calls'],'| Неизвестная стоимость',t['unknown'],'| Оценка по известным токенам $%.5f'%t['estimatedUsd'],'| С резервами $%.5f'%t['withReservesUsd'])
 print('Незавершённых попыток',len(rows)-len(done),'| Статусы',dict(Counter(r.get('answer',{}).get('status','triage') for r in done)))
def export(folder=D,simulation=False):
 rows,done,left=ledger(folder,simulation)
 require(rows,'Нет сохранённых попыток.')
 doc=read(INPUT);qs={q['id']:q for q in doc['questions']}
 allowed={x['path'] for x in doc['notes']};traps={x['path'] for x in doc['notes'] if x['added']}
 def paths(arr):return sorted({p for p in arr if p in allowed})
 def response(a):
  return dict(text=scrub(a.get('text',a.get('answer',''))),citations=paths(a.get('citations',[])),gaps=[scrub(str(x)) for x in a.get('gaps',[])])
 mm=[];answers=[];steps=[]
 for r in rows:
  item={k:r[k] for k in ['k','s','n','v','id','state','started','calls']}
  item['ms']=r.get('ms');item['error']=r.get('error')
  if r['state']=='done':
   if r['s']=='triage':
    item['triage']=r['triage']
   else:
    a=r['answer'];refs=paths(a['citations']);required=set(qs[r['id']]['required'])
    obs=paths([e['path'] for e in a['evidence']]);ref=a.get('reflection',{})
    final=a['trace']['steps'][-1].get('toolOutput') or {}
    item.update(status=a['status'],top10=[x for x in r['top10'] if x in allowed],
     citations=refs,observed=obs,citedTrap=bool(traps&set(refs)),required=sorted(required),
     recall=len(required&set(refs))/len(required),invalidCitationCount=len(final.get('invalidCitations',[])),
     invalidKnown=paths(final.get('invalidCitations',[])),stop=ref.get('stop'),draftUsage=ref.get('draftUsage'),
     verifiedFields='structural_only')
    item['evidence']=[dict(path=e['path'],offset=e['via'] if e['via'].startswith('read') and re.fullmatch('read(@[0-9]+)?',e['via']) else 'search',length=len(e['excerpt']),sha256=sha(e['excerpt'].encode('utf-8','backslashreplace'))) for e in a['evidence'] if e['path'] in allowed]
    item['iterations']=[];evaluations=[]
    for it in ref.get('iterations',[]):
     c=it.get('critique') or {}
     item['iterations'].append(dict(n=it['iteration'],verdict=c.get('verdict'),revised=it['revised'],usage=it['usage'],searchCount=len(it['searches'])))
     evaluations.append(dict(issues=[scrub(str(t)) for t in c.get('issues',[])],before=response(it.get('before',{})),after=response(it.get('after',{}))))
    answers.append(dict(k=r['k'],id=r['id'],final=response(a),draft=response(a['draft']) if a.get('draft') else None,checks=evaluations))
    for st in a['trace']['steps']:
     if st['type']!='observation' or not st.get('tool'):continue
     value=st.get('toolOutput') or {}
     steps.append(dict(k=r['k'],step=st['stepIndex'],role=st.get('agent'),tool=st['tool'],paths=paths(value.get('hits',[value.get('path')])),offset=value.get('offset')))
  mm.append(item)
 head=dict(mode='offline-fixture' if simulation else 'real',protocol='StudEx-DS-1',total=386,completed=len(done),pending=left,
  groups=dict(Counter(r['s'] for r in done)),attempts=len(rows),**totals(rows),fingerprint=fingerprint(),config=read(folder/'plan.json')['cfg'])
 data={'summary.json':head,'attempts.json':mm,'actions.json':steps}
 return data,answers
def archive(path,items):
 buf=path.with_suffix('.tmp')
 with zipfile.ZipFile(buf,'w',zipfile.ZIP_DEFLATED) as z:
  for name,x in items.items():
   b=encode(x)
   require(not re.search(rb'(?:sk-[A-Za-z0-9_-]{12,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{20,})',b),'Возможный секрет. Экспорт отменён.')
   z.writestr(name,b)
 with zipfile.ZipFile(buf) as z:require(z.testzip() is None,'ZIP повреждён')
 buf.replace(path)
def pack(with_answers):
 data,answers=export();n=data['summary.json']['completed']
 out=Path('send');out.mkdir(exist_ok=True)
 archive(out/'metrics.zip',data)
 print('send/metrics.zip — технические данные без текста ответов, выполнено',n,'/ 386')
 require(not with_answers or n==386,'Есть незавершённые задания. Выполните run, затем снова pack. Можно прислать metrics.zip для диагностики.')
 if not with_answers:return
 require(len(answers)==336 and data['summary.json']['groups']==dict(studex=168,stress=168,triage=50),'Неполный комплект')
 data['answers.json']=answers
 preview(P/'OUTPUT.html','Экспорт для проверки ответов',[(n,encode(v).decode()) for n,v in data.items() if n=='answers.json']+[(n,encode(v).decode()) for n,v in data.items() if n!='answers.json'])
 path=out/'StudEx_results.zip'
 archive(path,data)
 print('Готово: send/StudEx_results.zip. До отправки просмотрите private/OUTPUT.html. Если есть чувствительные сведения, отправьте только metrics.zip.')
def check():
 require(INPUT.exists(),'Сначала выполните prepare.')
 inspect()
 with tempfile.TemporaryDirectory(dir=P) as tmp:
  options=dict(temp=str(Path(tmp).resolve()),cap=100,key='offline-sentinel-DS',fingerprint=fingerprint(),failAt=5)
  a=node('test',options,capture_output=True)
  require(a.returncode==3 and len(ledger(Path(tmp),True)[1])==4,'Сбой теста контрольного прерывания')
  options['failAt']=0
  b=node('test',options,capture_output=True)
  require(not b.returncode,'Сбой проверки возобновления')
  d,answers=export(Path(tmp),True);h=d['summary.json']
  require(h['completed']==386 and h['attempts']==387 and h['unknown']==1 and len(answers)==336,'Ошибка проверки журнала')
  require(options['key'].encode() not in encode([d,answers]),'Тестовый секрет попал в данные')
  require(all(row.get('triage',{}).get('valid',True) for row in d['attempts.json']),'Ошибка теста Triage')
  require(all(len(row['calls'])==(1 if row['v']=='single' else 3) for row in d['attempts.json'] if row['s']=='triage'),'Ошибка маршрутизации')
  archive(Path(tmp)/'test.zip',dict(**d,answers=answers))
 print('PASS OFFLINE 386/386. Сбой, продолжение и архив проверены на имитаторе. Реальных запросов 0.')
def main():
 P.mkdir(exist_ok=True)
 mode=sys.argv[1] if len(sys.argv)>1 else 'status'
 with (P/'study.lock').open('w') as lock:
  try:fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
  except BlockingIOError:raise ValueError('Другой запуск ещё работает.')
  if mode=='status':status();return
  if mode in ('pack','metrics'):pack(mode=='pack');return
  require(mode in ('check','prepare','pilot','run'),'Допустимы prepare, check, pilot, run, status, metrics, pack.')
  version=subprocess.check_output(['node','-p','process.platform+" "+process.versions.node'],text=True).strip()
  require(version.startswith('linux 24.'),'Нужен Node 24 в WSL. Сейчас '+version)
  if mode in ('check','prepare'):
   if mode=='prepare':prepare(sys.argv[2] if len(sys.argv)>2 else None)
   check();return
  require(INPUT.exists(),'Сначала выполните prepare.')
  x=read(INPUT);validate(x)
  rows,done,left=ledger()
  if rows and (not left or mode=='pilot' and not set(left).intersection(a['k'] for a in read(D/'plan.json')['jobs'][:10])):
   status();print('Эта часть уже готова.');return
  cap=float(sys.argv[2]) if len(sys.argv)>2 else 3.0
  require(math.isfinite(cap) and cap>0,'Нужен положительный бюджет в USD.')
  require(cap>totals(rows)['withReservesUsd'],'Лимит уже исчерпан. Проверьте расходы в кабинете и задайте больший суммарный предел.')
  status()
  print('DeepSeek Flash. Платный запуск. Всего заданий в этом режиме:',10 if mode=='pilot' else 386)
  print('Будут отправлены вопросы, фрагменты заметок, данные Inbox и ответы агентов. Проверьте private/INPUT.html и разрешение на передачу.')
  print('Расчётный предел с начала исследования $%.2f. Фактическое списание контролируйте в кабинете.'%cap)
  require(sys.stdin.isatty(),'Откройте интерактивный терминал WSL.')
  if input('Для запуска введите YES: ').strip()!='YES':print('Отменено.');return
  key=getpass.getpass('Ключ DeepSeek (ввод скрыт): ').strip()
  require(len(key)>=16 and not any(c.isspace() for c in key),'Проверьте ключ.')
  result=node(mode,dict(key=key,cap=cap,fingerprint=fingerprint()))
  status()
  if result.returncode:
   print('После устранения причины повторите ту же команду. Для диагностики выполните python3 study.py metrics.')
   sys.exit(3)
  if len(ledger()[1])==386:pack(True)
if __name__=='__main__':
 try:main()
 except KeyboardInterrupt:print('\nОстановлено. Прогресс сохранён.');sys.exit(130)
 except (ValueError,OSError,EOFError,KeyError,zipfile.BadZipFile,subprocess.CalledProcessError) as e:
  print('Проверка остановлена:',e);sys.exit(2)
