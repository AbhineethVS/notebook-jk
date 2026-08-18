import { isCompleteRequest } from "./shared/messages.js";
import { completeGpt } from "./background/openai.js";

chrome.runtime.onInstalled.addListener(() => {
  console.info("[Notebook JK] installed");
});

chrome.action.onClicked.addListener(() => {
  void chrome.runtime.openOptionsPage();
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!isCompleteRequest(message)) {
    return false;
  }
  void completeGpt(message.messages)
    .then(sendResponse)
    .catch((error: unknown) => {
      const text = error instanceof Error ? error.message : "Request failed";
      sendResponse({ ok: false, error: text });
    });
  return true;
});
