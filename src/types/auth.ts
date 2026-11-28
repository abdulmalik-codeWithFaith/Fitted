/** The signed-in user, as kept in the session. Never includes the password. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

/** An account as saved in browser storage. */
export interface StoredUser extends SessionUser {
  passwordHash: string;
  salt: string;
  createdAt: number;
}

export type AuthResult =
  | { ok: true }
  | { ok: false; error: string; field?: "name" | "email" | "password" };