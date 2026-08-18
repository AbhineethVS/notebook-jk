# PoC #1 — Native model switch

Gate before any “real” product work. Context quality is PoC #2 and is not a blocker.

## Must work on current Gemini Notebook UI

1. Inject `[Model ▾]` into the chat composer.
2. Intercept send when a non-Gemini model is selected (click and Enter).
3. Call a provider (BYOK) with the question.
4. Return that answer.
5. Render it in the center chat so it feels like a normal turn.

**Pass:** native enough to use daily.  
**Fail:** stop or redesign; do not add RAG.

Gemini selected → zero intercept.

## Injection rules

- Content script only for DOM. Keep selectors in one module.
- Inject *beside* Gemini controls. Do not rewrite the composer.
- Prefer a compact control (short name + chevron). Space is tight next to `4 sources` + send.
- When Google’s DOM changes, patch selectors — do not grow a second UI framework.
- Record broken selectors and the NotebookLM UI date in this file when they fail.

## Selectors

Unknown until we inspect a live page. When PoC code lands, list:

- Composer root
- Textbox
- Send button
- Chat transcript root
- Message bubble templates (user / assistant)

Treat every selector as volatile.

## Intercept

- If picker is Gemini: do nothing.
- If picker is other: `preventDefault` / stop Gemini submit, read the textbox, clear it, show loading, call provider, append bubbles.
- Do not let a double-send hit both Gemini and the provider.

## Injected transcript

Visual only. Not Gemini’s conversation state.

- User bubble + assistant bubble
- Model badge on assistant
- No fake citations

## PoC #2 (later)

Best-effort visible context. Separate from this gate.
