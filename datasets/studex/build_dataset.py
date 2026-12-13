#!/usr/bin/env python3
"""Build the StudEx triage corpus for obsidian-mas-triage.

Source: HuggingFace dataset `Tumelo77/studex-obsidian-vault` — a real Obsidian
vault about a small business (StudEx: biltong/meat, coffee, caviar, AI agents,
content/marketing, infrastructure). One common theme, many notes.

Pipeline (all offline, stdlib only):

  1. acquire      clone / point to the source vault and pin its git SHA
  2. preprocess   strip frontmatter / template headers / status tables / footers
  3. dedupe       drop near-duplicate standups (Jaccard over word 3-grams)
  4. sample       all substantive non-daily notes + daily notes stratified by month
  5. cluster      TF-IDF (uni+bigrams) + k-means++ over k=5..7, pick by silhouette
  6. name         name clusters from discriminative terms (offline), map to a
                  canonical product/function taxonomy
  7. fallback     if clustering is weak or template-driven, assign balanced
                  canonical groups by keyword score
  8. assemble     write a triage vault (00-Inbox + 5-7 folders + hub notes),
                  gold JSON, groups.json and manifest.json

The produced vault is consumed by `experiments/runner.ts`:

    python3 datasets/studex/build_dataset.py --seed 42
    npx ts-node experiments/runner.ts --config experiments/configs/studex_stub.json

License note: the source vault does not declare a license. Use it for internal
research only, attribute the source, and do not redistribute the raw notes.
"""

from __future__ import annotations

import argparse
import json
import math
import random
import re
import shutil
import subprocess
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Sequence, Tuple

SOURCE_URL = "https://huggingface.co/datasets/Tumelo77/studex-obsidian-vault"
DEFAULT_SOURCE = "datasets/_external/studex-obsidian-vault"
DEFAULT_OUT = "datasets/studex_vault"
DEFAULT_GOLD = "datasets/studex_gold"
DEFAULT_META = "datasets/studex_meta"

# Canonical product/function taxonomy. Used both for naming discovered clusters
# and as the rule-based fallback. Each entry: (folder, keywords, tag).
CANONICAL_GROUPS: List[Tuple[str, List[str], str]] = [
    (
        "Operations",
        [
            "shopify",
            "order",
            "orders",
            "fulfillment",
            "stock",
            "inventory",
            "delivery",
            "deliveries",
            "logistics",
            "shipping",
            "payment",
            "checkout",
        ],
        "operations",
    ),
    (
        "Marketing",
        [
            "content",
            "facebook",
            "meta",
            "instagram",
            "tiktok",
            "youtube",
            "social",
            "post",
            "posts",
            "campaign",
            "campaigns",
            "blotato",
            "brand",
            "audience",
            "marketing",
            "advert",
            "ads",
        ],
        "marketing",
    ),
    (
        "Infrastructure",
        [
            "api",
            "token",
            "github",
            "agentmail",
            "dns",
            "cloudflare",
            "server",
            "deploy",
            "deployment",
            "orgo",
            "rocketchat",
            "vm",
            "credentials",
            "webhook",
            "cron",
            "endpoint",
            "infrastructure",
        ],
        "infrastructure",
    ),
    (
        "Agents",
        [
            "agent",
            "agents",
            "naledi",
            "charlie",
            "robusca",
            "jarvis",
            "orchestrator",
            "automation",
            "bot",
            "fleet",
            "assistant",
            "prompt",
        ],
        "agents",
    ),
    (
        "Finance",
        [
            "revenue",
            "sales",
            "price",
            "pricing",
            "customer",
            "customers",
            "finance",
            "profit",
            "cost",
            "invoice",
            "budget",
            "margin",
            "payment",
        ],
        "finance",
    ),
    (
        "Products",
        [
            "meat",
            "biltong",
            "wagyu",
            "coffee",
            "rwanda",
            "caviar",
            "product",
            "products",
            "menu",
            "wildlife",
            "china",
            "luckin",
        ],
        "products",
    ),
    (
        "Research",
        [
            "research",
            "plan",
            "planning",
            "strategy",
            "architecture",
            "roadmap",
            "idea",
            "ideas",
            "design",
            "experiment",
            "overview",
        ],
        "research",
    ),
]

