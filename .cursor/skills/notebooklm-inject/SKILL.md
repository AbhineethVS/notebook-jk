---
name: notebooklm-inject
description: Injects a model picker into Gemini Notebook (NotebookLM) chat, intercepts non-Gemini sends, and renders provider replies in the center transcript. Use when editing content scripts, selectors, composer UI, send intercept, or chat bubble injection on notebooklm.google.com.
---

# NotebookLM inject

Read `docs/POC.md` and `docs/PRODUCT.md` before changing injection code.

## Workflow

1. Confirm selectors in `docs/POC.md` (console snippet on a live notebook) before coding.
2. Put every selector in one module. When Google breaks them, patch the module and the breakage log in `docs/POC.md`.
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
