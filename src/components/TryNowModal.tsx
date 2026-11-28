import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FilePlus2, FileUp, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface TryNowModalProps {
  open: boolean;
  onClose: () => void;
}

const options = [
  {
    to: "/generate",
    icon: FilePlus2,
    title: "Generate a new CV",
    body: "Answer a few questions and we'll write your CV from scratch.",
  },
  {
    to: "/update",
    icon: FileUp,
    title: "Update an existing CV",
    body: "Upload your PDF and a job description. We'll tailor it to the role.",
  },
];

export default function TryNowModal({ open, onClose }: TryNowModalProps) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? []);
    // Move focus to the first option, not the close button.
    (focusables()[1] ?? focusables()[0])?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.15 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="try-now-title"
            className="w-full max-w-xl rounded-2xl bg-paper p-6 shadow-2xl sm:p-8"
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 24 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="try-now-title" className="text-2xl font-bold tracking-tight">
                How do you want to start?
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mr-2 -mt-2 rounded-full p-2 text-ink/60 transition-colors hover:bg-page hover:text-ink"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {options.map(({ to, icon: Icon, title, body }) => (
                <button
                  key={to}
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(to);
                  }}
                  className="group rounded-xl border-2 border-ink/15 p-5 text-left transition-colors hover:border-pen hover:bg-slip"
                >
                  <Icon size={24} className="text-pen" aria-hidden="true" />
                  <span className="mt-4 block text-lg font-semibold tracking-tight">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink/70">{body}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}