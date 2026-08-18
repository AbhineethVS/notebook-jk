export type ModelId = "gemini" | "gpt";

export const MODELS = [
  { id: "gemini", label: "Gemini" },
  { id: "gpt", label: "GPT" },
] as const;

export const DEFAULT_MODEL: ModelId = "gemini";
export const GPT_API_MODEL = "gpt-4o-mini";

export function isModelId(value: unknown): value is ModelId {
  return value === "gemini" || value === "gpt";
}
