import { GenerateCvForm, UpdateCvForm } from "../types/cv";
import { GeneratedResult } from "../types/result";

const lines = (text: string) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

const range = (start: string, end: string, current = false) =>
  [start.trim(), current ? "Present" : end.trim()].filter(Boolean).join(" – ");

const later = (result: GeneratedResult) =>
  new Promise<GeneratedResult>((resolve) => setTimeout(() => resolve(result), 1200));

/** Builds a result straight from the form after a short delay. No AI involved. */
export function mockGenerate(form: GenerateCvForm): Promise<GeneratedResult> {
  return later({
    title: form.targetRole,
    cv: {
      fullName: form.fullName,
      headline: form.targetRole,
      email: form.email,
      phone: form.phone,
      location: form.location,
      website: form.website,
      summary:
        form.summary ||
        `Candidate for ${form.targetRole} roles. This is sample text from mock AI mode.`,
      experience: form.experience.map((x) => ({
        role: x.role,
        company: x.company,
        location: x.location,
        dates: range(x.startDate, x.endDate, x.current),
        bullets: lines(x.description),
      })),
      education: form.education.map((e) => ({
        institution: e.institution,
        qualification: e.qualification,
        dates: range(e.startYear, e.endYear),
        details: lines(e.details),
      })),
      skills: form.skills,
      projects: form.projects.map((p) => ({ name: p.name, description: p.description, link: p.link })),
      certifications: form.certifications.map((c) => ({ name: c.name, issuer: c.issuer, year: c.year })),
      achievements: lines(form.achievements),
    },
    coverLetter: form.wantsCoverLetter
      ? `Dear Hiring Manager,\n\nI am applying for the ${form.targetRole} role. This is sample text from mock AI mode.\n\nThank you for your time and consideration.\n\n${form.fullName}`
      : "",
  });
}

/** Mock mode can't read a PDF, so an update returns a fixed sample CV. */
export function mockUpdate(form: UpdateCvForm): Promise<GeneratedResult> {
  return later({
    title: "Sample role",
    cv: {
      fullName: "Sample Candidate",
      headline: "Sample role",
      email: "sample@example.com",
      phone: "",
      location: "Lagos, Nigeria",
      website: "",
      summary: `Sample summary. Mock AI mode can't read "${form.fileName}", so this is placeholder text.`,
      experience: [
        {
          role: "Sample job title",
          company: "Sample Company",
          location: "Lagos",
          dates: "Jan 2022 – Present",
          bullets: ["Sample bullet one.", "Sample bullet two."],
        },
      ],
      education: [
        { institution: "Sample University", qualification: "BSc Sample", dates: "2018 – 2022", details: [] },
      ],
      skills: ["Sample skill", "Another skill"],
      projects: [],
      certifications: [],
      achievements: [],
    },
    coverLetter: form.wantsCoverLetter
      ? "Dear Hiring Manager,\n\nThis is a sample cover letter from mock AI mode.\n\nSample Candidate"
      : "",
  });
}