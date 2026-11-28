import { GenerateCvForm, PendingRequest } from "../types/cv";

const DRAFT_KEY = "fitted.generateDraft";
const UPDATE_DRAFT_KEY = "fitted.updateDraft";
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

/** What the "Update an existing CV" form remembers. The uploaded file itself can't be kept. */
export interface UpdateDraft {
  jobDescription: string;
  instructions: string;
  wantsCoverLetter: boolean;
}
export const loadUpdateDraft = () => readJson<Partial<UpdateDraft>>(UPDATE_DRAFT_KEY);
export const saveUpdateDraft = (draft: UpdateDraft) => writeJson(UPDATE_DRAFT_KEY, draft);
export const clearUpdateDraft = () => removeKey(UPDATE_DRAFT_KEY);

// The pending request is also held in memory. An uploaded PDF can be too big for
// localStorage, and the memory copy still carries it through sign-in.
let memoryPending: PendingRequest | null = null;

export const loadPendingRequest = (): PendingRequest | null =>
  memoryPending ?? readJson<PendingRequest>(PENDING_KEY);

export const savePendingRequest = (request: PendingRequest): boolean => {
  memoryPending = request;
  return writeJson(PENDING_KEY, request);
};

export const clearPendingRequest = () => {
  memoryPending = null;
  removeKey(PENDING_KEY);
};