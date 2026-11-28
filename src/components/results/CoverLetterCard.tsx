import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure pages: fall back to a hidden textarea.
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function CoverLetterCard({ letter }: { letter: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(letter);
    setStatus(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <section aria-labelledby="cover-letter-heading" className="mt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="cover-letter-heading" className="text-2xl font-bold tracking-tight">
          Cover letter
        </h2>
        <button
          type="button"
          onClick={onCopy}
          className="flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
        >
          {status === "copied" ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          {status === "copied" ? "Copied" : "Copy cover letter"}
        </button>
      </div>

      <p role="status" className="mt-2 min-h-[1.25rem] text-sm font-medium text-red-700">
        {status === "failed" && "We couldn't copy it. Select the text and copy it yourself."}
      </p>

      <div className="mt-2 whitespace-pre-line rounded-sm bg-paper px-6 py-8 font-serif text-[15px] leading-[1.7] shadow-[0_18px_40px_-22px_rgba(22,33,62,0.4)] sm:px-12 sm:py-10">
        {letter}
      </div>
    </section>
  );
}