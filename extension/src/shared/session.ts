import { DEFAULT_MODEL, type ModelId } from "./models.js";

let current: ModelId = DEFAULT_MODEL;

export function getSessionModel(): ModelId {
  return current;
}

export function setSessionModel(id: ModelId): void {
  current = id;
}
