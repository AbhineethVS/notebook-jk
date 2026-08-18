export type GptMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_MESSAGES = 20;

let messages: GptMessage[] = [];

export function gptOutgoing(userText: string): GptMessage[] {
  return [...messages, { role: "user", content: userText }];
}

export function recordGptTurn(userText: string, assistantText: string): void {
  messages.push({ role: "user", content: userText }, { role: "assistant", content: assistantText });
  if (messages.length <= MAX_MESSAGES) {
    return;
  }
  messages = messages.slice(-MAX_MESSAGES);
  if (messages[0]?.role === "assistant") {
    messages.shift();
  }
}

export function gptTurnCount(): number {
  return messages.length / 2;
}
