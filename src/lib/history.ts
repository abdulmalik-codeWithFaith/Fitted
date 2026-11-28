import { HistoryEntry } from "../types/result";
import { readJson, writeJson } from "./storage";

const MAX_ENTRIES = 25;
const key = (userId: string) => `fitted.history.${userId}`;

/** The user's saved results, newest first. */
export function loadHistory(userId: string): HistoryEntry[] {
  const list = readJson<HistoryEntry[]>(key(userId));
  if (!Array.isArray(list)) return [];
  return list
    .filter((e) => e && typeof e.id === "string" && e.cv)
    .sort((a, b) => b.createdAt - a.createdAt);
}

/** Saves a result to the front of the history. Returns false if browser storage refused it. */
export function addHistoryEntry(userId: string, entry: HistoryEntry): boolean {
  const existing = loadHistory(userId);
  // If storage is full, retry with fewer old entries before giving up.
  for (const keep of [MAX_ENTRIES - 1, 10, 3, 0]) {
    if (writeJson(key(userId), [entry, ...existing.slice(0, keep)])) return true;
  }
  return false;
}