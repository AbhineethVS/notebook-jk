export const SEL = {
  panel: "chat-panel",
  input: "textarea.query-box-input",
  send: "button.submit-button",
  stop: "button[aria-label*='Stop' i]",
  transcript: "chat-panel .chat-panel-content",
  userBubble: ".from-user-container",
  assistantBubble: ".to-user-container",
  pickerHost: "#njk-picker-host",
} as const;
