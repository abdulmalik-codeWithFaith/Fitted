import { useId, useState } from "react";
import { FileText, FileUp, X } from "lucide-react";
import { MAX_PDF_BYTES, PickedPdf, formatSize } from "../../lib/pdfFile";

interface FileDropProps {
  label: string;
  file: PickedPdf | null;
  onFile: (file: File) => void;
  onRemove: () => void;
  error?: string;
  busy?: boolean;
}

/** Choose a PDF with the file picker or drag it onto the box. */
export default function FileDrop({ label, file, onFile, onRemove, error, busy }: FileDropProps) {
  const id = useId();
  const [dragging, setDragging] = useState(false);

  const pick = (files: FileList | null) => {
    const picked = files?.[0];
    if (picked) onFile(picked);
  };

  const idle = file ? "Replace your CV" : "Choose your CV";

  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          pick(e.dataTransfer.files);
        }}
      >
        <input
          id={id}
          type="file"
          accept="application/pdf,.pdf"
          className="peer sr-only"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : `${id}-hint`}
          onChange={(e) => {
            pick(e.target.files);
            e.target.value = ""; // lets the same file be chosen again
          }}
        />
        <label
          htmlFor={id}
          className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-6 py-9 text-center transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pen ${
            error
              ? "border-red-600"
              : dragging
              ? "border-pen bg-slip"
              : "border-ink/25 hover:border-pen hover:bg-slip/60"
          }`}
        >
          <FileUp size={26} className="text-pen" aria-hidden="true" />
          <span className="font-semibold">{busy ? "Reading your CV" : idle}</span>
          <span id={`${id}-hint`} className="text-sm text-ink/65">
            PDF, up to {MAX_PDF_BYTES / (1024 * 1024)} MB. Or drag it here.
          </span>
        </label>
      </div>

      {file && (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-slip px-4 py-3">
          <span className="flex min-w-0 items-center gap-2 font-medium">
            <FileText size={18} className="shrink-0 text-pen" aria-hidden="true" />
            <span className="truncate">{file.name}</span>
            <span className="shrink-0 text-sm font-normal text-ink/60">{formatSize(file.size)}</span>
          </span>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${file.name}`}
            className="shrink-0 rounded-full p-1.5 text-ink/60 transition-colors hover:bg-ink hover:text-paper"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}