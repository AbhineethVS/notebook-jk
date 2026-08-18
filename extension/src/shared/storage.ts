import { DEFAULT_MODEL, isModelId, type ModelId } from "./models.js";
import { isExtensionDead } from "./runtime.js";

const API_KEY = "notebookJk.apiKey";
const MODEL = "notebookJk.model";

export async function getApiKey(): Promise<string> {
  try {
    const stored = await chrome.storage.local.get(API_KEY);
    const value = stored[API_KEY];
    return typeof value === "string" ? value : "";
  } catch (error) {
    if (isExtensionDead(error)) {
      return "";
    }
    throw error;
  }
}

export async function setApiKey(value: string): Promise<void> {
  try {
    await chrome.storage.local.set({ [API_KEY]: value.trim() });
  } catch (error) {
    if (isExtensionDead(error)) {
      return;
    }
    throw error;
  }
}

export async function getSelectedModel(): Promise<ModelId> {
  try {
    const stored = await chrome.storage.local.get(MODEL);
    return isModelId(stored[MODEL]) ? stored[MODEL] : DEFAULT_MODEL;
  } catch (error) {
    if (isExtensionDead(error)) {
      return DEFAULT_MODEL;
    }
    throw error;
  }
}

export async function setSelectedModel(value: ModelId): Promise<void> {
  try {
    await chrome.storage.local.set({ [MODEL]: value });
  } catch (error) {
    if (isExtensionDead(error)) {
      return;
    }
    throw error;
  }
}
