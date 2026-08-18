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

**Status (2026-08-18): live-verified** on an open Gemini Notebook (10 user + 10 Gemini bubbles already in the transcript).

Do **not** use Angular noise as selectors: `ng-tns-*`, `ng-untouched`, `ng-invalid`, `mat-mdc-button-disabled`.

Host: `https://notebook.google.com/notebook/*` and `https://notebooklm.google.com/notebook/*`

### Live hits

| Role | Use this | Observed |
|---|---|---|
| Panel | `chat-panel` | `chat-panel` |
| Textbox | `textarea.query-box-input` | Also has `cdk-textarea-autosize`, Material autocomplete classes. Re-query; don’t keep a handle. |
| Send | `button.submit-button` | `mdc-icon-button`. Disabled when the box is empty — expected. |
| Transcript | `chat-panel .chat-panel-content` | `div.chat-panel-content` |
| User bubble | `.from-user-container` | count 10 |
| Assistant bubble | `.to-user-container` | count 10 (`aiBubbles`) |

Still unresolved: **`N sources` chip class**. Picker mounts as the first child of the prompt box (left end) so send ↔ stop does not shove it around.

### Confirm snippet (already ran)

```js
({
  input: document.querySelector("textarea.query-box-input, textarea[aria-label='Query box'], textarea[placeholder='Start typing...']"),
  send: document.querySelector("button.submit-button[aria-label='Submit'], button.submit-button"),
  panel: document.querySelector("chat-panel"),
  transcript: document.querySelector("chat-panel .chat-panel-content, [role='log']"),
  userBubbles: document.querySelectorAll(".from-user-container").length,
  aiBubbles: document.querySelectorAll(".to-user-container").length,
})
```

Optional extra (chip + composer parent) — paste only if you want it logged:

```js
(() => {
  const send = document.querySelector("button.submit-button");
  const chip = [...(send?.parentElement?.querySelectorAll("button, span, div") ?? [])]
    .find((el) => /^\d+\s+sources?$/i.test(el.textContent.trim()));
  return { composerParent: send?.parentElement?.className, chip: chip?.className, chipText: chip?.textContent.trim() };
})()
```

### Chat composer (inject here)

| Role | Selector | Notes |
|---|---|---|
| Panel | `chat-panel` | Chat column |
| Textbox | `textarea.query-box-input` | Not the Sources search box |
| Send | `button.submit-button` | Circular arrow |
| Sources chip | text `/^\d+\s+sources?$/i` near send | Class unknown |
| Picker mount | first child of prompt box (left) | Stable when send becomes Stop |

### Transcript (inject replies here)

| Role | Selector |
|---|---|
| Transcript root | `chat-panel .chat-panel-content` |
| User bubble | `.from-user-container` |
| Assistant bubble | `.to-user-container` |
| Assistant text | `.to-user-container .message-text-content` |

Injected non-Gemini turns are visual only (`div.njk-turn`). Append them at the end of Gemini’s message list. If Gemini later inserts a native turn *before* our turns, move **that new native turn** to the end — do not shuffle old GPT turns. Chronological: whatever was sent last should appear last.

### Nearby (do not depend on for PoC #1)

| Role | Selector | Why listed |
|---|---|---|
| Source row | `.single-source-container` | Later: respect unchecked sources |
| Source title | `.source-title` | v1 context |
| Select all | `input[aria-label='Select all sources']` | v1 context |
| Copy reply | `button[aria-label='Copy model response to clipboard']` | Optional chrome |
| Save to note | `button[aria-label='Save message to a note']` | Parked (notes-as-history) |

### Breakage log

| Date | What broke | Fix |
|---|---|---|
| — | — | — |

### Intercept extras (from others’ breakage)

- Textarea can **re-mount** after the first character. Re-query before read/clear.
- Enter submits; Shift+Enter should stay newline (native).
- Guard double-send (click + Enter).
- No unofficial chat RPCs in PoC (`GenerateFreeFormStreamed` etc.). DOM only.

## Intercept

- If picker is Gemini: do nothing.
- If picker is GPT: capture-phase click + Enter, then content → background → OpenAI (`gpt-4o-mini`). Loading/error on the picker. Reply is logged to the console until Step 5 injects bubbles.
- Shift+Enter stays newline. Do not intercept Stop.
- Do not let a double-send hit both Gemini and the extension.

## Injected transcript

Visual only. Not Gemini’s conversation state.

- User bubble + assistant bubble
- Model badge on assistant
- No fake citations

## PoC #2 (later)

Best-effort visible context. Separate from this gate.