STOPWORDS = set(
    """
a about above after again against all am an and any are aren't as at be because been
before being below between both but by can can't cannot could couldn't did didn't do
does doesn't doing don't down during each few for from further had hadn't has hasn't
have haven't having he he'd he'll he's her here here's hers herself him himself his how
how's i i'd i'll i'm i've if in into is isn't it it's its itself let's me more most
mustn't my myself no nor not of off on once only or other ought our ours ourselves out
over own same shan't she she'd she'll she's should shouldn't so some such than that
that's the their theirs them themselves then there there's these they they'd they'll
they're they've this those through to too under until up very was wasn't we we'd we'll
we're we've were weren't what what's when when's where where's which while who who's
whom why why's with won't would wouldn't you you'd you'll you're you've your yours
yourself yourselves
also been being did does doing done get gets got just like made make makes many much
new now one two three first second next last today tomorrow yesterday day days week
weeks month months time times status update updates note notes summary report daily
log eod standup check checkin morning evening night end start started start today's
tomorrow's priority priorities action actions item items need needs needed pending
blocked unblocked done todo issue issues problem problems good great keep kept still
yet however though although within without around across via per etc
jan feb mar apr may jun jul aug sep sept oct nov dec
january february march april june july august september october november december
monday tuesday wednesday thursday friday saturday sunday
yyyy mm dd
"""
    .split()
)

# Section headers / footer patterns that are pure template noise.
HEADER_DROP_RE = re.compile(
    r"^(#+\s*)?(\d+\.\s*)?("
    r"orders?\s+fulfilled|content\s+posted|ad\s+performance|"
    r"tomorrow'?s?\s+priorities?|system\s+status|systems?\s+status|"
    r"evening\s+standup|morning\s+standup|daily\s+standup|daily\s+log|"
    r"eod\s+daily\s+log|eod\s+log|end\s+of\s+day|standup|"
    r"key\s+work|today'?s?\s+key\s+work"
    r")\b.*$",
    re.I,
)

FOOTER_RE = re.compile(
    r"(auto[-\s]?generated|generated\s+by|next\s+standup|standup\s+auto|"
    r"this\s+report\s+was|powered\s+by\s+robu)",
    re.I,
)

DATE_RE = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")
TIME_RE = re.compile(r"\b\d{1,2}:\d{2}(?::\d{2})?\b")
URL_RE = re.compile(r"https?://\S+", re.I)
WIKILINK_RE = re.compile(r"\[\[([^\]]+)\]\]")
MD_TOKEN_RE = re.compile(r"[*_`>#|]+")
WORD_RE = re.compile(r"[a-zA-Z][a-zA-Z0-9\-]+")

TEMPLATE_TERMS = {
    "standup",
    "eod",
    "morning",
    "evening",
    "daily",
    "log",
    "day",
    "week",
    "checkin",
    "nudge",
    "cron",
    "sast",
}

# Human-readable names for discovered clusters, matched by discriminative terms.
# These are initiative themes that actually show up in the StudEx vault; the
# cluster -> name mapping is data-driven (by top TF-IDF term overlap), so the
# set of produced groups still depends on what clustering finds.
CLUSTER_NAME_RULES: List[Tuple[str, set]] = [
    ("Coffee-China", {"china", "ciie", "rwanda", "coffee", "luckin", "alibaba", "canton", "outreach", "market", "markets"}),
    ("Meat-Caviar", {"caviar", "biltong", "wagyu", "meat", "luxury", "gift", "import", "menu", "box"}),
    ("Campaigns", {"youth", "roas", "ads", "spend", "campaign", "day", "content"}),
    ("Agents-Infra", {"rocketchat", "macbook", "tailscale", "charlie", "daytona", "assistant", "jarvis", "voice", "voicebox", "agent"}),
    ("Marketing-Ops", {"feedhive", "blotato", "renewal", "inbox", "cloud", "instagram", "facebook", "meta", "post"}),
    ("Operations", {"studexmeat", "delivery", "ceo", "operations", "order", "orders", "fulfillment", "stock", "inventory", "shipping"}),
    ("Infrastructure", {"studexmeat", "pat", "pipeline", "dns", "github", "agentmail", "vault", "deploy", "server", "token", "api", "re-auth"}),
    ("Finance", {"revenue", "sales", "price", "customer", "payment", "finance", "profit", "budget"}),
    ("Research", {"research", "plan", "strategy", "architecture", "roadmap", "godot", "overview"}),
]


# --------------------------------------------------------------------------- #
# Acquisition
# --------------------------------------------------------------------------- #
def resolve_source(source: str, clone: bool) -> Path:
    path = Path(source)
    if (path / ".git").exists() or any(path.glob("**/*.md")):
        return path
    if not clone:
        raise SystemExit(
            f"source not found: {source}. Pass --source <path> or allow cloning."
        )
    print(f"[acquire] cloning {SOURCE_URL} -> {source}")
    path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["git", "clone", "--depth", "1", SOURCE_URL, str(path)],
        check=True,
    )
    return path


def source_sha(source: Path) -> str:
    try:
        out = subprocess.run(
            ["git", "-C", str(source), "rev-parse", "HEAD"],
            capture_output=True,
            text=True,
            check=True,
        )
        return out.stdout.strip()
    except Exception:
        return "unknown"


