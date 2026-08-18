import { SEL } from "../shared/selectors.js";
import { COMPLETE, type CompleteResponse } from "../shared/messages.js";
import { getSessionModel } from "../shared/session.js";
import { deadExtensionMessage, isExtensionDead } from "../shared/runtime.js";
import { setPickerStatus } from "./picker.js";
import { injectTurn } from "./transcript.js";
import { gptOutgoing, gptTurnCount, recordGptTurn } from "./thread.js";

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

async function interceptSend(): Promise<void> {
  const model = getSessionModel();
  if (model !== "gpt" || locked) {
    return;
  }
  const text = readAndClearInput();
  if (!text) {
    return;
  }

  locked = true;
  setPickerStatus("Thinking…", "loading");
  const messages = gptOutgoing(text);
  console.log("[Notebook JK] intercept", { model, text, priorTurns: gptTurnCount() });
  const turn = injectTurn(text, "GPT");

  try {
    const response = (await chrome.runtime.sendMessage({
      type: COMPLETE,
      model: "gpt",
      messages,
    })) as CompleteResponse | undefined;
    if (!response?.ok) {
      const raw = response?.error ?? chrome.runtime.lastError?.message ?? "No reply from extension";
      const error = /context invalidated/i.test(raw) ? deadExtensionMessage() : raw;
      setPickerStatus(error, "error");
      turn?.setAssistant(error, "error");
      console.warn("[Notebook JK] gpt error", error);
      return;
    }
    recordGptTurn(text, response.text);
    setPickerStatus("", "idle");
    turn?.setAssistant(response.text);
    console.log("[Notebook JK] gpt", response.text);
  } catch (error) {
    const message = isExtensionDead(error) ? deadExtensionMessage() : error instanceof Error ? error.message : "Request failed";
    setPickerStatus(message, "error");
    turn?.setAssistant(message, "error");
    console.warn("[Notebook JK] gpt error", message);
  } finally {
    locked = false;
  }
}

function runIntercept(): void {
  void interceptSend().catch((error: unknown) => {
    if (isExtensionDead(error)) {
      setPickerStatus(deadExtensionMessage(), "error");
      return;
    }
    console.warn("[Notebook JK] intercept", error);
  });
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
  runIntercept();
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
  runIntercept();
}

export function bindIntercept(): void {
  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKeydown, true);
}
