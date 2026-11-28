import { PendingRequest } from "../types/cv";
import { GeneratedResult } from "../types/result";
import { generateCv } from "./gemini";

// React's development mode runs effects twice. Keeping the in-flight request
// here, keyed by the request, means one submit makes one Gemini call.
const inflight = new Map<number, Promise<GeneratedResult>>();

export function runGeneration(pending: PendingRequest): Promise<GeneratedResult> {
  const existing = inflight.get(pending.createdAt);
  if (existing) return existing;

  const promise = generateCv(pending).catch((err) => {
    inflight.delete(pending.createdAt); // let "Try again" start a fresh call
    throw err;
  });
  inflight.set(pending.createdAt, promise);
  return promise;
}