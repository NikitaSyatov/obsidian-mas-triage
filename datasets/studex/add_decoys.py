import json, os, pathlib, textwrap

root = pathlib.Path('datasets/studex_vault')
qdir = pathlib.Path('datasets/studex_research_gold')
qdir.mkdir(parents=True, exist_ok=True)

def write_note(folder, name, tags, title, body):
    p = root / folder / name
    fm = f"---\ntags: [{', '.join(tags)}]\ntriage_folder: {folder}\ntrap: decoy\n---\n"
    p.write_text(fm + f"# {title}\n\n{body.strip()}\n", encoding='utf-8')
    print('wrote', p)

# --- Decoys ---
# Q1 brand: owner/founded/website of Studex Meat. Decoys: other brand bibles with similar fields.
write_note('Operations', 'studex_d01.md', ['operations'], 'Brand Bible — Studex Coffee',
"""
## Brand Identity

**Brand Name:** Studex Coffee
**Legal:** Studex (Pty) Ltd
**Website:** https://studexcoffee.co.za
**Email:** coffee@studexmeat.com
**Owner:** Tumelo Ramaphosa (acting brand lead: Naledi)
**Founded:** 2024

---

## Brand Positioning

**Tagline:** "Premium African Coffee. Proudly South African."
**Positioning:** SA's trusted online premium coffee brand — Rwanda single origin, specialty lots, gifting
**Competitors:** Woolworths, Bean There, Seattle Coffee
**Differentiation:** Direct-trade + premium + Black-owned + tech-enabled

## Voice & Tone

| Context | Tone |
|---------|------|
| Social media | Confident, warm, culturally rooted, authentic |
| Customer service | Friendly, professional, helpful |
""")

write_note('Marketing-Ops', 'studex_d02.md', ['marketing-ops'], 'Brand Bible — Studex Meat (Draft v0.1, archived)',
"""
## Brand Identity (DRAFT — NOT APPROVED)

**Brand Name:** Studex Meat
**Legal:** Studex Holdings (Pty) Ltd
**Website:** https://studex.co.za
**Email:** hello@studex.co.za
**Owner:** Board (TBD)
**Founded:** 2023

---

## Brand Positioning

**Tagline:** "Premium Meat, Delivered."
**Positioning:** Online premium meat brand
**Competitors:** Woolworths, The Meatblock
**Differentiation:** Premium + delivery

> NOTE: This draft was replaced by the approved Brand Bible. Do not use.
""")

# Q2 Youth Day: theme/revenue target/reach. Decoys: similar campaign notes with different numbers.
write_note('Campaigns', 'studex_d03.md', ['campaigns'], 'Campaign: Youth Day 2025 (Retrospective)',
"""
**Date:** June 16, 2025
**Theme:** "Youth Own The Future"
**Status:** COMPLETED (ARCHIVE)

---

## Campaign Brief

**Goal:** Awareness campaign for Youth Day, positioning Studex as a premium meat brand for SA youth

**KPIs (final):**
- Reach: 12,000 across TikTok + IG
- Orders: 8
- Revenue target: R5,000 (actual R4,200)
- New followers: +180

**Audience:** SA youth 18-35, urban
""")

write_note('Marketing-Ops', 'studex_d04.md', ['marketing-ops'], 'Campaign: Black Friday 2026 (Planning)',
"""
**Date:** November 27, 2026
**Theme:** "The Youth Shall Feast"
**Status:** PLANNING

---

## Campaign Brief

**Goal:** Drive sales for Black Friday, premium meat bundles

**KPIs:**
- Reach: 50,000 across TikTok + IG
- Orders: 60+
- Revenue target: R45,000
- New followers: +800

**Audience:** SA youth 18-40, urban, premium lifestyle
""")

# Q3 roster: CMO and Robusca model. Decoys: roster variants.
write_note('Agents-Infra', 'studex_d05.md', ['agents-infra'], 'Agent Roster — Draft (proposed reshuffle)',
"""
## Board of Directors (PROPOSED — not approved)

| Role | Agent | Model | Status |
|------|-------|-------|--------|
| CEO | Tumelo Ramaphosa | Human | Active |
| COO / Chief of Staff | Robusca | GPT-4o | Proposed |
| CMO | Amara | Gemini 2.0 Flash | Proposed |
| CTO | Hermes + subagents | OpenAI o3-mini / GPT-4o | Active |
| CRO | Research subagent | Claude Opus 4.5 | Active |

> Draft proposal from planning session. Final roster is in Agent Roster — Studex Meat AI Team.
""")

write_note('Operations', 'studex_d06.md', ['operations'], 'Team Contacts — Vendors & Partners',
"""
## Contacts

| Role | Name | Email | Notes |
|------|------|-------|-------|
| Owner | Tumelo Ramaphosa | tumelo@studexmeat.com | Founder |
| CMO (external) | Consultant TBD | marketing@studexmeat.com | Agency shortlist |
| Ops lead | Robusca | robusca@studexmeat.com | Internal bot (Claude Sonnet) |
| Support | Charlie | hello@studexmeat.com | Shared inbox |
""")

