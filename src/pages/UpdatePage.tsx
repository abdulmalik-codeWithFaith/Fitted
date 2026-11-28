import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import FileDrop from "../components/form/FileDrop";
import { CheckboxField, TextAreaField } from "../components/form/Field";
import { APP_NAME } from "../config";
import { PickedPdf, readPdf } from "../lib/pdfFile";
import { loadUpdateDraft, saveUpdateDraft, savePendingRequest } from "../lib/storage";
import { PendingRequest } from "../types/cv";

type Errors = Partial<Record<"file" | "jobDescription", string>>;

function focusFirstError() {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}

export default function UpdatePage() {
  const navigate = useNavigate();
  const [draft] = useState(loadUpdateDraft);

  const [pdf, setPdf] = useState<PickedPdf | null>(null);
  const [reading, setReading] = useState(false);
  const [jobDescription, setJobDescription] = useState(draft?.jobDescription ?? "");
  const [instructions, setInstructions] = useState(draft?.instructions ?? "");
  const [wantsCoverLetter, setWantsCoverLetter] = useState(draft?.wantsCoverLetter ?? false);
  const [errors, setErrors] = useState<Errors>({});

  // Remember the text fields. The PDF itself can't be kept, so it has to be chosen again.
  useEffect(() => {
    const timer = setTimeout(
      () => saveUpdateDraft({ jobDescription, instructions, wantsCoverLetter }),
      400
    );
    return () => clearTimeout(timer);
  }, [jobDescription, instructions, wantsCoverLetter]);

  const onFile = async (file: File) => {
    setReading(true);
    setErrors((e) => ({ ...e, file: undefined }));
    try {
      const result = await readPdf(file);
      if ("error" in result) {
        setPdf(null);
        setErrors((e) => ({ ...e, file: result.error }));
        focusFirstError();
      } else {
        setPdf(result.pdf);
      }
    } catch {
      setPdf(null);
      setErrors((e) => ({ ...e, file: "We couldn't read that file. Try choosing it again." }));
      focusFirstError();
    } finally {
      setReading(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (reading) return;

    const found: Errors = {};
    if (!pdf) found.file = "Choose your CV as a PDF.";
    if (!jobDescription.trim()) found.jobDescription = "Paste the job description.";
    if (!pdf || Object.keys(found).length > 0) {
      setErrors(found);
      focusFirstError();
      return;
    }

    const pending: PendingRequest = {
      mode: "update",
      createdAt: Date.now(),
      form: {
        fileName: pdf.name,
        pdfBase64: pdf.base64,
        jobDescription: jobDescription.trim(),
        instructions: instructions.trim(),
        wantsCoverLetter,
      },
    };
    // The request is also held in memory, so a PDF too big for storage still reaches the sign-in step.
    savePendingRequest(pending);
    navigate("/signin", { state: { pending } });
  };

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5 sm:px-6">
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

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-4 sm:px-6">
        <h1 className="max-w-[18ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Update your CV for a job
        </h1>
        <p className="mt-2 max-w-[52ch] text-lg text-ink/70">
          Upload your CV and paste the job description. We'll reword and reorder it to fit, using only
          what's already in your CV.
        </p>

        <form onSubmit={onSubmit} noValidate>
          <div className="mt-8 grid gap-7 rounded-2xl bg-paper p-5 shadow-[0_10px_30px_-18px_rgba(22,33,62,0.3)] sm:p-8">
            <FileDrop
              label="Your CV"
              file={pdf}
              busy={reading}
              error={errors.file}
              onFile={onFile}
              onRemove={() => setPdf(null)}
            />

            <TextAreaField
              label="Job description"
              rows={9}
              value={jobDescription}
              onChange={(v) => {
                setJobDescription(v);
                setErrors((er) => ({ ...er, jobDescription: undefined }));
              }}
              error={errors.jobDescription}
              hint="Paste the job post, including the requirements."
            />

            <TextAreaField
              label="What should we improve?"
              optional
              rows={4}
              value={instructions}
              onChange={setInstructions}
              hint="For example: keep it to one page, lead with my projects, make the summary shorter."
            />

            <CheckboxField
              label="Write a cover letter too"
              hint="A letter for this job, ready to copy."
              checked={wantsCoverLetter}
              onChange={setWantsCoverLetter}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={reading}
              className="rounded-full bg-ink px-8 py-3.5 font-semibold text-paper transition-colors hover:bg-pen disabled:opacity-60"
            >
              Update CV
            </button>
            <p className="text-sm text-ink/65">You'll sign in next to see your CV.</p>
          </div>
        </form>
      </main>
    </div>
  );
}