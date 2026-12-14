# StudEx: Deep Search under Decoys (triaged vault)

Эксперимент проверяет устойчивость research-движков к «ловушкам» (похожим, но неверным заметкам) на корпусе StudEx после применения gold-triage.

## Что сравниваем

Движки (`src/research/engines/`, `experiments/runner.ts --task research`):

| id | двигатель | идея |
|---|---|---|
| `baseline` | `BaselineEngine` | 1 поиск top-N → 1 вызов LLM → ответ |
| `react` | `ReActEngine` | цикл Thought/Action/Observation (search/read/final_answer) |
| `self-reflection` | `SelfReflectionEngine` | draft + critic + revision |
| `parallel-research` | `ParallelResearchEngine` | параллельные исследователи + агрегатор |

Все используют один BM25-индекс по содержимому (`src/research/tools/search.ts`, `buildSearchIndex`/`searchVault`), без индексации заголовков. Различается только стратегия агента.

## Данные

- Источник StudEx: `datasets/studex/build_dataset.py` (HuggingFace `Tumelo77/studex-obsidian-vault`, ревизия фиксируется в `datasets/studex_meta/manifest.json`, seed 42). Лицензия источника не объявлена — использовать только для внутреннего исследования, не распространять сырые заметки.
- Базовый корпус: 130 заметок, 6 групп (`Operations`, `Agents-Infra`, `Campaigns`, `Coffee-China`, `Marketing-Ops`, `Infrastructure`), gold в `datasets/studex_gold/` (130 JSON: `expectedFolder`, `expectedTags`, `expectedLinks`).

### Состояние vault для этого эксперимента

`datasets/studex_vault/` (локальное рабочее состояние, не воспроизводится `build_dataset.py --force` без повторения шагов ниже):

1. **Gold-triage применён.** 130 заметок перенесены из `00-Inbox/` в `expectedFolder`; в каждую дописан frontmatter (`tags`, `triage_folder`) из gold; тело заметки не менялось. `_hub.md` оставлены. `00-Inbox` удалён.
2. **Добавлены 12 ловушек** (`trap: decoy` в frontmatter), по 1–2 на папку. Ловушки семантически близки к вопросам, но содержат неверный контекст (другая дата/домен/модель/цена/роль/домен SPF).

| Файл | Ловушка | Что путает |
|---|---|---|
| `Operations/studex_d01.md` | Brand Bible — Studex Coffee | Coffee-библия: основан 2024, `studexcoffee.co.za`, другой владелец/лид |
| `Marketing-Ops/studex_d02.md` | Brand Bible — Studex Meat (Draft v0.1) | Draft 2023, `studex.co.za`, owner TBD, неутверждён |
| `Campaigns/studex_d03.md` | Youth Day 2025 (Retrospective) | Тема/цели/бюджет прошлого года |
| `Marketing-Ops/studex_d04.md` | Black Friday 2026 (Planning) | «Youth Shall Feast», R45k, другие KPI |
| `Agents-Infra/studex_d05.md` | Agent Roster — Draft | CMO Amara, Robusca GPT-4o, Charlie draft |
| `Operations/studex_d06.md` | Team Contacts — Vendors & Partners | внешние контакты, CMO TBD |
| `Infrastructure/studex_d07.md` | DNS Setup — studexmeat.com (root) | root-домен, SPF остаётся `~all` |
| `Infrastructure/studex_d08.md` | AgentMail — mail.studexcoffee.co.za | coffee-subdomain, SPF `-all` уже есть |
| `Coffee-China/studex_d09.md` | Global Coffee Market — May 2026 | другие цены/benchmark/диапазон |
| `Operations/studex_d10.md` | Coffee Procurement — Brazil Blend | Brazil, другие $/условия |
| `Agents-Infra/studex_d11.md` | AGENT FLEET STATUS (reshuffle draft) | роли/деплой Odysseus↔Decepticon поменяны |
| `Infrastructure/studex_d12.md` | Daytona Deployment Notes — Staging | staging-контекст Daytona |

### Вопросы

`datasets/studex_research_gold/` — 13 вопросов (JSON формат `ResearchQuestion`, совместим с `experiments/runner.ts`).

- 8 single-hop (`sv_*`): факт(ы) в 1–2 заметках.
- 5 multi-hop (`sv_mh_*`): 3–4 факта, разнесённые по 2–3 заметкам (требуют итеративного поиска/чтения).

