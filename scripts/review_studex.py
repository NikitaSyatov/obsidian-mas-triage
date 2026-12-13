"""Generate a private, local comparison of disputed final answers and revisions."""
import sys,zipfile,hashlib,json,html
from pathlib import Path
base=Path(__file__).resolve().parents[1]
def j(f):return json.loads(f.read_bytes())
def printtext(s):return html.escape(s or '—')
if len(sys.argv)!=2:sys.exit('python3 scripts/review_studex.py /path/to/StudEx_results.zip')
r=base/'results/deepseek/studex';q={x['id']:x for x in j(base/'datasets/studex_ds/questions.json')}
with zipfile.ZipFile(sys.argv[1]) as z:blob=z.read('answers.json')
if hashlib.sha256(blob).hexdigest()!=j(r/'files.json')['answers.json']:sys.exit('Нужен оригинальный архив StudEx_results.zip этой серии')
aa={a['k']:a for a in json.loads(blob)}
kk=j(r/'judgement.json')['lenient_also_credit']
parts=['''<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><title>Вторая оценка StudEx</title><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>body{font:17px/1.53 system-ui;max-width:970px;padding:20px;margin:auto;color:#123246}section{border-top:3px solid #08786d;margin:26px 0}article{white-space:pre-wrap;background:#f0f5f7;padding:15px}details{margin:10px 0}</style><h1>StudEx • материалы для второй оценки</h1><p>Только для локального просмотра. В ответах могут быть частные сведения. Сначала сравните ответ с эталонными полями, затем раскройте историю и предыдущую оценку.</p>''']
cases=j(r/'cases.json')
for k in kk+[k for k in aa if k not in kk and any(u[1] for u in cases[k]['it'])]:
 a=aa[k];task=q[a['id']];final=a['final'];gold=', '.join(f['keyword'] for f in task['gold']['expectedFacts'])
 parts.append('<section><h2>'+printtext(k)+'</h2><p>'+printtext(task['text'])+'</p><p>Эталон — '+printtext(gold)+' · '+printtext(', '.join(task['required']))+'</p><article>'+printtext(final['text'])+'</article><p>Ссылки — '+printtext(', '.join(final['citations']))+'</p>')
 if a['draft']:parts.append('<details><summary>Черновик и замечания</summary><article>'+printtext(a['draft']['text'])+'</article>'+''.join('<p>'+printtext(' / '.join(it['issues']))+'</p>' for it in a['checks'])+'</details>')
 parts.append('<details><summary>Предыдущая оценка</summary><p>'+printtext(cases[k]['w'])+'</p></details></section>')
out=base/'private/StudEx_review.html';out.parent.mkdir(exist_ok=True)
with out.open('x',encoding='utf-8') as fp:fp.write(''.join(parts)+'</html>')
print('Откройте private/StudEx_review.html. Файл содержит ответы, сохраните его локально.')
