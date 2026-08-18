export const COMPLETE = "njk.complete";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type CompleteRequest = {
  type: typeof COMPLETE;
  model: "gpt";
  messages: ChatMessage[];
};

export type CompleteResponse =
  | { ok: true; text: string }
  | { ok: false; error: string };

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") {
    return false;
  }
  const message = value as ChatMessage;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.length > 0
  );
}

export function isCompleteRequest(value: unknown): value is CompleteRequest {
  if (!value || typeof value !== "object") {
    return false;
  }
  const message = value as CompleteRequest;
  return (
    message.type === COMPLETE &&
    message.model === "gpt" &&
    Array.isArray(message.messages) &&
    message.messages.length > 0 &&
    message.messages.every(isChatMessage)
  );
}
