export function isExtensionDead(error: unknown): boolean {
  const text = error instanceof Error ? error.message : String(error);
  return /extension context invalidated/i.test(text);
}

export function deadExtensionMessage(): string {
  return "Reload this tab (extension was updated).";
}
