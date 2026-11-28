import { ReactNode } from "react";
import { SECTION_TITLES, SectionKey, certificationLine, contactItems, orderedSections } from "../../lib/cvLayout";
import { GeneratedCv } from "../../types/result";

function EntryHeader({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <p className="font-semibold">{left}</p>
      {right && <p className="text-sm text-ink/70">{right}</p>}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1 list-disc space-y-1 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function renderSection(key: SectionKey, cv: GeneratedCv): ReactNode {
  switch (key) {
    case "summary":
      return <p>{cv.summary}</p>;

    case "experience":
      return (
        <div className="space-y-5">
          {cv.experience.map((x, i) => (
            <div key={i}>
              <EntryHeader left={x.role} right={x.dates} />
              <p className="text-ink/75">{[x.company, x.location].filter(Boolean).join(", ")}</p>
              <Bullets items={x.bullets} />
            </div>
          ))}
        </div>
      );

    case "education":
      return (
        <div className="space-y-4">
          {cv.education.map((e, i) => (
            <div key={i}>
              <EntryHeader left={e.qualification || e.institution} right={e.dates} />
              {e.qualification && e.institution && <p className="text-ink/75">{e.institution}</p>}
              <Bullets items={e.details} />
            </div>
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="space-y-4">
          {cv.projects.map((p, i) => (
            <div key={i}>
              <EntryHeader left={p.name} right={p.link} />
              {p.description && <p>{p.description}</p>}
            </div>
          ))}
        </div>
      );

    case "skills":
      return <p>{cv.skills.join(", ")}</p>;

    case "certifications":
      return <Bullets items={cv.certifications.map(certificationLine)} />;

    case "achievements":
      return <Bullets items={cv.achievements} />;
  }
}

/** The CV as it will look in the PDF. Section order comes from the same helper. */
export default function CvPreview({ cv }: { cv: GeneratedCv }) {
  return (
    <article
      aria-label="Your CV"
      className="rounded-sm bg-paper px-6 py-8 font-serif text-[15px] leading-[1.6] shadow-[0_18px_40px_-22px_rgba(22,33,62,0.4)] sm:px-12 sm:py-12"
    >
      <header>
        <h2 className="font-sans text-3xl font-bold tracking-tight">{cv.fullName}</h2>
        {cv.headline && <p className="mt-1 font-sans text-lg text-ink/70">{cv.headline}</p>}
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/75">
          {contactItems(cv).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
      </header>

      {orderedSections(cv).map((key) => (
        <section key={key} className="mt-7">
          <h3 className="mb-3 border-b-2 border-ink pb-1 font-sans text-sm font-bold">
            {SECTION_TITLES[key]}
          </h3>
          {renderSection(key, cv)}
        </section>
      ))}
    </article>
  );
}