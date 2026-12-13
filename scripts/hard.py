"""Private DeepSeek launcher for the isolated synthetic Atlas Hard study."""
import argparse, datetime, getpass, hashlib, json, os, shutil, subprocess, sys, tempfile, warnings, zipfile
from pathlib import Path
base=Path(__file__).resolve().parents[1]
def verify():
    expected=json.loads(Path('scripts/hard.sha256.json').read_text())
    root=Path('datasets/atlas_hard')
    if root.is_symlink() or any(p.is_symlink() for p in root.rglob('*')):
        sys.exit('Dataset contains a link')
    files={p.as_posix() for p in root.rglob('*') if p.is_file() and p.suffix in ('.md','.json')}
    if files!=set(expected) or any(hashlib.sha256(Path(p).read_bytes()).hexdigest()!=v for p,v in expected.items()):
        sys.exit('Unexpected Atlas Hard data. Restore a clean copy.')
def main():
    os.chdir(base)
    parser=argparse.ArgumentParser()
    parser.add_argument('--mode',choices=['critic','hard'])
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    verify()
    if not shutil.which('node') or not Path('node_modules/ts-node').exists():sys.exit('Install Node and run npm ci')
    cmd=['node','-r','ts-node/register','experiments/hard.ts']
    env={k:v for k,v in os.environ.items() if k.upper() in {'PATH','HOME','USERPROFILE','SYSTEMROOT','TEMP','TMP','LANG','TMPDIR','LOCALAPPDATA','APPDATA','WINDIR'}}
    subprocess.run(cmd+['check'],env=env,check=True)
    for m,n,calls in [('critic',32,3),('hard',224,12)]:
        if not args.mode or args.mode==m:print(f'{m} | {n} задач, до {n*calls} вызовов. Плановый бюджет ${n*.05:.2f} по конфигурации, не лимит счёта.')
    if args.check or not args.mode:return
    if not sys.stdin.isatty():sys.exit('Interactive terminal required')
    if input('Платный запуск DeepSeek Flash на синтетических данных. Для подтверждения введите YES: ').strip()!='YES':return
    warnings.simplefilter('error',getpass.GetPassWarning)
    key=getpass.getpass('DeepSeek key (скрытый ввод): ').strip()
    if not key:sys.exit('Empty key')
    verify()
    with tempfile.TemporaryDirectory() as td:
        env['DEEPSEEK_API_KEY']=key
        try:status=subprocess.run(cmd+[args.mode,td],env=env).returncode
        except KeyboardInterrupt:status=130
        env.clear()
        if not (Path(td)/'run.json').exists():sys.exit('No completed attempts saved')
        art={}
        for name in ['config.json','run.json','run.review-packet.json','run.review-template.json']:
            p=Path(td)/name
            if p.exists():
                raw=p.read_bytes()
                if key.encode() in raw:sys.exit('Secret detected, no export')
                art[name]=raw
        n=32 if args.mode=='critic' else 224
        if len(art)!=4 or len(json.loads(art['run.json'])['runs'])!=n:status=status or 1
        stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%SZ')
        out=Path('deepseek_'+args.mode+'_'+stamp+('_partial' if status else '')+'.zip')
        with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED) as z:
            for k,v in art.items():z.writestr(k,v)
        print('Архив:',out)
        if status:print('Неполная серия. Не повторяйте оплаченные запросы автоматически.')
        sys.exit(status)
if __name__=='__main__':main()
