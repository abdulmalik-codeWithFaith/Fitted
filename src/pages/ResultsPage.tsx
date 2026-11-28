import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loadPendingRequest } from "../lib/storage";

// Placeholder. The results page (CV, PDF download, cover letter, history) replaces this.
export default function ResultsPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/signin" replace />;
  const pending = loadPendingRequest();

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name}</h1>
      <p className="mt-3 text-ink/70">
        {pending
          ? `Your request for "${pending.form.targetRole}" is saved. The results page goes here, and it's where the CV gets built.`
          : "The results page goes here."}
      </p>
      <button
        type="button"
        onClick={() => {
          signOut();
          navigate("/", { replace: true });
        }}
        className="mt-8 w-fit rounded-full border-2 border-ink px-6 py-2.5 font-semibold transition-colors hover:bg-ink hover:text-paper"
      >
        Sign out
      </button>
    </main>
  );
}