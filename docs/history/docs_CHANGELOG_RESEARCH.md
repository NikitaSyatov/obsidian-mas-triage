# Изменения относительно studex_dataset

Новые ловушки, исходные заметки Research Vault и существующие конфигурации абляций не изменялись. Не добавлялись результаты реальных LLM.

## Новые компоненты
- `src/research/session.ts`: общий бюджет, доказательства, трасса и проверка цитат.
- `src/research/agents/CriticAgent.ts`, `engines/SelfReflectionEngine.ts`: отдельный критик, структурированная обратная связь, повторный поиск, правка, проверка и сохранение черновика.
- `engines/ParallelResearchEngine.ts`: planner, два параллельных исследователя и синтезатор.
- `src/research/review.ts`: независимая семантическая разметка и структурные метрики.
- `experiments/research_benchmark.ts`: четыре движка на одинаковых задачах, повторы, blinded review packet, итоговая таблица, до/после reflection.
- `datasets/research/benchmark`: 8 вопросов по уже существующим заметкам; не новые заметки/ловушки.
- `datasets/studex/prepare_review.py`: кандидаты для разметки после получения исходного корпуса.
- `src/ui/ResearchModal.ts`: интерфейс Ask Vault.
- Новые промпты, конфиги, офлайн-тесты и трассы.

## Изменённый код команды
- `BaselineEngine.ts`, `ReActEngine.ts`: рефакторинг на ResearchSession, убрана автоподстановка цитат, ограничен контекст, учтён финальный синтез, добавлена трасса чтения. Старые форматы ответа сохранены, добавлены evidence/status. ReAct теперь резервирует последний вызов для синтеза, даже при меньшем maxLlmCalls.
- `research/types.ts`, `engines/index.ts`: новые типы и регистрация движков.
- `research/tools/answer.ts`, `read.ts`: неоднозначный basename не разрешается автоматически; путь должен быть индексирован.
- `research/evaluate.ts`: legacy proxy явно не является семантической метрикой; нет автоматической единицы без ссылок; конфликт требует текстового маркера. Для итоговой оценки используйте review.ts.
- `research/cost.ts`, `metrics/MetricsCollector.ts`, `metrics/aggregate.ts`: неизвестная цена Research не равна нулю, независимая запись метрик параллельных вызовов, затраты и время всех попыток в агрегации.
- `engines/MultiAgentEngine.ts`: общий выходной бюджет делится между активными агентами, оценка стоимости по ценам вместо произвольного коэффициента, учёт успешных вызовов даже при сбое другой ветки. Алгоритм messaging/shared memory не менялся.
- `engines/SingleAgentEngine.ts`, `agents/parseJson.ts`, `esbuild.config.mjs`: промпты включаются в bundle; CLI по-прежнему читает файлы.
- `llm/LlmClient.ts`: timeout 60 секунд и явная ошибка при отсутствии usage.
- `experiments/runner.ts`: --question действительно загружает файл, --vault учитывается, расходы triage не нулевые по умолчанию, незавершённая разметка StudEx не оценивается, правильный endpoint по ключу, новые поля research. Старый runner оставлен для совместимости; итоговые эксперименты — новый benchmark.
- `datasets/studex/build_dataset.py`: стратифицированный split, уникальные читаемые имена, исходный frontmatter и текст, переписывание однозначных wikilinks, предварительный gold и SHA check. Имена изменились: не просто studex_001, а studex_001 - title. Сверить интеграцию коллег по manifest.
- `vault/FsVaultAdapter.ts`, `ObsidianVaultAdapter.ts`: research исключает hub/hidden, FS чтение ограничено vault, порядок Inbox детерминирован.
- `main.ts`: команда Ask Vault и endpoint; старый triage интерфейс сохранён.
- Существующие тесты обновлены под новые контракты (цитаты, трассы, агрегирование и список движков). Исторические результаты не перезаписывались.

## Что ещё нельзя считать завершённым
- Реальный StudEx: отсутствует в исходном ZIP, сеть недоступна. Генератор и тест split готовы; ручная проверка gold и реальные вопросы ещё нужны.
- Реальные LLM: ключ не предоставлен. Только scripted smoke; никаких выводов о превосходстве MAS.
- Полный npm check и build: npm ci --offline завершился ENOTCACHED (yocto-queue). Проверены core/CLI TypeScript через глобальный tsc, native offline test, Python split, scoring CLI на фикстуре. GUI не проверен.
- Полноценная безопасность модели и итоговая демонстрация: нужны реальные запуски. Старый triage не превращён в полноценную систему управления жизненным циклом заметок; merge/split/obsolete остаются за рамками выбранного Deep Research эксперимента.
- Абляции: оставлены другому участнику. Не использовать старые useMessaging/useSharedMemory как работающие абляции.
