"""Network-free test of the launcher. Inject only a generated sentinel."""
import sys, tempfile, secrets, zipfile, shutil
from unittest.mock import patch
from pathlib import Path
import deepseek
def check(leak):
 sentinel=secrets.token_hex(24)
 def fake(cmd,env):
  assert env['DEEPSEEK_API_KEY']==sentinel and sentinel not in str(cmd) and 'LLM_BASE_URL' not in env
  p=Path(cmd[cmd.index('--out')+1]);p.write_text(sentinel if leak else '{}')
  (p.parent/'private.key').write_text(sentinel)
  return type('Status',(),dict(returncode=0))()
 with tempfile.TemporaryDirectory() as d:
  root=Path(d)
  with patch.object(sys,'argv',['deepseek.py']),patch.object(sys.stdin,'isatty',return_value=True),patch('builtins.input',return_value='YES'),patch('getpass.getpass',return_value=sentinel),patch('subprocess.run',side_effect=fake),patch.object(deepseek.dt,'datetime') as dt:
   dt.now.return_value.strftime.return_value=secrets.token_hex(12)
   out=Path('deepseek_pilot_'+dt.now.return_value.strftime.return_value+'.zip')
   try:deepseek.main()
   except SystemExit as e:assert (leak and 'Secret detected' in str(e)) or (not leak and e.code==0),e
   assert out.exists()!=leak
   if out.exists():
    shutil.move(out,root/out.name)
    with zipfile.ZipFile(root/out.name) as z:
     assert sorted(z.namelist())==['config.json','run.json']
     assert all(sentinel.encode() not in z.read(n) for n in z.namelist())
check(False);check(True);print('PASS: export allowlist, isolated environment, leak rejection')
