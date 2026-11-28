import CvDemo from "./CvDemo";

export default function Hero({ onTryNow }: { onTryNow: () => void }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-16 px-4 pb-24 pt-8 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:pt-14">
      <div>
        <h1 className="max-w-[16ch] text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
          Your CV, rewritten for the job you want.
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink/75">
          Start from scratch or upload the CV you already have. Paste a job description and get a
          CV and cover letter that fit it, using only what's true about you.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={onTryNow}
            className="rounded-full bg-ink px-8 py-4 text-base font-semibold text-paper transition-colors hover:bg-pen"
          >
            Try Now
          </button>
          <p className="text-sm text-ink/65">You sign in only when your results are ready.</p>
        </div>
      </div>

      <CvDemo />
    </section>
  );
}