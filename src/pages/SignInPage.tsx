import { FormEvent, useMemo, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PasswordField, TextField } from "../components/form/Field";
import { APP_NAME } from "../config";
import { useAuth } from "../context/AuthContext";
import { loadPendingRequest } from "../lib/storage";
import { PendingRequest } from "../types/cv";

type Mode = "signup" | "signin";
type Errors = Partial<Record<"name" | "email" | "password" | "form", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function focusFirstError() {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}

export default function SignInPage() {
  const { user, signIn, signUp } = useAuth();
  const location = useLocation();

  // The request arrives in router state, with browser storage as a fallback.
  const pending = useMemo<PendingRequest | null>(
    () => (location.state as { pending?: PendingRequest } | null)?.pending ?? loadPendingRequest(),
    [location.state]
  );

  const [mode, setMode] = useState<Mode>("signup");
  // A new CV already has the person's details. An uploaded CV doesn't, so those stay blank.
  const [name, setName] = useState(pending?.mode === "generate" ? pending.form.fullName : "");
  const [email, setEmail] = useState(pending?.mode === "generate" ? pending.form.email : "");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  // Nothing to sign in for, so go home. Already signed in, so go straight on.
  if (!pending) return <Navigate to="/" replace />;
  if (user) return <Navigate to="/results" replace />;

  const switchMode = (next: Mode) => {
    if (next === mode) return;
    setMode(next);
    setPassword("");
    setErrors({});
  };

  const validate = (): Errors => {
    const found: Errors = {};
    if (mode === "signup" && !name.trim()) found.name = "Enter your name.";
    if (!email.trim()) found.email = "Enter your email address.";
    else if (!EMAIL.test(email.trim()))
      found.email = "Enter a valid email address, like name@example.com.";
    if (!password) found.password = "Enter your password.";
    else if (mode === "signup" && password.length < 8)
      found.password = "That's too short. Add a few more characters.";
    return found;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError();
      return;
    }

    setSubmitting(true);
    const result =
      mode === "signup" ? await signUp(name, email, password) : await signIn(email, password);
    setSubmitting(false);

    // On success the provider sets the user and this page redirects on re-render.
    if (!result.ok) {
      setErrors(result.field ? { [result.field]: result.error } : { form: result.error });
      focusFirstError();
    }
  };

  const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const summary =
    pending.mode === "generate"
      ? [
          { label: "Target job", value: pending.form.targetRole },
          { label: "Cover letter", value: pending.form.wantsCoverLetter ? "Included" : "Not included" },
          {
            label: "From your answers",
            value: [
              plural(pending.form.education.length, "school", "schools"),
              plural(pending.form.experience.length, "job", "jobs"),
              plural(pending.form.skills.length, "skill", "skills"),
            ].join(", "),
          },
        ]
      : [
          { label: "Your CV", value: pending.form.fileName },
          {
            label: "Job description",
            value: plural(wordCount(pending.form.jobDescription), "word", "words"),
          },
          { label: "Cover letter", value: pending.form.wantsCoverLetter ? "Included" : "Not included" },
        ];

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" className="text-lg font-bold tracking-tight">
          {APP_NAME}
        </Link>
        <Link
          to={pending.mode === "generate" ? "/generate" : "/update"}
          className="flex items-center gap-1.5 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {pending.mode === "generate" ? "Edit your answers" : "Back to the form"}
        </Link>
      </header>

      <main className="mx-auto grid max-w-5xl gap-12 px-4 pb-24 pt-6 sm:px-6 lg:grid-cols-[1fr_440px] lg:gap-16 lg:pt-12">
        <div>
          <h1 className="max-w-[14ch] text-4xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-5xl">
            Sign in to see your CV.
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-ink/75">
            {pending.mode === "generate"
              ? "Your answers are saved on this device. Create an account or sign in and we'll build your CV."
              : "Your CV and job description are ready. Create an account or sign in and we'll update your CV."}
          </p>

          <dl className="mt-10 space-y-5">
            {summary.map((item) => (
              <div key={item.label} className="border-l-4 border-highlighter pl-5">
                <dt className="text-sm text-ink/65">{item.label}</dt>
                <dd className="mt-0.5 text-lg font-semibold tracking-tight">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="self-start rounded-2xl bg-paper p-6 shadow-[0_10px_30px_-18px_rgba(22,33,62,0.3)] sm:p-8">
          <div className="grid grid-cols-2 gap-1 rounded-full bg-page p-1" role="group" aria-label="Account">
            {(
              [
                ["signup", "Create account"],
                ["signin", "Sign in"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => switchMode(value)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                  mode === value ? "bg-ink text-paper" : "text-ink/70 hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5">
            {errors.form && (
              <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {errors.form}
              </p>
            )}

            {mode === "signup" && (
              <TextField
                label="Name"
                value={name}
                onChange={(v) => {
                  setName(v);
                  setErrors((er) => ({ ...er, name: undefined }));
                }}
                error={errors.name}
                autoComplete="name"
              />
            )}
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(v) => {
                setEmail(v);
                setErrors((er) => ({ ...er, email: undefined, form: undefined }));
              }}
              error={errors.email}
              autoComplete="email"
            />
            <PasswordField
              label="Password"
              value={password}
              onChange={(v) => {
                setPassword(v);
                setErrors((er) => ({ ...er, password: undefined, form: undefined }));
              }}
              error={errors.password}
              hint={mode === "signup" ? "Use at least 8 characters." : undefined}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
            />

            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-ink px-8 py-3.5 font-semibold text-paper transition-colors hover:bg-pen disabled:opacity-60"
            >
              {submitting ? "Please wait" : mode === "signup" ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="mt-5 text-sm text-ink/60">
            This is a prototype. Accounts are stored in this browser only.
          </p>
        </div>
      </main>
    </div>
  );
}