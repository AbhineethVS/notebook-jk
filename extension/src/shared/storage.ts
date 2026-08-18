import { DEFAULT_MODEL, isModelId, type ModelId } from "./models.js";

const API_KEY = "notebookJk.apiKey";
const MODEL = "notebookJk.model";

export async function getApiKey(): Promise<string> {
  const stored = await chrome.storage.local.get(API_KEY);
  const value = stored[API_KEY];
  return typeof value === "string" ? value : "";
}

export async function setApiKey(value: string): Promise<void> {
  await chrome.storage.local.set({ [API_KEY]: value.trim() });
}

export async function getSelectedModel(): Promise<ModelId> {
  const stored = await chrome.storage.local.get(MODEL);
  return isModelId(stored[MODEL]) ? stored[MODEL] : DEFAULT_MODEL;
}

export async function setSelectedModel(value: ModelId): Promise<void> {
  await chrome.storage.local.set({ [MODEL]: value });
}
