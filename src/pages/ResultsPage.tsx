import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { Download, Plus } from "lucide-react";
import CoverLetterCard from "../components/results/CoverLetterCard";
import CvPreview from "../components/results/CvPreview";
import GeneratingView from "../components/results/GeneratingView";
import HistoryList from "../components/results/HistoryList";
import { APP_NAME } from "../config";
import { useAuth } from "../context/AuthContext";
import { IS_MOCK_AI } from "../lib/gemini";
import { resetJobFieldsInDraft, uid } from "../lib/generateForm";
import { addHistoryEntry, loadHistory } from "../lib/history";
import { downloadCvPdf } from "../lib/pdf";
import { runGeneration } from "../lib/runGeneration";
import { clearPendingRequest, clearUpdateDraft, loadPendingRequest } from "../lib/storage";
import { PendingRequest } from "../types/cv";
import { HistoryEntry } from "../types/result";

interface ResultsState {
  entry?: HistoryEntry;
  /** False when the result couldn't be saved to history. */
  saved?: boolean;
}

const formatDate = (ms: number) =>
  new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

export default function ResultsPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const state = (location.state as ResultsState | null) ?? null;

  const [pending] = useState<PendingRequest | null>(loadPendingRequest);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfError, setPdfError] = useState(false);

  const userId = user?.id;
  const history = useMemo(() => (userId ? loadHistory(userId) : []), [userId, id]);

  // Build the CV once, right after sign-in, then move to this result's own address.
  useEffect(() => {
    if (!userId || id || !pending) return;
    let cancelled = false;
    setError(null);

    runGeneration(pending)
      .then((result) => {
        if (cancelled) return;
        const entry: HistoryEntry = {
          id: uid(),
          createdAt: Date.now(),
          mode: pending.mode,
          title: result.title,
          wantsCoverLetter: pending.form.wantsCoverLetter,
          cv: result.cv,
          coverLetter: result.coverLetter,
        };
        const saved = addHistoryEntry(userId, entry);
        clearPendingRequest();
        // Keep the person's own details for next time, but start the next job fresh.
        if (pending.mode === "generate") resetJobFieldsInDraft();
        else clearUpdateDraft();
        navigate(`/results/${entry.id}`, { replace: true, state: { entry, saved } });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
      });

    return () => {
      cancelled = true;
    };
  }, [userId, id, pending, attempt, navigate]);

  if (!user) return <Navigate to="/signin" replace />;

  const entry = id
    ? history.find((e) => e.id === id) ?? (state?.entry?.id === id ? state.entry : undefined)
    : undefined;
  // If the result couldn't be saved, still list it so the person can see where they are.
  const listed = entry && !history.some((e) => e.id === entry.id) ? [entry, ...history] : history;

  const startAnother = () => navigate("/", { state: { openChooser: true } });

  const onDownload = async () => {
    if (!entry) return;
    setPdfBusy(true);
    setPdfError(false);
    try {
      await downloadCvPdf(entry.cv);
    } catch {
      setPdfError(true);
    } finally {
      setPdfBusy(false);
    }
  };

  // Visiting /results with nothing to build: show the latest result, or the empty state.
  if (!id && !pending && history[0]) {
    return <Navigate to={`/results/${history[0].id}`} replace />;
  }

  let content;
  if (!id && pending) {
    content = error ? (
      <div role="alert" className="py-10">
        <h1 className="max-w-[20ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          We couldn't build your CV
        </h1>
        <p className="mt-3 max-w-[52ch] text-lg text-ink/75">{error}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setAttempt((a) => a + 1)}
            className="rounded-full bg-ink px-8 py-3.5 font-semibold text-paper transition-colors hover:bg-pen"
          >
            Try again
          </button>
          <Link
            to={pending.mode === "generate" ? "/generate" : "/update"}
            className="font-semibold text-pen underline underline-offset-4"
          >
            {pending.mode === "generate" ? "Edit your answers" : "Back to the form"}
          </Link>
        </div>
      </div>
    ) : (
      <GeneratingView
        title={
          pending.mode === "generate"
            ? `Building your CV for ${pending.form.targetRole}`
            : "Updating your CV"
        }
      />
    );
  } else if (!id) {
    content = (
      <div className="py-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">No CVs yet</h1>
        <p className="mt-3 max-w-[46ch] text-lg text-ink/70">
          Create your first CV and it will show up here.
        </p>
        <button
          type="button"
          onClick={startAnother}
          className="mt-8 rounded-full bg-ink px-8 py-3.5 font-semibold text-paper transition-colors hover:bg-pen"
        >
          Create a CV
        </button>
      </div>
    );
  } else if (!entry) {
    content = (
      <div className="py-10">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">We couldn't find that CV</h1>
        <p className="mt-3 max-w-[46ch] text-lg text-ink/70">
          It may have been saved on a different device or account. Pick another from your history, or
          create a new one.
        </p>
        <button
          type="button"
          onClick={startAnother}
          className="mt-8 rounded-full bg-ink px-8 py-3.5 font-semibold text-paper transition-colors hover:bg-pen"
        >
          Create a CV
        </button>
      </div>
    );
  } else {
    content = (
      <>
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Your {entry.mode === "update" ? "updated " : ""}CV for {entry.title}
        </h1>
        <p className="mt-2 text-ink/65">Created {formatDate(entry.createdAt)}</p>

        {IS_MOCK_AI && (
          <p className="mt-4 rounded-lg bg-slip px-4 py-3 text-sm">
            This is sample output. Mock AI mode is on, so Gemini wasn't used. Remove
            REACT_APP_USE_MOCK_AI from your .env file to use Gemini.
          </p>
        )}
        {state?.saved === false && (
          <p role="status" className="mt-4 rounded-lg bg-slip px-4 py-3 text-sm">
            We couldn't save this to your history because browser storage is full or blocked.
            Download your CV now so you don't lose it.
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onDownload}
            disabled={pdfBusy}
            className="flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition-colors hover:bg-pen disabled:opacity-60"
          >
            <Download size={18} aria-hidden="true" />
            {pdfBusy ? "Preparing PDF" : "Download PDF"}
          </button>
          <button
            type="button"
            onClick={startAnother}
            className="flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            <Plus size={18} aria-hidden="true" />
            Create another CV
          </button>
        </div>
        {pdfError && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-700">
            We couldn't create the PDF. Try again.
          </p>
        )}

        <div className="mt-8">
          <CvPreview cv={entry.cv} />
        </div>

        {entry.coverLetter && <CoverLetterCard letter={entry.coverLetter} />}
      </>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" className="text-lg font-bold tracking-tight">
          {APP_NAME}
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <span className="hidden text-ink/70 sm:inline">{user.name}</span>
          <button
            type="button"
            onClick={() => {
              signOut();
              navigate("/", { replace: true });
            }}
            className="rounded-full border-2 border-ink px-4 py-1.5 font-semibold transition-colors hover:bg-ink hover:text-paper"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* The history comes last in the page, so it sits at the bottom on phones and moves to a left sidebar on wide screens. */}
      <div className="mx-auto grid max-w-6xl gap-14 px-4 pb-24 pt-4 sm:px-6 lg:grid-cols-[260px_1fr] lg:gap-12">
        <main className="min-w-0 lg:order-2">{content}</main>
        <aside className="lg:order-1 lg:pt-2">
          <HistoryList entries={listed} currentId={id} />
        </aside>
      </div>
    </div>
  );
}