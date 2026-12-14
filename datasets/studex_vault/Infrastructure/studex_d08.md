---
tags: [infrastructure]
triage_folder: Infrastructure
trap: decoy
---
# AgentMail Setup — mail.studexcoffee.co.za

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
