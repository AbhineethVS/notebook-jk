# Implementation plan — PoC #1

Short build sequence. Not a second product. Pass/fail is in [`POC.md`](POC.md). Rules in [`PRODUCT.md`](PRODUCT.md).

**Tagline:** NotebookLM? nah.. NotebookJK!!!!!!!!!

## Goal

On current Gemini Notebook: pick a non-Gemini model, send, see that answer in the center chat. Gemini in the picker stays 100% native.

Stop if it does not feel native. Do not add RAG.

## Stack

Manifest V3 · TypeScript · content script (DOM) · service worker (provider HTTP) · options page (BYOK) · `chrome.storage.local` · no backend · first extra provider: OpenAI **or** Anthropic

## Suggested layout

```text
extension/
  manifest.json
  src/
    content/          # inject picker, intercept, bubbles
    background/       # provider fetch; keys never in page JS
    options/          # BYOK form
    shared/selectors.ts
```

## Sequence

### 0 — Inspect (no feature work)

**Done 2026-08-18 (live-verified).** `query-box-input`, `submit-button`, `chat-panel`, `.chat-panel-content`, bubble classes all present. Sources-chip class still unknown; mount picker before send.

### 1 — Scaffold

**Done 2026-08-18.** Load unpacked `extension/` after `npm run build`. Content script logs `[Notebook JK] loaded` plus composer probe. Options page stores one key in `chrome.storage.local`.

### 2 — Picker

**Done 2026-08-18 (tested).** Compact `[Gemini ▾]` on the **left** of the prompt box. Models: Gemini + GPT. Default Gemini. Stays put when send becomes Stop. No intercept yet.

### 3 — Intercept

**Done 2026-08-18 (tested).** Click + Enter. Gemini → native. GPT → block Gemini, read+clear, log `[Notebook JK] intercept`. No provider call yet.

### 4 — Call provider

**Done 2026-08-18 (tested).** Content → background → OpenAI `gpt-4o-mini`. Question only (no notebook sources). Loading/error on the picker. Reply logged as `[Notebook JK] gpt`.

### 5 — Inject transcript

**Done 2026-08-18 (tested).** User bubble + assistant bubble + GPT badge in the center chat. New turns stay chronological with native Gemini (last send appears last). Visual only — reload still drops non-Gemini bubbles.

### 6 — Same-tab follow-ups

**Done 2026-08-18 (tested).** In-memory GPT thread in the content script (this tab’s JS RAM). Send prior GPT user+assistant turns with each follow-up. Reload / new tab wipes it. Gemini switch = native, no bridge — Gemini never gets the GPT thread. Cap: last ~10 exchanges; no extra summarize call.

### 7 — Gate

**Done 2026-08-18 (tested).** Daily-use on a real Java notebook: picker, intercept, GPT bubbles, follow-ups, chronological mix with Gemini. Code fences render with indent. GPT still question-only (no source excerpts). Next: PoC #2 visible context, not RAG-as-compensation.

## Explicitly not this plan

Studio, notes-as-history, Gemini-as-retriever, Perplexity, hosted keys, credits, side panel, compare workspace.