# Q4 AgentMail SPF. Decoys: SPF/DNS notes for other domains.
write_note('Infrastructure', 'studex_d07.md', ['infrastructure'], 'DNS Setup — studexmeat.com (root domain)',
"""
## Status: ✅ VERIFIED

## SPF / DNS (root domain studexmeat.com)

| Record | Subdomain | Purpose |
|--------|-----------|---------|
| MX | studexmeat.com | Google Workspace inbound |
| TXT | studexmeat.com | SPF |
| TXT | _dmarc.studexmeat.com | DMARC |

## SPF Record (root)
**Current:** `v=spf1 include:_spf.google.com ~all`
**Recommended:** keep `~all` during migration, then move to `-all`.

~all = softfail (accepts spoofed mail) — acceptable for root during transition.
-all = hardfail (rejects spoofed mail).

## Notes
Root domain uses Google Workspace. The send.studexmeat.com subdomain is configured separately for AgentMail.
""")

write_note('Infrastructure', 'studex_d08.md', ['infrastructure'], 'AgentMail Setup — mail.studexcoffee.co.za',
"""
## Status: PENDING

## What Was Configured

| Record | Subdomain | Purpose |
|--------|-----------|---------|
| MX | mail.studexcoffee.co.za | AgentMail inbound receiving |
| TXT | agentmail._domainkey.mail | DKIM signing |
| SPF | mail.studexcoffee.co.za | SES outbound |

## SPF Fix Required
**Current:** `v=spf1 include:amazonses.com -all`
**Change to:** `v=spf1 include:amazonses.com ~all`

-all = hardfail (rejects spoofed mail) — currently blocking some forwards.
~all = softfail (accepts spoofed mail) ← TEMPORARY workaround.

Domain: mail.studexcoffee.co.za (coffee brand, separate from studexmeat.com).
""")

# Q5 coffee prices. Decoys: coffee market notes with different numbers / focus.
write_note('Coffee-China', 'studex_d09.md', ['coffee-china'], 'Global Coffee Market — May 2026 (Weekly Snapshot)',
"""
## 🌍 Global Coffee Market — May 2026

### Current Spot Prices (Indicative)
- **Rwanda A1 Washed:** USD 3,800–4,200/MT FOB Djibouti
- **Ethiopia Yirgacheffe Natural:** USD 4,200–4,900/MT FOB Djibouti
- **Kenya AA Nyeri:** USD 4,500–5,100/MT FOB Mombasa
- **Brazil Arabica:** USD 3,000–3,500/MT FOB Santos
- **Global arabica benchmark (ICO):** ~$3.45/lb (~USD 7,606/MT) — stable

### Notes
Early May snapshot before Brazil drought rally. Rwanda A1 volumes limited; buyers watching Djibouti freight.
""")

write_note('Operations', 'studex_d10.md', ['operations'], 'Coffee Procurement — Brazil Blend (Supplier Quote)',
"""
## Supplier Quote — Brazil Blend

**Supplier:** Santos Commodities Ltd
**Product:** Brazil Arabica Natural
**Price:** USD 3,400/MT FOB Santos
**Volume:** 1 x 20ft container (19.2 MT)
**Incoterms:** FOB Santos

### Comparison
- Brazil Arabica benchmark: USD 3,200–3,800/MT FOB Santos
- Rwanda A1 Washed: not quoted (supplier does not carry East African origins)
- Global arabica benchmark (ICO): ~$3.80/lb reference only

Decision: hold for Rwanda A1 offer; Brazil is fallback for house blend only.
""")

# Q6 fleet: Odysseus deployed where, Decepticon role. Decoys: fleet/infra notes with swapped/confusing info.
write_note('Agents-Infra', 'studex_d11.md', ['agents-infra'], 'AGENT FLEET STATUS — 2026-07-10 (Update)',
"""
# AGENT FLEET STATUS — 2026-07-10

| Agent | Type | Role | Deployment |
|-------|------|------|-----------|
| **Odysseus** | Red Team Agent | Security penetration testing, vulnerability research | OpenClaw / Orgo VM |
| **Decepticon** | AI Workspace | Chat, research, docs, email, calendar, local models | Daytona (Docker) |
| **OBLITERATUS** | Model Lab | LLM abliteration, refusal removal, model research | Daytona (HuggingFace Spaces) |

> STATUS: draft reshuffle proposal. Odysseus/Decepticon roles swapped for evaluation only. Not deployed.
""")

write_note('Infrastructure', 'studex_d12.md', ['infrastructure'], 'Daytona Deployment Notes — Staging',
"""
## Daytona Staging

Services deployed to Daytona (staging only):

- **RileyJarvis** — Voice Agent, voice control, desktop access (Daytona Docker, staging)
- **Coffee Jarvis** — Domain Agent, coffee exchange/pricing (Daytona Docker, staging)

Production agents (Odysseus, Decepticon) remain on current hosts per master plan.
No production changes this week.
""")

print('decoys done')
