---
name: poc-gate
description: Enforces Notebook JK PoC #1 pass/fail before RAG, billing, retrieval, or extra surfaces. Use when the user asks to add features, context from sources, notes-as-history, Studio, a backend, or monetization, or when scoping the next build step.
---

# PoC gate

PoC #1 is the only build target until it passes the daily-use bar in `docs/POC.md`. Follow `docs/IMPLEMENTATION.md` in order.

## Allowed now

- Content script + model dropdown
- Send intercept for non-Gemini
- BYOK options page + `chrome.storage.local`
- Injected bubbles + model badge + loading/error
- In-memory local thread for follow-ups in the same page session

## Refuse or defer (point at the doc)

| Ask | Defer to |
|---|---|
| Gemini finds citations, other model answers | `docs/PRODUCT.md` context ladder (v2+) |
| Add notes as history | Parked — immutable once published |
| Studio / side panel / compare workspace | After PoC pass |
| Hosted keys, Stripe, credits | `docs/BILLING.md` |
| Whole-PDF context / unofficial RPCs | Not v1 |

If the inject does not feel native, stop. Do not add retrieval to hide a bad inject.
