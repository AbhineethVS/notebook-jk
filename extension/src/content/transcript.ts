import { SEL } from "../shared/selectors.js";

const STYLE_ID = "njk-transcript-styles";

const css = `
.njk-turn {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 16px 12px 20px;
  font-family: "Google Sans", "Segoe UI", system-ui, sans-serif;
}
.njk-user {
  align-self: flex-end;
  max-width: min(80%, 40rem);
  padding: 12px 16px;
  border-radius: 18px 18px 4px 18px;
  background: #2f3133;
  color: #e3e3e3;
  white-space: pre-wrap;
  line-height: 1.45;
}
.njk-assistant {
  align-self: stretch;
  max-width: 46rem;
}
.njk-assistant-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.njk-badge {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #a8c7fa;
}
.njk-copy {
  border: 0;
  background: transparent;
  color: #c4c7c5;
  font: 500 11px/1 "Google Sans", sans-serif;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
}
.njk-copy:hover { background: rgb(255 255 255 / 8%); }
.njk-assistant-body {
  color: #e3e3e3;
  line-height: 1.55;
  font-size: 14px;
}
.njk-assistant-body.njk-pending { color: #c4c7c5; font-style: italic; }
.njk-assistant-body.njk-error { color: #f2b8b5; }
.njk-assistant-body p { margin: 0 0 0.7em; }
.njk-assistant-body p:last-child { margin-bottom: 0; }
.njk-assistant-body pre.njk-code {
  margin: 0.75em 0;
  padding: 12px 14px;
  border-radius: 10px;
  background: #131314;
  overflow-x: auto;
  white-space: pre;
  tab-size: 4;
  font-family: "Roboto Mono", ui-monospace, Consolas, monospace;
  font-size: 13px;
  line-height: 1.5;
}
.njk-assistant-body pre.njk-code code {
  font: inherit;
  white-space: inherit;
}
.njk-assistant-body code.njk-inline {
  font-family: "Roboto Mono", ui-monospace, Consolas, monospace;
  font-size: 0.9em;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgb(255 255 255 / 8%);
}
`;

function transcriptRoot(): HTMLElement | null {
  const node = document.querySelector(SEL.transcript);
  return node instanceof HTMLElement ? node : null;
}

function nativeBubbles(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll(`${SEL.userBubble}, ${SEL.assistantBubble}`)).filter(
    (node): node is HTMLElement => node instanceof HTMLElement,
  );
}

function topLevelInRoot(node: HTMLElement, root: HTMLElement): HTMLElement {
  let current = node;
  while (current.parentElement && current.parentElement !== root) {
    current = current.parentElement;
  }
  return current;
}

function messageList(): HTMLElement | null {
  const root = transcriptRoot();
  if (!root) {
    return null;
  }
  const bubbles = nativeBubbles(root);
  if (bubbles.length === 0) {
    return root;
  }

  const wrappers = new Set<HTMLElement>();
  for (const bubble of bubbles) {
    wrappers.add(topLevelInRoot(bubble, root));
  }

  if (wrappers.size === 1) {
    const only = wrappers.values().next().value;
    if (
      only &&
      only.parentElement === root &&
      !only.matches(`${SEL.userBubble}, ${SEL.assistantBubble}`)
    ) {
      return only;
    }
  }
  return root;
}

function hasOurTurnAfter(node: HTMLElement): boolean {
  let sibling = node.nextElementSibling;
  while (sibling) {
    if (sibling.classList.contains("njk-turn")) {
      return true;
    }
    sibling = sibling.nextElementSibling;
  }
  return false;
}

function adoptTurnsIntoList(list: HTMLElement): void {
  const turns = Array.from(document.querySelectorAll(".njk-turn")).filter(
    (node): node is HTMLElement => node instanceof HTMLElement,
  );
  for (const turn of turns) {
    if (turn.parentElement !== list) {
      list.append(turn);
    }
  }
}

function considerMisplaced(node: HTMLElement, list: HTMLElement, bucket: HTMLElement[]): void {
  if (node.classList.contains("njk-turn")) {
    return;
  }
  if (node.parentElement === list && hasOurTurnAfter(node)) {
    bucket.push(node);
  }
}

