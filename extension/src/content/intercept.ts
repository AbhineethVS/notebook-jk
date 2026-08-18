import { SEL } from "../shared/selectors.js";
import { getSessionModel } from "../shared/session.js";

let locked = false;

function queryInput(): HTMLTextAreaElement | null {
  const node = document.querySelector(SEL.input);
  return node instanceof HTMLTextAreaElement ? node : null;
}

function isStopButton(node: HTMLElement): boolean {
  const label = node.getAttribute("aria-label") ?? node.textContent ?? "";
  return /stop/i.test(label);
}

function sendButtonFromEvent(event: Event): HTMLElement | null {
  for (const node of event.composedPath()) {
    if (!(node instanceof HTMLElement)) {
      continue;
    }
    if (!node.matches(SEL.send)) {
      continue;
    }
    if (isStopButton(node)) {
      return null;
    }
    return node;
  }
  return null;
}

function readAndClearInput(): string {
  const input = queryInput();
  if (!input) {
    return "";
  }
  const text = input.value.trim();
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  setter?.call(input, "");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
  return text;
}

function interceptSend(): void {
  if (getSessionModel() === "gemini" || locked) {
    return;
  }
  locked = true;
  const text = readAndClearInput();
  window.setTimeout(() => {
    locked = false;
  }, 400);
  if (!text) {
    return;
  }
  console.log("[Notebook JK] intercept", { model: getSessionModel(), text });
}

function onClick(event: Event): void {
  if (getSessionModel() === "gemini") {
    return;
  }
  if (!sendButtonFromEvent(event)) {
    return;
  }
  event.preventDefault();
  event.stopImmediatePropagation();
  interceptSend();
}

function onKeydown(event: KeyboardEvent): void {
  if (getSessionModel() === "gemini") {
    return;
  }
  if (event.key !== "Enter" || event.shiftKey) {
    return;
  }
  const input = queryInput();
  if (!input || event.target !== input) {
    return;
  }
  event.preventDefault();
  event.stopImmediatePropagation();
  interceptSend();
}

export function bindIntercept(): void {
  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKeydown, true);
}
