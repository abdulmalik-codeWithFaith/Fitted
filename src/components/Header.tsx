import { APP_NAME } from "../config";

export default function Header({ onTryNow }: { onTryNow: () => void }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
      <a href="/" className="text-lg font-bold tracking-tight">
        {APP_NAME}
      </a>
      <button
        type="button"
        onClick={onTryNow}
        className="rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
      >
        Try Now
      </button>
    </header>
  );
}