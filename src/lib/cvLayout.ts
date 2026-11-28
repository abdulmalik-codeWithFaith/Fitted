import { GeneratedCv } from "../types/result";

export type SectionKey =
  | "summary"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "certifications"
  | "achievements";

export const SECTION_TITLES: Record<SectionKey, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
  certifications: "Certifications",
  achievements: "Achievements",
};

/** Section order shared by the on-screen preview and the PDF. Education leads when there's no work history. */
export function orderedSections(cv: GeneratedCv): SectionKey[] {
  const order: SectionKey[] =
    cv.experience.length > 0
      ? ["summary", "experience", "projects", "education", "skills", "certifications", "achievements"]
      : ["summary", "education", "projects", "skills", "certifications", "achievements"];

  const present: Record<SectionKey, boolean> = {
    summary: !!cv.summary,
    experience: cv.experience.length > 0,
    projects: cv.projects.length > 0,
    education: cv.education.length > 0,
    skills: cv.skills.length > 0,
    certifications: cv.certifications.length > 0,
    achievements: cv.achievements.length > 0,
  };
  return order.filter((key) => present[key]);
}

export const contactItems = (cv: GeneratedCv): string[] =>
  [cv.email, cv.phone, cv.location, cv.website].filter(Boolean);

export const certificationLine = (c: GeneratedCv["certifications"][number]) =>
  [c.name, c.issuer, c.year].filter(Boolean).join(", ");

export const fileSafeName = (name: string) =>
  name
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "") || "CV";