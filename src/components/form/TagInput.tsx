import { useId, useState } from "react";
import { X } from "lucide-react";

interface TagInputProps {
  label: string;
  hint?: string;
  values: string[];
  onChange: (values: string[]) => void;
  error?: string;
  placeholder?: string;
}

/** Type a skill and press Enter or comma to add it as a chip. */
export default function TagInput({ label, hint, values, onChange, error, placeholder }: TagInputProps) {
  const id = useId();
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const parts = raw
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const next = [...values];
    for (const part of parts) {
      if (!next.some((v) => v.toLowerCase() === part.toLowerCase())) next.push(part);
    }
    onChange(next);
    setDraft("");
  };

  const describedBy =
    [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-sm text-ink/65">
          {hint}
        </p>
      )}

      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={draft}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(e) => {
            const v = e.target.value;
            if (v.includes(",")) add(v);
            else setDraft(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(draft);
            } else if (e.key === "Backspace" && !draft && values.length > 0) {
              onChange(values.slice(0, -1));
            }
          }}
          onBlur={() => add(draft)}
          className={`w-full rounded-lg border-2 bg-paper px-4 py-3 text-base placeholder:text-ink/40 transition-colors focus:border-pen ${
            error ? "border-red-600" : "border-ink/15"
          }`}
        />
        <button
          type="button"
          onClick={() => add(draft)}
          className="shrink-0 rounded-lg border-2 border-ink px-5 font-semibold transition-colors hover:bg-ink hover:text-paper"
        >
          Add
        </button>
      </div>

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {values.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Added skills">
          {values.map((value) => (
            <li
              key={value}
              className="flex items-center gap-1 rounded-full bg-slip py-1 pl-3.5 pr-1.5 text-sm font-medium"
            >
              {value}
              <button
                type="button"
                aria-label={`Remove ${value}`}
                onClick={() => onChange(values.filter((v) => v !== value))}
                className="rounded-full p-1 text-ink/60 transition-colors hover:bg-ink hover:text-paper"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}