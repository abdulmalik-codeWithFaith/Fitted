const steps = [
  {
    title: "Pick a starting point",
    body: "Answer a few questions to build a CV from scratch, or upload the PDF you already have.",
  },
  {
    title: "Paste the job",
    body: "Add the job description and tell us what to improve. Tick the box if you want a cover letter too.",
  },
  {
    title: "Sign in and download",
    body: "See your CV, download it as a PDF and copy your cover letter. Past versions are saved in your history.",
  },
];

export default function HowItWorks() {
  return (
    <section className="border-t border-ink/15 bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="max-w-[20ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          From blank page to application in three steps
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-ink pt-4">
              <span className="font-serif text-3xl text-pen">{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 max-w-[38ch] leading-relaxed text-ink/75">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}