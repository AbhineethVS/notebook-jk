import { SEL } from "./shared/selectors.js";
import { mountPicker, pickerHostId } from "./content/picker.js";
import { bindIntercept } from "./content/intercept.js";
import { keepChronological } from "./content/transcript.js";
import { getSelectedModel } from "./shared/storage.js";
import { setSessionModel } from "./shared/session.js";

console.log("[Notebook JK] loaded");

function queryElement(selector: string): HTMLElement | null {
  const node = document.querySelector(selector);
  return node instanceof HTMLElement ? node : null;
}

function composerRoot(): HTMLElement | null {
  const input = queryElement(SEL.input);
  if (!input) {
    return null;
  }

  let node: HTMLElement | null = input.parentElement;
  while (node && node.tagName !== "CHAT-PANEL" && node !== document.body) {
    if (node.querySelector(SEL.send) || node.querySelector(SEL.stop)) {
      return node;
    }
    node = node.parentElement;
  }
  return input.parentElement;
}

function ensurePicker(): void {
  const root = composerRoot();
  if (!root) {
    return;
  }

  let host = document.getElementById(pickerHostId());
  if (!host) {
    host = document.createElement("span");
    host.id = pickerHostId();
    mountPicker(host);
    console.log("[Notebook JK] picker mounted");
  }

  if (root.firstElementChild !== host) {
    root.insertBefore(host, root.firstChild);
  }
}

function start(): void {
  console.log("[Notebook JK] composer", {
    input: Boolean(queryElement(SEL.input)),
    send: Boolean(queryElement(SEL.send)),
    panel: Boolean(queryElement(SEL.panel)),
    transcript: Boolean(queryElement(SEL.transcript)),
  });
  void getSelectedModel().then(setSessionModel).catch(() => {
    /* extension reloaded; refresh the tab */
  });
  ensurePicker();
  bindIntercept();

  const observer = new MutationObserver((records) => {
    ensurePicker();
    keepChronological(records);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

start();
