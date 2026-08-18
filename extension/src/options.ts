import { getApiKey, setApiKey } from "./shared/storage.js";

const form = document.querySelector("#key-form");
const input = document.querySelector("#api-key");
const status = document.querySelector("#status");

if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement) || !(status instanceof HTMLElement)) {
  throw new Error("Notebook JK options page is missing expected elements.");
}

const keyInput = input;
const statusEl = status;

function flash(message: string): void {
  statusEl.textContent = message;
}

void getApiKey().then((key) => {
  keyInput.value = key;
  flash(key ? "Key loaded from local storage." : "No key saved yet.");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  void setApiKey(keyInput.value).then(() => {
    flash("Saved. The key stays in this browser.");
  });
});
