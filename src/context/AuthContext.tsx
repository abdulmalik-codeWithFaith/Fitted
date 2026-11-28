import { ReactNode, createContext, useCallback, useContext, useMemo, useState } from "react";
import { getSession, signInUser, signOutUser, signUpUser } from "../lib/auth";
import { AuthResult, SessionUser } from "../types/auth";

interface AuthValue {
  user: SessionUser | null;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(getSession);

  const signUp = useCallback<AuthValue["signUp"]>(async (name, email, password) => {
    const result = await signUpUser(name, email, password);
    if (result.ok && result.user) setUser(result.user);
    return result;
  }, []);

  const signIn = useCallback<AuthValue["signIn"]>(async (email, password) => {
    const result = await signInUser(email, password);
    if (result.ok && result.user) setUser(result.user);
    return result;
  }, []);

  const signOut = useCallback(() => {
    signOutUser();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, signUp, signIn, signOut }), [user, signUp, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>.");
  return ctx;
}