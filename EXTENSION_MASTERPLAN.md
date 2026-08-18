# Masterplan — Model-agnostic layer for Gemini Notebook

> **Status:** Docs + agent setup. PoC extension not scaffolded yet. Product: **Notebook JK**.  
> Freemium/paid **Chrome extension** — not a VC-scale NotebookLM competitor.  
> **OpenBook** is **parked**. Do not treat OpenBook docs as the active product plan.  
> Locked rules: `docs/PRODUCT.md`. PoC gate: `docs/POC.md`. Build sequence: `docs/IMPLEMENTATION.md`.

---

## One-liner

notebookLM? nah.. NotebookJK!!!!!!!!!

A Chrome extension that stays inside **Gemini Notebook (NotebookLM)** and lets the user pick the **brain** (GPT / Claude / Perplexity / Gemini) for chat — while keeping Gemini’s sources, parsing, and Studio.

---

## Why this exists

NotebookLM is already excellent at:

- ingesting large PDFs / sources  
- OCR and document understanding  
- organizing notebooks  
- Studio artifacts (audio, slides, flashcards, etc.)

It is weaker (for many hard technical questions) as the **only** reasoning model.

Users should not have to leave their notebook or rebuild RAG to use GPT/Claude.

**Not competing with NotebookLM. Extending it.**

---

## What we are not building

- Another NotebookLM clone / “OpenBook”  
- Full Studio reimplementation (PPT, podcast, mind maps as our core)  
- Our own PDF parser / Surreal / Open Notebook stack as the product spine  
- A startup narrative that needs a defensible moat against Google  

---

## Core UX

User stays on Gemini Notebook.

Chat input gains a model control, e.g.:

```text
Explain DFA minimization    [Claude ▾]  →
```

Flow:

1. User sends a message  
2. Extension intercepts send  
3. Extension gathers context (v1: message + best-effort context; later: richer source context)  
4. Request goes to selected model (BYOK and/or our backend metering)  
5. Answer is injected into Gemini’s chat UI so it feels native  

**Quick mode:** side panel for short questions (optional).  
**Full mode (later):** “Open Workspace” for deep research / multi-model compare — not required for v1.

---

## Architecture (conceptual)

```text
        GEMINI NOTEBOOK
     sources / understanding / Studio
                 │
                 ▼
          ┌──────────────┐
          │  EXTENSION   │  (content script + optional side panel)
          └──────┬───────┘
                 │
                 ▼
          ┌──────────────┐
          │  THIN API    │  (optional; auth, metering, proxy keys)
          └──────┬───────┘
                 │
     ┌───────────┼───────────┐
     ▼           ▼           ▼
   GPT        Claude     Perplexity
```

Browser never becomes a dump of long-lived provider secrets if we can avoid it; prefer BYOK in extension storage and/or server-side proxy for metered plans.

---

## Context strategy (phased — do not overfit early)

| Phase | Context | Notes |
|---|---|---|
| PoC | Question only (± visible selection / page snippet) | Prove UI injection first |
| v1 | Best-effort: selection, open source title, short excerpts | Good enough for paid early users |
| v2+ | Smarter retrieval over notebook sources | Only if UX already sticks |

**Experimental:** projects like `notebooklm-py` suggest internal RPCs may expose fuller indexed text. Treat as **high-breakage / ToS-sensitive** research — not the v1 production dependency. Prefer official or user-mediated context when possible.

**Never** ship “500-page PDF → model” as the default. Aim for relevant slices (roughly small page sets), and use Gemini itself for diagram/table description when needed.

---

## The wow (demo bar)

Not: “another AI notebook.”

Yes:

> “This is Gemini Notebook. Watch me switch the brain from Gemini to Claude/GPT without leaving — and get a better answer on hard material.”

Blind-ish check: same tough question, same sources — Gemini vs GPT-context vs Claude-context. If humans who know the topic don’t prefer the extension often enough, don’t charge yet.

---

## Monetization (extension-scale)

PoC is **BYOK only**. See `docs/BILLING.md`.

- **Free / early:** Gemini path (native) + user keys  
- **Paid later:** credits or a small allowance, charged when a non-Gemini answer succeeds — not unlimited monthly tied to Google’s DOM staying still  

Keep billing boring when it exists. No multi-tenant Open Notebook ACL empire.

---

## Immediate PoC (gate before “real build”)

Must work cleanly on current Gemini Notebook UI:

1. Inject `[Model ▾]` into the chat input area  
2. Intercept send  
3. Call backend or provider with the question  
4. Return a GPT (or Claude) answer  
5. Render into Gemini’s chat surface naturally  

**Pass:** feels native enough that you’d use it daily.  
**Fail:** stop or redesign; don’t pile on RAG.

Then separately validate source/context quality — that is PoC #2, not a blocker for #1.

---

## Risks (accepted for an extension)

| Risk | Mitigation |
|---|---|
| Google DOM / RPC changes | Expect patch releases; keep injection layer thin |
| ToS / automation gray area | Minimize scraping; document risk; prefer user-visible context |
| “Slightly better” isn’t worth paying for | Quality bar before Pro launch |
| Platform adds multi-model | Pivot to compare / workflows / niche depth, or wind down |

---

## Success metrics (early)

- Weekly active users who send ≥1 non-Gemini message  
- Pro conversion after they hit a “hard question” win  
- Extension unbroken rate after Gemini UI updates (time-to-fix)  

---

## Relationship to this repo

This folder is the **Notebook JK** project. OpenBook material (if present) is archived thinking for a different product.

**Active direction:** this file + `docs/`. Agent entry: `AGENTS.md`.

Done:

- `README.md` — status
- `docs/PRODUCT.md` — send / continuity / context / scope
- `docs/POC.md` — injection gate
- `docs/IMPLEMENTATION.md` — PoC build sequence
- `docs/PRIVACY.md` — what leaves the browser
- `docs/BILLING.md` — BYOK now, credits later
- `.cursor/rules/` and `.cursor/skills/`

Next: follow `docs/IMPLEMENTATION.md` from step 0 (inspect live DOM) when asked to build.

---

## Naming

**Notebook JK.** LM → JK. Not a Google product; not OpenBook. Package id: `notebook-jk`.
