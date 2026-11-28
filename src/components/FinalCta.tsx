import { APP_NAME } from "../config";

export default function FinalCta({ onTryNow }: { onTryNow: () => void }) {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-20 sm:px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[18ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Found a job you want? Paste it in.
          </h2>
          <button
            type="button"
            onClick={onTryNow}
            className="rounded-full bg-highlighter px-8 py-4 text-base font-semibold text-ink transition-colors hover:bg-paper"
          >
            Try Now
          </button>
        </div>
      </section>
      <footer className="bg-ink text-sm text-paper/60">
        <div className="mx-auto max-w-6xl border-t border-paper/15 px-4 py-6 sm:px-6">
          {APP_NAME} is a prototype. Your history is stored in this browser only.
        </div>
      </footer>
    </>
  );
}