import { ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";

interface EntryCardProps {
  title: string;
  onRemove?: () => void;
  removeLabel?: string;
  children: ReactNode;
}

/** One repeatable entry (a school, a job, a project) with an optional remove button. */
export function EntryCard({ title, onRemove, removeLabel = "Remove", children }: EntryCardProps) {
  return (
    <div className="rounded-xl border-2 border-ink/10 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-semibold tracking-tight">{title}</h3>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-ink/65 transition-colors hover:bg-page hover:text-red-700"
          >
            <Trash2 size={16} aria-hidden="true" />
            {removeLabel}
          </button>
        )}
      </div>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-fit items-center gap-2 rounded-full border-2 border-dashed border-ink/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-pen hover:text-pen"
    >
      <Plus size={16} aria-hidden="true" />
      {label}
    </button>
  );
}