const outputs = [
  { title: "A tailored CV", body: "Reworded and reordered to match the job. Download it as a PDF." },
  { title: "A cover letter", body: "Written for the role, ready to copy into your application." },
  { title: "Your history", body: "Every CV and letter you've made, so you can reuse the best one." },
];

export default function Honesty() {
  return (
    <section className="mx-auto grid max-w-6xl gap-14 px-4 py-24 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <h2 className="max-w-[18ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          Nothing gets invented.
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink/75">
          We reword and reorder what you've done so it speaks to the job. We don't add jobs,
          degrees or skills you didn't give us. Whatever's on your CV, you can say in an interview.
        </p>
        <p className="mt-4 max-w-[52ch] leading-relaxed text-ink/75">
          Built for students, graduates and professionals who'd rather spend the evening
          preparing for the interview than reformatting a document.
        </p>
      </div>

      <dl className="space-y-6 self-center">
        {outputs.map((o) => (
          <div key={o.title} className="border-l-4 border-highlighter pl-5">
            <dt className="text-lg font-semibold tracking-tight">{o.title}</dt>
            <dd className="mt-1 text-ink/75">{o.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}