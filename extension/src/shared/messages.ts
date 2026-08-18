export const COMPLETE = "njk.complete";

export type CompleteRequest = {
  type: typeof COMPLETE;
  model: "gpt";
  text: string;
};

export type CompleteResponse =
  | { ok: true; text: string }
  | { ok: false; error: string };

export function isCompleteRequest(value: unknown): value is CompleteRequest {
  if (!value || typeof value !== "object") {
    return false;
  }
  const message = value as CompleteRequest;
  return message.type === COMPLETE && message.model === "gpt" && typeof message.text === "string";
}
