import { GenerateCvForm, PendingRequest } from "../types/cv";

const DRAFT_KEY = "fitted.generateDraft";
const PENDING_KEY = "fitted.pendingRequest";

// Browser storage can throw (private windows, blocked site data), so every
// read and write is wrapped and the app works without it.
export function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeJson(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* nothing to do */
  }
}

export const loadDraft = () => readJson<Partial<GenerateCvForm>>(DRAFT_KEY);
export const saveDraft = (form: GenerateCvForm) => writeJson(DRAFT_KEY, form);
export const clearDraft = () => removeKey(DRAFT_KEY);

export const loadPendingRequest = () => readJson<PendingRequest>(PENDING_KEY);
export const savePendingRequest = (request: PendingRequest) => writeJson(PENDING_KEY, request);
export const clearPendingRequest = () => removeKey(PENDING_KEY);