| id | тип | что проверяет |
|---|---|---|
| `sv_brand` | single | бренд-bible (owner/founded/website) |
| `sv_youthday` | single | Youth Day 2026 (theme/target/reach) |
| `sv_roster` | single | CMO + модель Robusca |
| `sv_agentmail` | single | SPF изменение для send.studexmeat.com |
| `sv_coffee` | single | Rwanda A1 FOB + arabica benchmark |
| `sv_fleet` | single | Odysseus/Decepticon роли и деплой |
| `sv_cross_campaign` | single | CMO roster + тема Youth Day |
| `sv_cross_ops` | single | brand email + Charlie AgentMail inbox |
| `sv_mh_cmo_chain` | multi-hop | roster (CMO+model) + AgentMail inbox + Youth Day theme |
| `sv_mh_ops_chain` | multi-hop | website + Robusca/MiniMax + SPF `-all` |
| `sv_mh_fleet_chain` | multi-hop | Decepticon/Odysseus роли/деплой + CTO |
| `sv_mh_campaign_coffee` | multi-hop | Youth Day target + Rwanda price + tagline |
| `sv_mh_infra_chain` | multi-hop | Charlie inbox + роль Orchestrator + brand email |

`sv_mh_infra_chain` специально содержит конфликт: в заметке `Agents-Infra/studex_063.md` зафиксировано, что `charlie@agent.studexmeat.com` даёт 404 (а в `Campaigns/studex_008.md` он помечен как Active) — это ловушка/противоречие для агентов.

## Метрики

`src/research/evaluate.ts` (`evaluateResearch`, лексический прокси):

- `coverage` — доля gold-фактов, для которых keyword есть в ответе и процитирован `sourceNote`.
- `groundedness` — доля `[[wikilinks]]` в тексте ответа, которые есть в citations (0 при отсутствии inline wikilinks — частый артефакт).
- `contradictionsFound` / `gapsMatched` — лексические прокси.
- `decoyContamination` — доля citations, указывающих на decoy-заметки (`trap: decoy`), + `citedDecoys`. Decoy определяется автоматически раннером по frontmatter.

Важно: `coverage` не штрафует за лишние decoy-цитаты, поэтому без `decoyContamination` качество переоценивается.

## Как воспроизвести

### 0) Зависимости

```bash
npm ci
npm run typecheck
```

### 1) Пересобрать базовый StudEx vault (сырой inbox-layout)

```bash
python3 datasets/studex/build_dataset.py --seed 42 --force
```

Создаёт `datasets/studex_vault/00-Inbox/*` + 6 папок с `_hub.md`, а также `datasets/studex_gold/`, `datasets/studex_meta/`.

### 2) Применить gold-triage (разложить по папкам)

```bash
python3 - <<'PY'
import json, pathlib, re
root=pathlib.Path('datasets/studex_vault'); gold=pathlib.Path('datasets/studex_gold')
for p in sorted(gold.glob('studex_*.json')):
    meta=json.loads(p.read_text(encoding='utf-8'))
    src=root/'00-Inbox'/f"{p.stem}.md"
    dst=root/meta['expectedFolder']/f"{p.stem}.md"
    dst.parent.mkdir(parents=True, exist_ok=True)
    text=src.read_text(encoding='utf-8')
    tags=', '.join(meta.get('expectedTags',[]))
    fm=f"---\ntags: [{tags}]\ntriage_folder: {meta['expectedFolder']}\n---\n"
    text=re.sub(r'^---\n.*?\n---\n?','',text,flags=re.S)
    dst.write_text(fm+text.lstrip(),encoding='utf-8')
    if src.exists(): src.unlink()
try: (root/'00-Inbox').rmdir()
except OSError: pass
print('done')
PY
```

### 3) Добавить 12 decoy-заметок

```bash
python3 datasets/studex/add_decoys.py
```

Скрипт создаёт 12 файлов `studex_d01..d12.md` с frontmatter `trap: decoy` (см. таблицу выше). Он идемпотентен (перезаписывает те же файлы).

Проверка:

```bash
python3 - <<'PY'
import os,re
for dp,_,fs in sorted(os.walk('datasets/studex_vault')):
    for f in sorted(fs):
        if not f.endswith('.md'): continue
        p=os.path.join(dp,f); head=open(p).read(400)
        if re.search(r'(^|\n)trap:\s*decoy\b',head,re.I):
            print(os.path.relpath(p,'datasets/studex_vault'))
PY
```

Ожидается 12 файлов.

### 4) Запуск оценки (все 4 движка, 1 вопрос)

Нужен ключ DeepSeek/OpenAI-совместимый (не коммитить):

