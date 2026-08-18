# Notebook JK

NotebookLM? nah.. NotebookJK!!!!!!!!!

Chrome extension that stays inside **Gemini Notebook (NotebookLM)** and lets you pick the chat model (GPT / Claude / Perplexity / Gemini) without leaving the notebook.

Not a NotebookLM clone. OpenBook work in this folder is parked.

## Status

PoC Step 1 scaffold. Load unpacked after `npm run build`. No picker yet.

PoC gate: dropdown on the composer → intercept non-Gemini send → provider reply appears in the center chat.

## Docs

- [EXTENSION_MASTERPLAN.md](EXTENSION_MASTERPLAN.md) — thesis
- [docs/PRODUCT.md](docs/PRODUCT.md) — locked product rules
- [docs/POC.md](docs/POC.md) — injection PoC
- [docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md) — PoC build sequence
- [docs/PRIVACY.md](docs/PRIVACY.md) — what leaves the browser
- [docs/BILLING.md](docs/BILLING.md) — BYOK now, credits later

## Install (unpacked)

```bash
npm install
npm run build
```

1. Chrome → `chrome://extensions`
2. Enable **Developer mode**
3. **Load unpacked** → select the `extension/` folder
4. Open a notebook tab (`notebook.google.com` or `notebooklm.google.com`)
5. Page console should show `[Notebook JK] loaded` and `{ input: true, send: true, ... }`
6. Click the extension icon (or Details → Extension options) to save an **OpenAI** key (needed for GPT)

Reload the extension after each `npm run build`.

## Agent setup

See [AGENTS.md](AGENTS.md). Cursor rules live in `.cursor/rules/`. Skills live in `.cursor/skills/`.