# --------------------------------------------------------------------------- #
# Preprocessing
# --------------------------------------------------------------------------- #
def strip_frontmatter(text: str) -> str:
    if text.startswith("---"):
        end = text.find("\n---", 3)
        if end >= 0:
            return text[end + 4 :]
    return text


def first_h1(text: str) -> str | None:
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].strip()
    return None


def clean_for_cluster(text: str) -> str:
    """Aggressive cleaning for TF-IDF: drop template scaffolding and dates."""
    text = strip_frontmatter(text)
    kept: List[str] = []
    for raw in text.splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("|"):  # tables -> uniform status noise
            continue
        if re.match(r"^[-*_]{3,}$", line):  # horizontal rules
            continue
        if HEADER_DROP_RE.match(line):
            continue
        if FOOTER_RE.search(line):
            continue
        if line.startswith("#"):  # any remaining heading
            continue
        if re.match(r"^\*?(time|day|date)\s*:", line, re.I):
            continue
        kept.append(line)

    joined = " ".join(kept)
    joined = URL_RE.sub(" ", joined)
    joined = WIKILINK_RE.sub(lambda m: " " + m.group(1) + " ", joined)
    joined = DATE_RE.sub(" ", joined)
    joined = TIME_RE.sub(" ", joined)
    joined = re.sub(r"\b\d+\b", " ", joined)
    joined = MD_TOKEN_RE.sub(" ", joined)
    joined = re.sub(r"[^A-Za-z\s\-]", " ", joined)
    joined = re.sub(r"\s+", " ", joined)
    return joined.strip()


def clean_for_note(text: str) -> str:
    """Light cleaning for the note that the triage engine will actually see."""
    text = strip_frontmatter(text)
    kept: List[str] = []
    for raw in text.splitlines():
        line = raw.rstrip()
        s = line.strip()
        if FOOTER_RE.search(s):
            continue
        if re.match(r"^\*?next\s+standup", s, re.I):
            continue
        if re.match(r"^time\s*:", s, re.I):
            continue
        kept.append(line)
    out = "\n".join(kept).strip()
    out = re.sub(r"\n{3,}", "\n\n", out)
    return out


def tokenize(text: str) -> List[str]:
    words = []
    for w in WORD_RE.findall(text.lower()):
        w = w.strip("-")
        if len(w) < 3 or w in STOPWORDS or w.isdigit() or "yyyy" in w:
            continue
        words.append(w)
    bigrams = [f"{a}_{b}" for a, b in zip(words, words[1:])]
    return words + bigrams


def unigrams(tokens: Sequence[str]) -> List[str]:
    return [t for t in tokens if "_" not in t]


def shingles(tokens: Sequence[str], n: int = 3) -> set:
    if len(tokens) < n:
        return set(tokens)
    return {tuple(tokens[i : i + n]) for i in range(len(tokens) - n + 1)}


def jaccard(a: set, b: set) -> float:
    if not a or not b:
        return 0.0
    inter = len(a & b)
    if inter == 0:
        return 0.0
    return inter / (len(a) + len(b) - inter)


# --------------------------------------------------------------------------- #
# TF-IDF / k-means (sparse, stdlib)
# --------------------------------------------------------------------------- #
def normalize(vec: Dict[str, float]) -> Dict[str, float]:
    norm = math.sqrt(sum(v * v for v in vec.values()))
    if norm == 0:
        return {}
    return {k: v / norm for k, v in vec.items()}


def dot(a: Dict[str, float], b: Dict[str, float]) -> float:
    if len(a) > len(b):
        a, b = b, a
    return sum(v * b.get(k, 0.0) for k, v in a.items())


def build_tfidf(
    token_lists: List[List[str]], max_df: float = 0.6
) -> Tuple[List[Dict[str, float]], Dict[str, float], Counter]:
    df: Counter = Counter()
    for toks in token_lists:
        for t in set(toks):
            df[t] += 1
    n = len(token_lists)
    # max_df drops universal terms present in almost every note (e.g. shopify,
    # token, api). Without it those terms dominate and k-means finds template
    # clusters instead of thematic ones.
    idf = {
        t: math.log((1 + n) / (1 + c)) + 1.0
        for t, c in df.items()
        if c >= 2 and c <= max_df * n
    }
    vectors: List[Dict[str, float]] = []
    for toks in token_lists:
        tf = Counter(t for t in toks if t in idf)
        vec = {t: (1.0 + math.log(c)) * idf[t] for t, c in tf.items()}
        vectors.append(normalize(vec))
    return vectors, idf, df