export function keepChronological(records: MutationRecord[]): void {
  const list = messageList();
  if (!list) {
    return;
  }

  adoptTurnsIntoList(list);

  const misplaced: HTMLElement[] = [];
  for (const record of records) {
    if (record.type !== "childList") {
      continue;
    }
    for (const node of Array.from(record.addedNodes)) {
      if (!(node instanceof HTMLElement) || node.classList.contains("njk-turn")) {
        continue;
      }
      if (node === list || node.contains(list)) {
        for (const child of Array.from(list.children)) {
          if (child instanceof HTMLElement) {
            considerMisplaced(child, list, misplaced);
          }
        }
        continue;
      }
      considerMisplaced(node, list, misplaced);
    }
  }

  for (const node of misplaced) {
    list.append(node);
  }
}

function ensureStyles(): void {
  if (document.getElementById(STYLE_ID)) {
    return;
  }
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = css;
  document.head.append(style);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderProse(text: string): string {
  if (!text) {
    return "";
  }
  return escapeHtml(text)
    .replaceAll(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replaceAll(/`([^`\n]+)`/g, '<code class="njk-inline">$1</code>')
    .replaceAll("\n", "<br>");
}

function renderCode(lang: string, code: string): string {
  const body = escapeHtml(code.replace(/\n$/, ""));
  const langAttr = lang ? ` data-lang="${escapeHtml(lang)}"` : "";
  return `<pre class="njk-code"${langAttr}><code>${body}</code></pre>`;
}

function renderBody(text: string): string {
  const chunks: string[] = [];
  const fence = /```([a-zA-Z0-9_+-]*)[ \t]*\r?\n([\s\S]*?)```/g;
  let last = 0;
  for (const match of text.matchAll(fence)) {
    chunks.push(renderProse(text.slice(last, match.index)));
    chunks.push(renderCode(match[1], match[2]));
    last = (match.index ?? 0) + match[0].length;
  }
  const rest = text.slice(last);
  const dangling = /^```([a-zA-Z0-9_+-]*)[ \t]*\r?\n([\s\S]*)$/.exec(rest);
  if (dangling) {
    chunks.push(renderCode(dangling[1], dangling[2]));
  } else {
    chunks.push(renderProse(rest));
  }
  return chunks.join("");
}

export type InjectedTurn = {
  setAssistant: (text: string, kind?: "ok" | "error") => void;
};

export function injectTurn(userText: string, badge: string): InjectedTurn | null {
  const root = messageList() ?? transcriptRoot();
  if (!root) {
    return null;
  }
  ensureStyles();

  const turn = document.createElement("div");
  turn.className = "njk-turn";
  turn.dataset.njk = "turn";

  const user = document.createElement("div");
  user.className = "njk-user";
  user.textContent = userText;

  const assistant = document.createElement("div");
  assistant.className = "njk-assistant";
  assistant.innerHTML = `
    <div class="njk-assistant-head">
      <span class="njk-badge">${escapeHtml(badge)}</span>
      <button type="button" class="njk-copy">Copy</button>
    </div>
    <div class="njk-assistant-body njk-pending">Thinking…</div>
  `;

  const body = assistant.querySelector(".njk-assistant-body");
  const copy = assistant.querySelector(".njk-copy");
  if (!(body instanceof HTMLElement) || !(copy instanceof HTMLButtonElement)) {
    return null;
  }

  let latest = "";
  copy.addEventListener("click", () => {
    if (!latest) {
      return;
    }
    void navigator.clipboard.writeText(latest).then(() => {
      copy.textContent = "Copied";
      window.setTimeout(() => {
        copy.textContent = "Copy";
      }, 1200);
    });
  });

  turn.append(user, assistant);
  root.append(turn);
  turn.scrollIntoView({ block: "end", behavior: "smooth" });

  return {
    setAssistant(text: string, kind: "ok" | "error" = "ok"): void {
      latest = text;
      body.classList.remove("njk-pending");
      body.classList.toggle("njk-error", kind === "error");
      body.innerHTML = renderBody(text);
      turn.scrollIntoView({ block: "end", behavior: "smooth" });
    },
  };
}
