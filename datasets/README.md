# Datasets

## Sources
- **Synthetic vault** for controlled baseline experiments — generator `datasets/generate_synthetic_vault.py`
- **Research vault** for the Deep Research task — generator `datasets/research/generate.py`
- **StudEx corpus** for scale/topic triage (real Obsidian vault, ~130 notes, 6 groups) —
  generator `datasets/studex/build_dataset.py`

## Versioning
Fix seed/config to ensure reproducibility. Record dataset version in experiment results:
`source_sha`, `seed`, `method` are stored in `datasets/studex_meta/manifest.json`.

## Synthetic generation
```bash
python datasets/generate_synthetic_vault.py --out ./datasets/samples --notes 20 --seed 12345
```

## StudEx triage corpus (100–150 notes, 5–7 groups)

Purpose: a larger, realistic corpus on **one common theme** (StudEx small-business
operations) that can be split into 5–7 groups and triaged by `TriageEngine`.

Source: HuggingFace [`Tumelo77/studex-obsidian-vault`](https://huggingface.co/datasets/Tumelo77/studex-obsidian-vault)
— a real Obsidian vault (194 `.md`, mostly daily standups plus plans/divisions/agents).
The script clones it, pins the git SHA, cleans template noise, dedupes near-duplicate
standups, samples the target count, and discovers groups offline.

Pipeline (stdlib only, no API calls):
1. clean frontmatter / template headers / status tables / auto-generated footers;
2. dedupe by Jaccard over word 3-grams;
3. sample all substantive non-daily notes + daily notes stratified by month;
4. TF-IDF (uni+bigrams, `max_df=0.6` to drop universal terms) + k-means++;
5. choose k by silhouette over multiple seeds (default `k=6`);
6. name clusters from discriminative terms (Coffee-China, Agents-Infra, …);
7. fallback to balanced product/function keyword groups if clustering is weak.

```bash
# reproducible build (clones source on first run, then regenerates vault/gold/meta)
python3 datasets/studex/build_dataset.py --seed 42 --notes 130 --k 6 --force

# explore alternative k / force fallback
python3 datasets/studex/build_dataset.py --sweep --force
python3 datasets/studex/build_dataset.py --fallback --force
```

Generated (gitignored, reproducible) layout:
```
datasets/_external/studex-obsidian-vault/   # pinned source clone
datasets/studex_vault/
  00-Inbox/studex_001.md …                  # notes the engine triages
  Coffee-China/ Agents-Infra/ …             # 5–7 target folders + _hub.md
datasets/studex_gold/studex_001.json …      # pseudo-gold {expectedFolder, expectedTags, expectedLinks}
datasets/studex_meta/manifest.json          # source SHA, seed, groups, per-note mapping
datasets/studex_meta/groups.json
```

Run triage:
```bash
npx ts-node experiments/runner.ts --config experiments/configs/studex_stub.json
npx ts-node experiments/runner.ts --config experiments/configs/studex_single_agent.json
npx ts-node experiments/runner.ts --config experiments/configs/studex_mas_parallel.json
```

Caveats:
- Gold folders are **cluster/keyword-derived pseudo-labels**, not human ground truth.
  Metrics measure agreement with the discovered grouping, not absolute correctness.
- The vault's daily notes are templated and mention many initiatives at once, so some
  clusters are initiative- or phase-driven. This is a documented property of the source.
- The source declares no license: use for internal research only, attribute the source.