def init_pp(vectors: List[Dict[str, float]], k: int, rnd: random.Random) -> List[Dict[str, float]]:
    n = len(vectors)
    cents = [dict(vectors[rnd.randrange(n)])]
    while len(cents) < k:
        dists = []
        for v in vectors:
            sim = max(dot(v, c) for c in cents)
            dists.append(max(0.0, 1.0 - sim) ** 2)
        total = sum(dists)
        if total <= 0:
            cents.append(dict(vectors[rnd.randrange(n)]))
            continue
        target = rnd.random() * total
        acc = 0.0
        for v, d in zip(vectors, dists):
            acc += d
            if acc >= target:
                cents.append(dict(v))
                break
        else:
            cents.append(dict(vectors[rnd.randrange(n)]))
    return cents


def kmeans_once(
    vectors: List[Dict[str, float]], k: int, rnd: random.Random, max_iter: int = 60
) -> Tuple[float, List[int], List[Dict[str, float]]]:
    cents = init_pp(vectors, k, rnd)
    assign: List[int] | None = None
    for _ in range(max_iter):
        new_assign = []
        for v in vectors:
            sims = [dot(v, c) for c in cents]
            new_assign.append(max(range(k), key=lambda j: sims[j]))
        if new_assign == assign:
            break
        assign = new_assign
        sums = [defaultdict(float) for _ in range(k)]
        counts = [0] * k
        for v, a in zip(vectors, assign):
            counts[a] += 1
            for t, w in v.items():
                sums[a][t] += w
        cents = []
        for j in range(k):
            if counts[j] == 0:
                cents.append(dict(vectors[rnd.randrange(len(vectors))]))
            else:
                cents.append(normalize({t: w / counts[j] for t, w in sums[j].items()}))
    assert assign is not None
    inertia = sum(1.0 - dot(v, cents[a]) for v, a in zip(vectors, assign))
    return inertia, assign, cents


def kmeans(
    vectors: List[Dict[str, float]],
    k: int,
    seed: int,
    restarts: int = 4,
    min_size: int = 1,
) -> Tuple[float, List[int], List[Dict[str, float]]]:
    rnd = random.Random(seed)
    best_valid = None
    best_any = None
    for _ in range(restarts):
        cand = kmeans_once(vectors, k, rnd)
        sizes = Counter(cand[1])
        valid = all(sizes.get(j, 0) >= min_size for j in range(k))
        if best_any is None or cand[0] < best_any[0]:
            best_any = cand
        if valid and (best_valid is None or cand[0] < best_valid[0]):
            best_valid = cand
    assert best_any is not None
    return best_valid if best_valid is not None else best_any


