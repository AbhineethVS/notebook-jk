---
name: notebooklm-inject
description: Injects a model picker into Gemini Notebook (NotebookLM) chat, intercepts non-Gemini sends, and renders provider replies in the center transcript. Use when editing content scripts, selectors, composer UI, send intercept, or chat bubble injection on notebooklm.google.com.
---

# NotebookLM inject

Read `docs/POC.md` and `docs/PRODUCT.md` before changing injection code.

## Workflow

1. Inspect the live composer: textbox, send control, `4 sources` chip, transcript root.
2. Put every selector in one module. Record them in `docs/POC.md` with the UI date.
3. Inject a compact `[Model ▾]` beside send. Do not rebuild the composer.
4. Bind click-send and Enter.
5. If picker is Gemini: return; do not intercept.
6. If picker is other: prevent Gemini submit, read+clear input, show loading, call provider, append user + assistant bubbles with a model badge.
7. Guard against double-send.

## Do not

- Fake Gemini citations or write into Gemini’s real history
- Scrape internal RPCs for PoC
- Dump full PDFs
- Spread selectors across files

When the UI breaks, patch selectors and note the breakage in `docs/POC.md`. Do not add a parallel chat UI.
