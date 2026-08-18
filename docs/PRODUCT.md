# Product rules — Notebook JK

Locked decisions. Change this file before changing behavior.

## Job

Stay inside Gemini Notebook. Let the user pick the chat brain (GPT / Claude / Perplexity / Gemini). Keep Google’s sources, parsing, and Studio.

Not a NotebookLM competitor. Not ChatGPT/Claude Projects. The wedge is: the notebook already exists here.

## Composer

Inject a compact model dropdown on the right of the prompt box (near `4 sources` + send). Do not rebuild Gemini’s composer.

## Send matrix

| Picker | Behavior |
|---|---|
| Gemini | Do not intercept. Native send, native reply, native history. |
| Claude / GPT / Perplexity / other | Block Gemini’s send. Call that provider. Inject a user bubble + assistant bubble into the center chat. Badge the assistant bubble with the model name. |

Enter / click-send must both respect the picker.

## Continuity (extension-owned)

Gemini does not remember non-Gemini turns. Do not fake that it does.

- While the picker stays on a non-Gemini model: keep a **local thread** (user + injected replies) and send it with follow-ups.
- User switches picker back to Gemini: native Gemini again. No bridging in v1.
- Reload / new tab: local thread may die in PoC. Persist later if the UX sticks.

**Parked:** using Add note / published sources as history. Notes become immutable once published. Revisit after PoC.

## Reply chrome (v1)

- Look like a normal chat turn in the center column.
- Show a model badge (`Claude`, `GPT`, …).
- Optional copy.
- Do **not** fake Gemini citation chips or grounding UI.

Streaming is nice-to-have. A loading state on send is required.

## Context ladder

| Phase | What the non-Gemini model sees |
|---|---|
| PoC | The question only (± visible text selection) |
| v1 | Best-effort: selection, open source title, short visible excerpt. Respect unchecked sources if that is visible in the DOM. |
| v2+ | Smarter retrieval — only if the switcher UX already sticks |

Never default to dumping a whole PDF.

**Parked (v2+):** ask Gemini to find relevant slices, then pass those slices to Claude/GPT and show only the non-Gemini answer. No official retrieve-only API. Two-step UI hacks are allowed later; internal RPC scraping is not a v1 dependency (breakage + ToS).

## Out of scope until PoC passes

- Studio (audio, slides, quiz, mind maps, …)
- Full notebook RAG
- Multi-model compare workspace
- Notes → source history
- Hosted keys / paid metering
- Pixel-perfect Gemini clones of citations

## Quality bar

PoC pass = you would use the dropdown daily. Fail = stop and redesign. Do not pile on retrieval to compensate for a bad inject.
