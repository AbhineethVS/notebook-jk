# Agent instructions

Product name: **Notebook JK**. Repo / package id: `notebook-jk`. Avoid “OpenBook” and “NotebookLM clone.” Do not imply this is a Google product.

## Read first

1. `EXTENSION_MASTERPLAN.md` — thesis and PoC gate
2. `docs/PRODUCT.md` — locked UX / send / continuity / scope
3. `docs/POC.md` — injection PoC only
4. `docs/IMPLEMENTATION.md` — PoC build sequence
5. `docs/PRIVACY.md` — what may leave the browser
6. `docs/BILLING.md` — BYOK now; credits later

## Default behavior

- Build a Chrome extension that **extends Gemini Notebook (NotebookLM)**. Do not clone it.
- PoC #1 first: model dropdown → intercept send → call provider → inject reply in the center chat.
- Do not add RAG, Studio, notes-as-history, hosted billing, or Gemini-as-retriever until the PoC feels native.
- Keep the injection layer thin. Expect Google UI breakages.
- Gemini selected in the picker = do not intercept. Native path stays native.

When a step in `docs/IMPLEMENTATION.md` is complete **and the user confirms it works**, commit and push to origin in that turn. Do not wait to be asked again.

OpenBook material in this folder (if any) is archived. Ignore it for implementation.
