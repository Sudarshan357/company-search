/** The companies someone bookmarked. Only their numbers are kept, and only in this browser. */
const SAVED_KEY = "saved-companies";
const NONE: string[] = [];

/** Newest first. Null until it has been read. */
let saved: string[] | null = null;
const listeners = new Set<() => void>();

function read(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
    // Anyone can edit what is stored, so anything that isn't a company number is dropped.
    if (!Array.isArray(stored)) return NONE;
    return [...new Set(stored.filter((n) => typeof n === "string" && /^[A-Z0-9]{21}$/.test(n)))];
  } catch {
    return NONE;
  }
}

/** False when the browser couldn't store it, because storage is blocked or full. Nothing changes then. */
function change(next: string[]): boolean {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  saved = next;
  for (const listener of listeners) listener();
  return true;
}

function onOtherTab(e: StorageEvent) {
  if (e.key !== SAVED_KEY && e.key !== null) return; // The key is null when everything was cleared.
  saved = read();
  for (const listener of listeners) listener();
}

export function subscribeToSaved(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onOtherTab);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onOtherTab);
  };
}

export const SAVE_FAILED = "Couldn’t save on this device.";

export const getSaved = () => (saved ??= read());

export const clearSaved = () => change([]);
export const removeSaved = (number: string) => change(getSaved().filter((n) => n !== number));

/** Goes to the top of the list. */
export const addSaved = (number: string) => change([number, ...getSaved().filter((n) => n !== number)]);
