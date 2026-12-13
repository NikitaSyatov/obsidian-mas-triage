#!/usr/bin/env bash
set -euo pipefail
export PYTHONUTF8=1
unset STUDY_SEED
test "$#" -eq 1 || { echo 'Specify the folder containing studex_vault and studex_meta'; exit 2; }
src="$(cd "$1" && pwd)"
dir=experiments/local/study
mkdir -p private/bench
python3 "$dir/prepare.py" "$src"
if [ ! -d private/bench/overlay ]; then
 python3 datasets/studex/overlay.py "$src" --out private/bench/overlay
fi
node "$dir/rank.mjs"
node "$dir/triage.mjs" "$src"
node "$dir/run.mjs" atlas atlas_hard studex stress
node "$dir/budget.mjs" atlas atlas_hard studex stress
node "$dir/free.mjs"
node "$dir/free.mjs" --oracle
node "$dir/order.mjs"
for seed in 41 42 43; do
  STUDY_SEED=$seed node "$dir/free.mjs"
done
python3 "$dir/score.py" "$src"
python3 "$dir/controls.py"
python3 "$dir/score.py" "$src" --review
python3 "$dir/extra.py"
python3 "$dir/controls.py" --samples
