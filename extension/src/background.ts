chrome.runtime.onInstalled.addListener(() => {
  console.info("[Notebook JK] installed");
});

chrome.action.onClicked.addListener(() => {
  void chrome.runtime.openOptionsPage();
});
