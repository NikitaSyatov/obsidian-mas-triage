---
tags: [infrastructure]
triage_folder: Infrastructure
trap: decoy
---
# DNS Setup — studexmeat.com (root domain)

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
