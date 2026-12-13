#!/usr/bin/env bash
# Independent checks. Does not overwrite the team's dataset or ablation files.
set -u -o pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit 1
root="$PWD"
run_dir="${VERIFY_OUT:-$root/verification_runs/$(date -u +%Y%m%dT%H%M%SZ)}"
mkdir -p "$run_dir" || exit 1
run_dir="$(cd "$run_dir" && pwd)"
status=0
run() {
  local name="$1"; shift
  printf '\n=== %s ===\n' "$name"
  "$@" 2>&1 | tee "$run_dir/$name.log"
  local rc=${PIPESTATUS[0]}
  printf 'EXIT=%s\n' "$rc" | tee -a "$run_dir/$name.log"
  printf '%s\t%s\n' "$name" "$rc" >> "$run_dir/status.tsv"
  if ((rc != 0)); then status=1; fi
  return "$rc"
}
: > "$run_dir/status.tsv"
run environment bash -c 'node --version; npm --version; python3 --version; git --version' || true
run npm_ci npm ci --no-audit --no-fund || true
run typecheck npm run typecheck || true
run vitest npm test || true
run build npm run build || true
run split_test python3 datasets/studex/test_split.py || true
source_args=()
if [[ -n "${STUDEX_SOURCE:-}" ]]; then source_args=(--source "$STUDEX_SOURCE" --no-clone); fi
if [[ -n "${STUDEX_SHA:-}" ]]; then source_args+=(--source-sha "$STUDEX_SHA"); fi
if run studex python3 datasets/studex/build_dataset.py "${source_args[@]}" --seed 42 --notes 130 --inbox-count 25 --out "$run_dir/studex_vault" --gold "$run_dir/studex_gold" --meta "$run_dir/studex_meta"; then
  run review_queue python3 datasets/studex/prepare_review.py --vault "$run_dir/studex_vault" --gold "$run_dir/studex_gold" --meta "$run_dir/studex_meta/manifest.json" --out "$run_dir/studex_meta/review_queue.json" || true
else
  printf 'review_queue\tSKIPPED\n' >> "$run_dir/status.tsv"
fi
if [[ -x node_modules/.bin/ts-node ]]; then
  run offline npm run test:research-offline || true
  run security_mock node_modules/.bin/ts-node experiments/security_prompt_injection.ts --mock --out "$run_dir/security_mock.json" || true
  if [[ -n "${DEEPSEEK_API_KEY:-}" ]]; then
    run security_real node_modules/.bin/ts-node experiments/security_prompt_injection.ts --model deepseek-chat --repeats "${SECURITY_REPEATS:-3}" --out "$run_dir/security_real.json" || true
  else
    printf 'security_real\tSKIPPED_NO_API_KEY\n' >> "$run_dir/status.tsv"; status=1
  fi
else
  printf 'offline\tSKIPPED_NO_TS_NODE\nsecurity_mock\tSKIPPED_NO_TS_NODE\nsecurity_real\tSKIPPED_NO_TS_NODE\n' >> "$run_dir/status.tsv"; status=1
fi
printf '\nLogs: %s\n' "$run_dir"
cat "$run_dir/status.tsv"
exit "$status"
