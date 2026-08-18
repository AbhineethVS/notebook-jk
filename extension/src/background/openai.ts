import { getApiKey } from "../shared/storage.js";
import { GPT_API_MODEL } from "../shared/models.js";
import type { CompleteResponse } from "../shared/messages.js";

type OpenAIChatResponse = {
  choices?: Array<{ message?: { content?: string | null } }>;
  error?: { message?: string };
};

export async function completeGpt(prompt: string): Promise<CompleteResponse> {
  const key = await getApiKey();
  if (!key) {
    return { ok: false, error: "No OpenAI key. Save one in Notebook JK options." };
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: GPT_API_MODEL,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  let payload: OpenAIChatResponse = {};
  try {
    payload = (await response.json()) as OpenAIChatResponse;
  } catch {
    return { ok: false, error: `OpenAI returned ${response.status}` };
  }

  if (!response.ok) {
    return { ok: false, error: payload.error?.message ?? `OpenAI returned ${response.status}` };
  }

  const text = payload.choices?.[0]?.message?.content?.trim();
  if (!text) {
    return { ok: false, error: "OpenAI returned an empty reply." };
  }
  return { ok: true, text };
}
