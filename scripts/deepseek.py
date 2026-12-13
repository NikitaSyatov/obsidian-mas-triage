"""Run from a private terminal. Only public synthetic notes enter this benchmark."""
import argparse, datetime as dt, getpass, hashlib, json, os, pathlib, shutil, subprocess, sys, tempfile, warnings, zipfile
base=pathlib.Path(__file__).resolve().parents[1]
def main():
 a=argparse.ArgumentParser()
 a.add_argument('--mode',choices=('pilot','full','security'),default='pilot')
 a.add_argument('--repeats',type=int,choices=(1,2,3),default=1)
 a.add_argument('--check',action='store_true',help='No credentials or network')
 args=a.parse_args()
 os.chdir(base)
 cfg=json.loads(pathlib.Path('experiments/configs/atlas.json').read_text())
 cfg.update(model='deepseek-flash',vaultPath='datasets/atlas/vault',questionDir='datasets/atlas/'+('dev' if args.mode=='pilot' else 'test'),repeats=args.repeats)
 if args.mode=='pilot':cfg['variants']=dict(list(cfg['variants'].items())[:4])
 sources=list(pathlib.Path(cfg['vaultPath']).glob('*.md'))
 questions=list(pathlib.Path(cfg['questionDir']).glob('*.json'))
 if len(sources)!=130 or len(questions)!=(5 if args.mode=='pilot' else 24):sys.exit('Unexpected dataset')
 paths=sorted(str(p.as_posix()) for p in pathlib.Path('datasets/atlas').rglob('*') if p.is_file() and p.suffix in {'.md','.json'})
 known=json.loads(pathlib.Path('scripts/atlas.sha256.json').read_text())
 if any(p.is_symlink() for p in pathlib.Path('datasets/atlas').rglob('*')) or paths!=sorted(known) or any(hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()!=known[p] for p in paths):sys.exit('Unexpected files in dataset')
 node=shutil.which('node')
 if not node or not pathlib.Path('node_modules/ts-node').exists():sys.exit('Install Node and run npm ci first')
 n=(16 if args.mode=='security' else len(questions)*len(cfg['variants']))*args.repeats
 print(f'DeepSeek Flash | {args.mode} | {n} задач, максимум {n*12} вызовов. Плановый верхний бюджет ${n*.05:.2f} по настройкам. Это оценка, не лимит счёта.')
 if args.check:return
 if not sys.stdin.isatty():sys.exit('Use an interactive terminal')
 if input('Платный запуск на синтетических данных. Для подтверждения введите YES: ').strip()!='YES':return
 warnings.simplefilter('error',getpass.GetPassWarning)
 key=getpass.getpass('DeepSeek key (скрытый ввод): ').strip()
 if not key:sys.exit('Empty key')
 env={k:v for k,v in os.environ.items() if k.upper() in {'PATH','HOME','USERPROFILE','SYSTEMROOT','TEMP','TMP','LANG','TMPDIR','LOCALAPPDATA','APPDATA','WINDIR'}}
 env['DEEPSEEK_API_KEY']=key
 with tempfile.TemporaryDirectory() as td:
  folder=pathlib.Path(td)
  result=folder/'run.json'
  cmd=[node,'-r','ts-node/register']
  if args.mode=='security':
   cmd+=['experiments/security_prompt_injection.ts','--model',cfg['model'],'--repeats',str(args.repeats),'--out',str(result)]
  else:
   (folder/'config.json').write_text(json.dumps(cfg,indent=2))
   cmd+=['experiments/research_benchmark.ts','--config',str(folder/'config.json'),'--out',str(result)]
  status=subprocess.run(cmd,env=env).returncode
  env.clear()
  if not result.exists():sys.exit('No results')
  artifacts=[]
  for name in ['config.json','run.json','run.review-packet.json','run.review-template.json']:
   f=folder/name
   if f.exists():
    data=f.read_bytes()
    if key.encode() in data:sys.exit('Secret detected, no export')
    artifacts.append((name,data))
  stamp=dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
  out=pathlib.Path(f'deepseek_{args.mode}_{stamp}'+('_partial' if status else '')+'.zip')
  with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED) as z:
   for name,data in artifacts:z.writestr(name,data)
  print('Архив с ответами, без ключа:',out)
  sys.exit(status)
if __name__=='__main__':main()
