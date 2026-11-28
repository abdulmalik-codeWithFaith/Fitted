import { AuthResult, SessionUser, StoredUser } from "../types/auth";
import { readJson, removeKey, writeJson } from "./storage";
import { uid } from "./generateForm";

// PROTOTYPE ONLY. Accounts live in this browser's localStorage, so this is a
// stand-in for a real backend. Replace this file when you add one.
const USERS_KEY = "fitted.users";
const SESSION_KEY = "fitted.session";

const normaliseEmail = (email: string) => email.trim().toLowerCase();

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

/** Salted SHA-256 so passwords aren't saved as plain text. Not a substitute for real auth. */
async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(salt + password);
  if (window.crypto?.subtle) {
    return toHex(await window.crypto.subtle.digest("SHA-256", data));
  }
  // SubtleCrypto only exists on https and localhost.
  return `b64:${window.btoa(String.fromCharCode(...Array.from(data)))}`;
}

const readUsers = () => readJson<StoredUser[]>(USERS_KEY) ?? [];

const toSession = ({ id, name, email }: StoredUser): SessionUser => ({ id, name, email });

export function getSession(): SessionUser | null {
  const session = readJson<SessionUser>(SESSION_KEY);
  if (!session || typeof session.id !== "string" || typeof session.email !== "string") return null;
  return session;
}

export async function signUpUser(
  name: string,
  email: string,
  password: string
): Promise<AuthResult & { user?: SessionUser }> {
  const users = readUsers();
  const cleanEmail = normaliseEmail(email);
  if (users.some((u) => u.email === cleanEmail)) {
    return {
      ok: false,
      field: "email",
      error: "An account with this email already exists. Sign in instead.",
    };
  }

  const salt = uid();
  const user: StoredUser = {
    id: uid(),
    name: name.trim(),
    email: cleanEmail,
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: Date.now(),
  };

  if (!writeJson(USERS_KEY, [...users, user])) {
    return {
      ok: false,
      error: "We couldn't save your account. Allow site data in your browser settings and try again.",
    };
  }
  const session = toSession(user);
  writeJson(SESSION_KEY, session);
  return { ok: true, user: session };
}

export async function signInUser(
  email: string,
  password: string
): Promise<AuthResult & { user?: SessionUser }> {
  const cleanEmail = normaliseEmail(email);
  const user = readUsers().find((u) => u.email === cleanEmail);
  const matches = user ? (await hashPassword(password, user.salt)) === user.passwordHash : false;

  if (!user || !matches) {
    return {
      ok: false,
      error: "That email and password don't match an account. Check them, or create an account.",
    };
  }
  const session = toSession(user);
  writeJson(SESSION_KEY, session);
  return { ok: true, user: session };
}

export function signOutUser() {
  removeKey(SESSION_KEY);
}