def silhouette(vectors: List[Dict[str, float]], assign: List[int], k: int) -> float:
    n = len(vectors)
    sizes = Counter(assign)
    if any(sizes.get(j, 0) < 2 for j in range(k)):
        return -1.0
    dist = [[0.0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            d = 1.0 - dot(vectors[i], vectors[j])
            dist[i][j] = dist[j][i] = d
    scores = []
    for i in range(n):
        ci = assign[i]
        a = (
            sum(dist[i][j] for j in range(n) if assign[j] == ci and j != i)
            / (sizes[ci] - 1)
        )
        b = min(
            sum(dist[i][j] for j in range(n) if assign[j] == cj) / sizes[cj]
            for cj in range(k)
            if cj != ci and sizes.get(cj, 0) > 0
        )
        denom = max(a, b)
        scores.append((b - a) / denom if denom > 0 else 0.0)
    return sum(scores) / n


def cluster_top_terms(
    members: Sequence[int],
    vectors: Sequence[Dict[str, float]],
    df: Counter,
    n_docs: int,
    limit: int = 10,
) -> List[str]:
    sums: Dict[str, float] = defaultdict(float)
    for i in members:
        for t, w in vectors[i].items():
            sums[t] += w
    terms = [
        (t, w)
        for t, w in sums.items()
        if "_" not in t and df.get(t, 0) < n_docs * 0.8 and t not in TEMPLATE_TERMS
    ]
    terms.sort(key=lambda x: -x[1])
    return [t for t, _ in terms[:limit]]


# --------------------------------------------------------------------------- #
# Naming / fallback
# --------------------------------------------------------------------------- #
def canonicalize(
    clusters: List[List[int]], vectors: List[Dict[str, float]], df: Counter, n_docs: int
) -> List[Tuple[str, str, List[str]]]:
    """Return one (folder, tag, top_terms) per cluster.

    Names are chosen by matching discriminative top terms against
    CLUSTER_NAME_RULES, so the produced groups depend on what clustering
    actually found. Duplicate names get a numeric suffix.
    """
    clusters = [c for c in clusters if c]
    info = []
    for members in clusters:
        terms = cluster_top_terms(members, vectors, df, n_docs)
        term_set = set(terms)
        # Stable sort keeps CLUSTER_NAME_RULES order as the tie-breaker.
        scores = sorted(
            ((len(term_set & anchors), name) for name, anchors in CLUSTER_NAME_RULES),
            key=lambda x: -x[0],
        )
        info.append((members, terms, scores))

    # Strongest clusters get first pick of the distinct human-readable names.
    info.sort(key=lambda x: -(x[2][0][0] if x[2] else 0))
    used: set = set()
    named: List[Tuple[str, str, List[str]]] = []
    for members, terms, scores in info:
        chosen = None
        for score, name in scores:
            if score > 0 and name not in used:
                chosen = name
                break
        if chosen is None:
            base = "Cluster_" + (terms[0].title() if terms else "Other")
            cand = base
            suffix = 2
            while cand in used:
                cand = f"{base}_{suffix}"
                suffix += 1
            chosen = cand
        used.add(chosen)
        tag = re.sub(r"[^a-z0-9]+", "-", chosen.lower()).strip("-")
        named.append((chosen, tag, terms))
    return named


def keyword_scores(
    uni_tokens: Sequence[str], idf: Dict[str, float]
) -> Dict[str, float]:
    cnt = Counter(uni_tokens)
    scores: Dict[str, float] = {}
    fallback_idf = math.log(len(uni_tokens) + 1) + 1.0
    for name, kws, _tag in CANONICAL_GROUPS:
        s = 0.0
        for kw in kws:
            c = cnt.get(kw, 0)
            if c:
                s += (1.0 + math.log(c)) * idf.get(kw, fallback_idf)
        scores[name] = s
    return scores


def fallback_assign(
    token_lists: List[List[str]], idf: Dict[str, float], num_groups: int, min_group: int
) -> Tuple[List[str], Dict[str, List[int]]]:
    n = len(token_lists)
    num_groups = max(1, min(num_groups, n // max(1, min_group)))
    all_scores = [keyword_scores(unigrams(t), idf) for t in token_lists]

    def certainty(s: Dict[str, float]) -> float:
        vals = sorted(s.values(), reverse=True)
        return vals[0] - vals[1] if len(vals) > 1 else vals[0]

    order = sorted(range(n), key=lambda i: -certainty(all_scores[i]))
    capacity = math.ceil(n / num_groups) + 3
    loads: Counter = Counter()
    assignment: List[str] = [""] * n

    for i in order:
        ranked = sorted(CANONICAL_GROUPS, key=lambda g: all_scores[i][g[0]], reverse=True)
        placed = False
        for name, _kws, _tag in ranked:
            if loads[name] < capacity:
                assignment[i] = name
                loads[name] += 1
                placed = True
                break
        if not placed:
            name = min(ranked, key=lambda g: loads[g[0]])[0]
            assignment[i] = name
            loads[name] += 1

    # Merge undersized groups into each member's next-best non-small group.
    while True:
        small = [g for g, c in loads.items() if 0 < c < min_group]
        if not small or len([g for g, c in loads.items() if c > 0]) <= max(5, num_groups - 1):
            break
        victim = min(small, key=lambda g: loads[g])
        for i in range(n):
            if assignment[i] != victim:
                continue
            ranked = sorted(
                CANONICAL_GROUPS,
                key=lambda g: all_scores[i][g[0]],
                reverse=True,
            )
            for name, _kws, _tag in ranked:
                if name != victim and loads[name] > 0:
                    assignment[i] = name
                    loads[name] += 1
                    break
        loads[victim] = 0

    groups: Dict[str, List[int]] = defaultdict(list)
    for i, name in enumerate(assignment):
        groups[name].append(i)
    return assignment, dict(groups)


# --------------------------------------------------------------------------- #
# Sampling
# --------------------------------------------------------------------------- #
def is_daily(rel: str) -> bool:
    return rel.startswith("daily/") or rel.startswith("Daily/")


def is_excluded(rel: str) -> bool:
    p = Path(rel)
    parts = [x.lower() for x in p.parts]
    name = p.name.lower()
    if "template" in name or "templates" in parts:
        return True
    if name in {"index.md", "readme.md"}:
        return True
    return False


def note_month(rel: str, text: str) -> str:
    m = re.search(r"(\d{4})-(\d{2})-\d{2}", rel) or re.search(r"(\d{4})-(\d{2})-\d{2}", text)
    if m:
        return f"{m.group(1)}-{m.group(2)}"
    return "unknown"


def read_notes(source: Path) -> List[dict]:
    notes = []
    for path in sorted(source.glob("**/*.md")):
        rel = path.relative_to(source).as_posix()
        if rel.startswith(".git/"):
            continue
        if is_excluded(rel):
            continue
        try:
            raw = path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        notes.append(
            {
                "rel": rel,
                "raw": raw,
                "title": first_h1(raw) or path.stem,
                "cluster_text": clean_for_cluster(raw),
                "note_text": clean_for_note(raw),
                "daily": is_daily(rel),
            }
        )
    return notes


def dedupe(notes: List[dict], threshold: float = 0.9) -> List[dict]:
    kept: List[dict] = []
    kept_shingles: List[set] = []
    for note in notes:
        sh = shingles(tokenize(note["cluster_text"]))
        if any(jaccard(sh, prev) >= threshold for prev in kept_shingles):
            continue
        kept.append(note)
        kept_shingles.append(sh)
    return kept


def sample_notes(
    notes: List[dict], target: int, seed: int
) -> List[dict]:
    non_daily = [n for n in notes if not n["daily"]]
    daily = [n for n in notes if n["daily"]]

    selected: List[dict] = list(non_daily)
    remaining = max(0, target - len(selected))
    if remaining <= 0:
        return selected[:target]

    if len(daily) <= remaining:
        selected.extend(daily)
        return selected

    # Stratified by month, round-robin across months for temporal diversity.
    by_month: Dict[str, List[dict]] = defaultdict(list)
    for n in daily:
        by_month[note_month(n["rel"], n["raw"])].append(n)

    rnd = random.Random(seed)
    for month in by_month:
        rnd.shuffle(by_month[month])

    months = sorted(by_month)
    picks: List[dict] = []
    idx = {m: 0 for m in months}
    while len(picks) < remaining:
        progressed = False
        for m in months:
            if len(picks) >= remaining:
                break
            i = idx[m]
            if i < len(by_month[m]):
                picks.append(by_month[m][i])
                idx[m] = i + 1
                progressed = True
        if not progressed:
            break

    selected.extend(picks)
    return selected


# --------------------------------------------------------------------------- #
# Assembly
# --------------------------------------------------------------------------- #
def write_vault(
    selected: List[dict],
    groups: Dict[str, List[int]],
    tags_by_group: Dict[str, str],
    out: Path,
    gold: Path,
    meta: Path,
    payload_meta: dict,
    force: bool,
    inbox_count: int = 25,
    seed: int = 42,
) -> None:
    if out.exists():
        if not force:
            raise SystemExit(f"output exists: {out} (use --force to overwrite)")
        shutil.rmtree(out)
    if gold.exists():
        if force:
            shutil.rmtree(gold)
        else:
            raise SystemExit(f"gold exists: {gold} (use --force to overwrite)")
    if meta.exists() and force:
        shutil.rmtree(meta)

    (out / "00-Inbox").mkdir(parents=True, exist_ok=True)
    gold.mkdir(parents=True, exist_ok=True)
    meta.mkdir(parents=True, exist_ok=True)

    group_terms = payload_meta.get("group_terms", {})
    tag_by_folder: Dict[str, str] = {}
    for name in groups:
        tag = tags_by_group.get(name, name.lower())
        tag_by_folder[name] = tag
        folder = out / name
        folder.mkdir(parents=True, exist_ok=True)
        terms = group_terms.get(name, [])
        desc = f"Notes about {name.replace('-', ' ').lower()} in the StudEx small-business operations vault."
        keywords = ", ".join(terms[:8]) if terms else name.replace("-", ", ").lower()
        hub = (
            f"# {name} Hub\n\n"
            f"#{tag}\n\n"
            f"- Описание: {desc}\n"
            f"- Ключевые термины: {keywords}\n\n"
            f"Hub note for the StudEx corpus.\n"
        )
        (folder / "_hub.md").write_text(hub, encoding="utf-8")

    # Stratified holdout: deterministic round-robin, with at least one base note per group.
    rng = random.Random(seed)
    queues = {g: rng.sample(sorted(members), len(members))[:-1] for g, members in sorted(groups.items())}
    if not 0 <= inbox_count <= sum(map(len, queues.values())):
        raise ValueError("Invalid inbox count for the selected groups")
    inbox = set()
    while len(inbox) < inbox_count:
        for g in queues:
            if queues[g] and len(inbox) < inbox_count:
                inbox.add(queues[g].pop())
    membership = {i:g for g, members in groups.items() for i in members}
    # Unique filenames preserve human-readable titles; source path retained in manifest.
    names = {}
    for i, note in enumerate(selected):
        title = re.sub(r'[\\/:*?"<>|#\[\]]', '-', note['title']).strip(' .')[:100] or 'note'
        names[i] = f"studex_{i+1:03d} - {title}"
    # Resolve only unambiguous original links; unresolved links remain unchanged.
    lookup = {}
    for i, note in enumerate(selected):
        rel = note['rel'].removesuffix('.md')
        for key in {rel.casefold(), Path(rel).name.casefold(), note['title'].casefold()}:
            lookup.setdefault(key, set()).add(i)
    file_map = {}
    for i, note in enumerate(selected):
        group_name = membership[i]
        tag = tag_by_folder[group_name]
        folder = '00-Inbox' if i in inbox else group_name
        name = names[i]
        body = note['raw'].strip()  # preserve original metadata, dates and aliases
        links = set()
        def rewrite(m):
            target = m.group(1).strip().removesuffix('.md')
            candidates = lookup.get(target.casefold(), set())
            if len(candidates) != 1:
                return m.group(0)
            j = next(iter(candidates))
            if j != i and j not in inbox:
                links.add(names[j])
            return '[[' + names[j] + (m.group(2) or '') + ']]'
        body = re.sub(r'\[\[([^|#\]]+)([^\]]*)\]\]', rewrite, body)
        (out / folder / f"{name}.md").write_text(body + "\n", encoding="utf-8")
        if i in inbox:
            gold_rec = {"expectedFolder": group_name, "expectedTags": [tag], "expectedLinks": sorted(links),
                        "reviewStatus": "pending", "linkGoldComplete": False}
            (gold / f"{name}.json").write_text(json.dumps(gold_rec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        file_map[name] = {"source": note['rel'], "title": note['title'], "folder": group_name,
                          "tag": tag, "path": f"{folder}/{name}.md", "split": "inbox" if i in inbox else "base"}
    payload_meta = dict(payload_meta)
    payload_meta["inbox_count"] = len(inbox)
    payload_meta["base_count"] = len(selected)-len(inbox)
    payload_meta["gold_status"] = "provisional; manually review folder, tags and semantic links"
    payload_meta = dict(payload_meta)
    payload_meta["files"] = file_map
    (meta / "manifest.json").write_text(
        json.dumps(payload_meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


def print_summary(groups: Dict[str, List[int]], method: str, extra: dict) -> None:
    print(f"\n[done] method={method} notes={sum(len(v) for v in groups.values())} "
          f"groups={len(groups)}")
    for name, members in sorted(groups.items(), key=lambda x: -len(x[1])):
        print(f"  {len(members):4d}  {name}")
    for key, value in extra.items():
        if isinstance(value, float):
            print(f"  {key}: {value:.4f}")
        else:
            print(f"  {key}: {value}")


# --------------------------------------------------------------------------- #
# Main
# --------------------------------------------------------------------------- #
def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--source", default=DEFAULT_SOURCE, help="source vault path or git URL")
    ap.add_argument("--out", default=DEFAULT_OUT, help="output triage vault")
    ap.add_argument("--gold", default=DEFAULT_GOLD, help="output gold directory")
    ap.add_argument("--meta", default=DEFAULT_META, help="output metadata directory")
    ap.add_argument("--inbox-count", type=int, default=25)
    ap.add_argument("--source-sha", help="Require exact git commit of source; checkout before running")
    ap.add_argument("--notes", type=int, default=130, help="target number of notes")
    ap.add_argument("--k", type=int, default=6, help="max groups for clustering")
    ap.add_argument("--sweep", action="store_true", help="sweep k=5..7 and pick by silhouette")
    ap.add_argument("--min-group", type=int, default=10, help="minimum notes per group")
    ap.add_argument("--max-df", type=float, default=0.6,
                    help="drop terms present in more than this fraction of notes")
    ap.add_argument("--restarts", type=int, default=4, help="k-means restarts per attempt")
    ap.add_argument("--tries", type=int, default=8, help="seeds to try per k (best silhouette wins)")
    ap.add_argument("--min-silhouette", type=float, default=0.02, help="fallback below this silhouette")
    ap.add_argument("--fallback", action="store_true", help="force rule-based fallback groups")
    ap.add_argument("--seed", type=int, default=42)
    ap.add_argument("--force", action="store_true", help="overwrite existing outputs")
    ap.add_argument("--no-clone", action="store_true", help="never clone; require --source")
    args = ap.parse_args()

    random.seed(args.seed)
    source = resolve_source(args.source, clone=not args.no_clone)
    sha = source_sha(source)
    if args.source_sha and sha != args.source_sha:
        raise SystemExit(f"Source SHA mismatch: expected {args.source_sha}, got {sha}")

    notes = read_notes(source)
    print(f"[read] {len(notes)} candidate notes from {source}")
    notes = dedupe(notes)
    print(f"[dedupe] {len(notes)} notes after near-duplicate removal")

    selected = sample_notes(notes, args.notes, args.seed)
    print(f"[sample] {len(selected)} notes selected (target {args.notes})")

    token_lists = [tokenize(n["cluster_text"]) for n in selected]
    vectors, idf, df = build_tfidf(token_lists, max_df=args.max_df)
    # Fallback scoring needs universal terms too, so build an unfiltered idf.
    _, idf_full, _ = build_tfidf(token_lists, max_df=1.0)

    method = "fallback"
    groups: Dict[str, List[int]] = {}
    tags_by_group: Dict[str, str] = {}
    diagnostics: Dict[str, float] = {}

    group_terms: Dict[str, List[str]] = {}
    if not args.fallback:
        ks = [5, 6, 7] if args.sweep else [args.k]
        best = None
        for k in ks:
            if k > len(selected):
                continue
            best_for_k = None
            for t in range(max(1, args.tries)):
                inertia, assign, _cents = kmeans(
                    vectors,
                    k,
                    args.seed * 1009 + t,
                    restarts=max(1, args.restarts),
                    min_size=args.min_group,
                )
                sizes = Counter(assign)
                valid = all(sizes.get(j, 0) >= args.min_group for j in range(k))
                if not valid:
                    continue
                sil = silhouette(vectors, assign, k)
                if best_for_k is None or sil > best_for_k[0]:
                    best_for_k = (sil, k, assign, inertia, dict(sizes))
            if best_for_k is None:
                print(f"[cluster] k={k}: no valid partition (min group {args.min_group})")
                continue
            sil, _k, assign, inertia, sizes = best_for_k
            diagnostics[f"silhouette_k{k}"] = sil
            diagnostics[f"inertia_k{k}"] = inertia
            print(f"[cluster] k={k} inertia={inertia:.4f} silhouette={sil:.4f} "
                  f"sizes={sizes}")
            if best is None or sil > best[0]:
                best = (sil, k, assign)

        if best is not None and best[0] >= args.min_silhouette:
            sil, k, assign = best
            clusters = [[i for i, a in enumerate(assign) if a == j] for j in range(k)]
            clusters = [c for c in clusters if c]
            named = canonicalize(clusters, vectors, df, len(selected))
            method = "tfidf_kmeans"
            for (name, tag, terms), members in zip(named, clusters):
                groups[name] = members
                tags_by_group[name] = tag
                group_terms[name] = terms[:8]
                diagnostics[f"terms_{name}"] = ",".join(terms[:6])
            diagnostics["silhouette_best"] = sil
            diagnostics["k_best"] = float(k)
        else:
            print("[cluster] clustering rejected -> using balanced keyword fallback")

    if method == "fallback":
        num_groups = min(len(CANONICAL_GROUPS), max(5, args.k))
        _assign, groups = fallback_assign(token_lists, idf_full, num_groups, args.min_group)
        groups = {name: members for name, members in groups.items() if members}
        tags_by_group = {
            name: next(
                (tag for gname, _kws, tag in CANONICAL_GROUPS if gname == name),
                name.lower(),
            )
            for name in groups
        }
        for name, members in groups.items():
            df_local = Counter()
            for i in members:
                df_local.update(set(token_lists[i]))
            terms = [w for w, _ in df_local.most_common(10) if len(w) > 2 and w not in STOPWORDS]
            group_terms[name] = terms[:8]
            diagnostics[f"terms_{name}"] = ",".join(group_terms[name][:6])
        method = "fallback_keywords"

    # Drop empty groups and enforce 5..7.
    groups = {name: members for name, members in groups.items() if members}
    if not (5 <= len(groups) <= 7):
        print(f"[warn] expected 5..7 groups, got {len(groups)}")

    payload_meta = {
        "source_url": SOURCE_URL,
        "source_sha": sha,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "seed": args.seed,
        "method": method,
        "target_notes": args.notes,
        "notes": len(selected),
        "k": len(groups),
        "max_df": args.max_df,
        "diagnostics": diagnostics,
        "group_terms": group_terms,
        "groups": {
            name: {
                "size": len(members),
                "tag": tags_by_group.get(name, name.lower()),
                "source": "cluster" if method == "tfidf_kmeans" else "keyword_fallback",
                "terms": group_terms.get(name, []),
            }
            for name, members in groups.items()
        },
        "caveats": [
            "Gold folders are cluster/keyword-derived pseudo-labels, not human ground truth.",
            "Clustering uses offline TF-IDF; metrics measure agreement, not absolute correctness.",
            "Source vault has no declared license: internal research use only.",
        ],
    }

    write_vault(
        selected,
        groups,
        tags_by_group,
        Path(args.out),
        Path(args.gold),
        Path(args.meta),
        payload_meta,
        args.force,
        args.inbox_count,
        args.seed,
    )

    (Path(args.meta) / "groups.json").write_text(
        json.dumps(
            {
                name: {
                    "tag": tags_by_group.get(name, name.lower()),
                    "note_ids": [f"studex_{i + 1:03d}" for i in members],
                }
                for name, members in groups.items()
            },
            ensure_ascii=False,
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )

    print_summary(groups, method, diagnostics)
    print(f"\n[vault] {args.out}")
    print(f"[gold]  {args.gold}")
    print(f"[meta]  {args.meta}")


if __name__ == "__main__":
    main()
