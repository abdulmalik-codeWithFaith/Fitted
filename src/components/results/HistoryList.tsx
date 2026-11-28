import { Link } from "react-router-dom";
import { HistoryEntry } from "../../types/result";

const formatDate = (ms: number) =>
  new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });

export default function HistoryList({
  entries,
  currentId,
}: {
  entries: HistoryEntry[];
  currentId?: string;
}) {
  return (
    <nav aria-labelledby="history-heading">
      <h2 id="history-heading" className="text-lg font-bold tracking-tight">
        History
      </h2>

      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-ink/65">Your past CVs will appear here.</p>
      ) : (
        <ul className="mt-3 space-y-1">
          {entries.map((entry) => {
            const current = entry.id === currentId;
            return (
              <li key={entry.id}>
                <Link
                  to={`/results/${entry.id}`}
                  state={{ entry }}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2.5 transition-colors ${
                    current ? "bg-paper shadow-sm" : "hover:bg-paper/70"
                  }`}
                >
                  <span className="block font-semibold">
                    <span className={current ? "mark" : ""}>{entry.title}</span>
                  </span>
                  <span className="mt-0.5 block text-sm text-ink/65">
                    {formatDate(entry.createdAt)}
                    {entry.mode === "update" ? ", updated CV" : ""}
                    {entry.wantsCoverLetter ? ", with cover letter" : ""}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}