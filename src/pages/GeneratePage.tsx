import { ComponentType, FormEvent, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import {
  AboutStep,
  EducationStep,
  ExperienceStep,
  ExtrasStep,
  JobStep,
  SkillsStep,
  StepProps,
} from "../components/generate/Steps";
import { APP_NAME } from "../config";
import {
  LAST_STEP,
  STEPS,
  cleanForm,
  loadInitialForm,
  validateAll,
  validateStep,
} from "../lib/generateForm";
import { saveDraft, savePendingRequest } from "../lib/storage";
import { FormErrors, GenerateCvForm, PendingRequest } from "../types/cv";

const COPY = [
  { title: "Tell us about you", lead: "This goes at the top of your CV." },
  { title: "Where did you study?", lead: "Start with your most recent school or course." },
  {
    title: "Where have you worked?",
    lead: "Internships, volunteering and part-time jobs all count. No experience yet? Skip ahead.",
  },
  { title: "What are you good at?", lead: "We'll pick the ones that matter most for the job." },
  { title: "Anything else worth showing?", lead: "Everything on this page is optional." },
  { title: "What job are you aiming for?", lead: "This is the last step." },
];

const STEP_COMPONENTS: Array<ComponentType<StepProps>> = [
  AboutStep,
  EducationStep,
  ExperienceStep,
  SkillsStep,
  ExtrasStep,
  JobStep,
];

function focusFirstError() {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}

export default function GeneratePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<GenerateCvForm>(loadInitialForm);
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [errors, setErrors] = useState<FormErrors>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Save the draft shortly after the user stops typing.
  useEffect(() => {
    const timer = setTimeout(() => saveDraft(form), 400);
    return () => clearTimeout(timer);
  }, [form]);

  // Once errors are showing, clear each one as soon as its field is fixed.
  // Only messages already on screen are rechecked, so untouched fields stay quiet.
  useEffect(() => {
    setErrors((prev) => {
      const keys = Object.keys(prev);
      if (keys.length === 0) return prev;
      const current = validateStep(step, form);
      const next: FormErrors = {};
      for (const key of keys) if (current[key]) next[key] = current[key];
      return Object.keys(next).length === keys.length ? prev : next;
    });
  }, [form, step]);

  // On a new step, scroll up and move focus to its heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [step]);

  const goNext = () => {
    const found = validateStep(step, form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError();
      return;
    }
    setErrors({});
    const next = step + 1;
    setStep(next);
    setFurthest((f) => Math.max(f, next));
  };

  const goTo = (index: number) => {
    if (index > furthest) return;
    setErrors({});
    setStep(index);
  };

  const submit = () => {
    const problem = validateAll(form);
    if (problem) {
      setStep(problem.step);
      setErrors(problem.errors);
      focusFirstError();
      return;
    }
    const pending: PendingRequest = { mode: "generate", form: cleanForm(form), createdAt: Date.now() };
    // The sign-in page also gets it through router state, in case storage is blocked.
    savePendingRequest(pending);
    navigate("/signin", { state: { pending } });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step === LAST_STEP) submit();
    else goNext();
  };

  const StepComponent = STEP_COMPONENTS[step];

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <Link to="/" className="text-lg font-bold tracking-tight">
          {APP_NAME}
        </Link>
        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm font-medium text-ink/70 transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to home
        </Link>
      </header>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 pb-24 pt-4 sm:px-6 lg:grid-cols-[210px_1fr] lg:gap-14">
        {/* Progress: a list on wide screens, a bar on narrow ones. */}
        <nav aria-label="Progress" className="lg:pt-2">
          <div className="lg:hidden">
            <p className="text-sm font-medium text-ink/70">
              Step {step + 1} of {STEPS.length}: {STEPS[step].label}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-pen transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              />
            </div>
          </div>

          <ol className="hidden space-y-1 lg:block">
            {STEPS.map((s, i) => {
              const done = i < step || (i < furthest && i !== step);
              const current = i === step;
              const reachable = i <= furthest;
              return (
                <li key={s.label}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    disabled={!reachable}
                    aria-current={current ? "step" : undefined}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left disabled:cursor-default"
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        current
                          ? "bg-ink text-paper"
                          : done
                          ? "bg-pen text-paper"
                          : "border-2 border-ink/20 text-ink/50"
                      }`}
                    >
                      {done && !current ? <Check size={14} aria-hidden="true" /> : i + 1}
                    </span>
                    <span
                      className={`text-sm ${
                        current ? "font-semibold" : reachable ? "font-medium text-ink/80" : "text-ink/50"
                      }`}
                    >
                      <span className={current ? "mark" : ""}>{s.label}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <form onSubmit={onSubmit} noValidate>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-3xl font-bold leading-tight tracking-tight focus:outline-none sm:text-4xl"
          >
            {COPY[step].title}
          </h1>
          <p className="mt-2 max-w-[52ch] text-lg text-ink/70">{COPY[step].lead}</p>

          <div className="mt-8 rounded-2xl bg-paper p-5 shadow-[0_10px_30px_-18px_rgba(22,33,62,0.3)] sm:p-8">
            <StepComponent form={form} setForm={setForm} errors={errors} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {step > 0 && (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="rounded-full border-2 border-ink px-7 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-paper"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              className="rounded-full bg-ink px-8 py-3.5 font-semibold text-paper transition-colors hover:bg-pen"
            >
              {step === LAST_STEP ? "Generate CV" : "Next"}
            </button>
            {step === LAST_STEP && (
              <p className="text-sm text-ink/65">You'll sign in next to see your CV.</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}