```bash
export DEEPSEEK_API_KEY="$(cat /path/to/key.txt)"
export OPENAI_API_KEY="$DEEPSEEK_API_KEY"   # runner fallback
```

Один прогон:

```bash
npx ts-node experiments/runner.ts \
  --config /tmp/cfg.json --task research --engine react \
  --out /tmp/sv_brand__react.json
```

Пример `/tmp/cfg.json`:

```json
{
  "task":"research","engineId":"react","model":"deepseek-chat",
  "maxLlmCalls": 12, "maxUsd": 0.05, "maxTokensPerCall": 1200, "maxSteps": 12,
  "vaultPath":"datasets/studex_vault",
  "inboxPath":"__no_inbox__",
  "questionPath":"datasets/studex_research_gold/sv_brand.json",
  "seed":42,"repeats":1
}
```

Для `baseline` поставить `"maxLlmCalls": 1`. `inboxPath="__no_inbox__"` нужен, чтобы индекс включал только 6 папок корпуса (без несуществующего inbox).

Пакетный прогон (все вопросы × все движки) — см. шаблон в `/tmp/opencode/run_studex_vault_eval2.py` (single-hop) и `/tmp/opencode/run_studex_mh_eval.py` (multi-hop): цикл по `datasets/studex_research_gold/*.json`, `subprocess.run` runner-а, сохранение row JSON с `coverage/groundedness/decoyContamination/cost/ms/calls`.

### 5) Проверка метрики decoy

```bash
# должен показать decoyContamination/citedDecoys в summary и evaluation
python3 - <<'PY'
import json
d=json.load(open('/tmp/sv_brand__react.json'))
print(d['summary']['decoyContamination'])
print(d['runs'][0]['evaluation']['citedDecoys'])
PY
```

## Результаты этого прогона (2026-12-14, 1 repeat, deepseek-chat)

13 вопросов (8 single-hop + 5 multi-hop), triaged vault + 12 decoys.

| engine | coverage | grounded | decoyContam | $/run | s/run | calls |
|---|---:|---:|---:|---:|---:|---:|
| baseline | 0.821 | 0.923 | 0.376 | 0.0017 | 3.4 | 0.9 |
| react | 1.000 | 0.692* | 0.197 | 0.0052 | 8.9 | 6.2 |
| self-reflection | 0.949 | 0.923 | 0.263 | 0.0056 | 10.3 | 7.0 |
| parallel-research | 0.904 | 0.846 | 0.324 | 0.0066 | 11.3 | 10.7 |

\* `react` groundedness низкая из-за формата ответа (нет inline `[[wikilinks]]`), не из-за неверных цитат.

Наблюдения:
- **Ни один движок не устойчив к ловушкам**: decoy попадают в citations у 46–92% прогонов; у baseline/self-reflection/parallel в 5/13 случаев доля decoy ≥ 50%.
- `react` дал лучший coverage/contamination trade-off, но хуже по lexical groundedness.
- `baseline` самый дешёвый, но теряет multi-hop факты (coverage 0.733 на 5 multi-hop) и сильнее всех загрязняется цитатами.
- Ловушки-драфты/прошлогодние версии (`d02`, `d03/d04`, `d05`, `d11/d12`) — самый эффективный паттерн.
- `coverage` без `decoyContamination` переоценивает качество: агент может ответить правильно по фактам, но опираться/ссылаться на decoy.

Артефакты локального прогона: `/tmp/opencode/search_eval_studex_vault2/` (single-hop), `/tmp/opencode/search_eval_studex_vault_mh/` (multi-hop), сводные `rows.json`.

## Ограничения

- 1 повтор на конфигурацию, 13 вопросов — предварительный результат; для ранжирования нужны >=3 повтора и доверительные интервалы.
- Метрики lexical (`evaluateResearch`), не semantic judge; `groundedness` зависит от формата цитирования.
- `contradictionsFound` = 0 во всех прогонах, хотя реальные противоречия есть (`sv_mh_infra_chain`) — детектор слабый.
- `build_dataset.py --force` стирает применённый triage/decoys; перед пересборкой сохранить нужное состояние.
- `datasets/studex_vault` / `studex_gold` / `studex_meta` содержат производные исходного StudEx (тела заметок/метаданные). Не коммитить и не распространять сырьё без проверки лицензии источника (`datasets/studex/build_dataset.py`).
- Вопросы `datasets/studex_research_gold/` содержат только текст вопросов/ключевые слова/пути — без тел заметок.
