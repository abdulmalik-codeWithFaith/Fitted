import { Link } from "react-router-dom";

function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 text-ink/70">{note}</p>
      <Link to="/" className="mt-8 w-fit font-medium text-pen underline underline-offset-4">
        Back to home
      </Link>
    </main>
  );
}

export function UpdatePage() {
  return (
    <Placeholder
      title="Update an existing CV"
      note="The upload and job description form goes here. It's the next page to build."
    />
  );
}