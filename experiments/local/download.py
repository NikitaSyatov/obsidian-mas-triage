from pathlib import Path
from urllib.request import urlopen
import hashlib,shutil
f=Path(__file__).with_name('q.gguf')
if f.exists():raise SystemExit('q.gguf exists. Move it before replacing it.')
url='https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf'
with urlopen(url,timeout=240) as r,f.with_suffix('.part').open('wb') as o:shutil.copyfileobj(r,o)
assert hashlib.sha256(f.with_suffix('.part').read_bytes()).hexdigest()=='74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db'
f.with_suffix('.part').rename(f)
