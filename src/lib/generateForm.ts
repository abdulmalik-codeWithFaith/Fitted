import {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  FormErrors,
  GenerateCvForm,
  ProjectEntry,
} from "../types/cv";
import { loadDraft, saveDraft } from "./storage";

let counter = 0;
export const uid = () =>
  `${Date.now().toString(36)}${(counter++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const blankEducation = (): EducationEntry => ({
  id: uid(),
  institution: "",
  qualification: "",
  startYear: "",
  endYear: "",
  details: "",
});

export const blankExperience = (): ExperienceEntry => ({
  id: uid(),
  role: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
});

export const blankProject = (): ProjectEntry => ({ id: uid(), name: "", description: "", link: "" });

export const blankCertification = (): CertificationEntry => ({
  id: uid(),
  name: "",
  issuer: "",
  year: "",
});

export const initialForm = (): GenerateCvForm => ({
  fullName: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  summary: "",
  education: [blankEducation()],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  achievements: "",
  targetRole: "",
  jobDescription: "",
  wantsCoverLetter: false,
});

/** Starts from the saved draft if there is one, filling any missing fields. */
export function loadInitialForm(): GenerateCvForm {
  const base = initialForm();
  const draft = loadDraft();
  if (!draft || typeof draft !== "object") return base;
  const merged = { ...base, ...draft };
  if (!Array.isArray(merged.education) || merged.education.length === 0) {
    merged.education = base.education;
  }
  for (const key of ["experience", "skills", "projects", "certifications"] as const) {
    if (!Array.isArray(merged[key])) (merged as Record<string, unknown>)[key] = base[key];
  }
  return merged;
}

/**
 * After a CV is built, keep the person's own details for next time but clear
 * the job-specific fields, so "Create another CV" starts with a fresh target.
 */
export function resetJobFieldsInDraft() {
  const draft = loadDraft();
  if (!draft) return;
  saveDraft({ ...loadInitialForm(), targetRole: "", jobDescription: "", wantsCoverLetter: false });
}

export function patchList<T extends { id: string }>(list: T[], id: string, patch: Partial<T>): T[] {
  return list.map((item) => (item.id === id ? { ...item, ...patch } : item));
}

export const STEPS = [
  { label: "About you" },
  { label: "Education" },
  { label: "Work experience" },
  { label: "Skills" },
  { label: "Projects and more" },
  { label: "Target job" },
] as const;

export const LAST_STEP = STEPS.length - 1;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isBlank = (...values: string[]) => values.every((v) => !v.trim());

export function validateStep(step: number, form: GenerateCvForm): FormErrors {
  const errors: FormErrors = {};

  switch (step) {
    case 0:
      if (!form.fullName.trim()) errors.fullName = "Enter your full name.";
      if (!form.email.trim()) errors.email = "Enter your email address.";
      else if (!EMAIL.test(form.email.trim()))
        errors.email = "Enter a valid email address, like name@example.com.";
      break;

    case 1: {
      const filled = form.education.filter(
        (e) => !isBlank(e.institution, e.qualification, e.startYear, e.endYear, e.details)
      );
      if (filled.length === 0 && form.education[0]) {
        errors[`education.${form.education[0].id}.institution`] =
          "Add the school or course where you studied.";
      }
      for (const e of filled) {
        if (!e.institution.trim())
          errors[`education.${e.id}.institution`] = "Add the school or course.";
        if (!e.qualification.trim())
          errors[`education.${e.id}.qualification`] = "Add what you studied or the qualification.";
      }
      break;
    }

    case 2:
      for (const x of form.experience) {
        if (isBlank(x.role, x.company, x.location, x.startDate, x.endDate, x.description)) continue;
        if (!x.role.trim()) errors[`experience.${x.id}.role`] = "Add your job title.";
        if (!x.company.trim()) errors[`experience.${x.id}.company`] = "Add the company or organisation.";
      }
      break;

    case 3:
      if (form.skills.length === 0) errors.skills = "Add at least one skill.";
      break;

    case 4:
      for (const p of form.projects) {
        if (isBlank(p.name, p.description, p.link)) continue;
        if (!p.name.trim()) errors[`projects.${p.id}.name`] = "Add a project name.";
      }
      for (const c of form.certifications) {
        if (isBlank(c.name, c.issuer, c.year)) continue;
        if (!c.name.trim()) errors[`certifications.${c.id}.name`] = "Add the certification name.";
      }
      break;

    case 5:
      if (!form.targetRole.trim()) errors.targetRole = "Enter the job title you're aiming for.";
      break;
  }

  return errors;
}

/** Finds the first step with problems, so submit can jump back to it. */
export function validateAll(form: GenerateCvForm): { step: number; errors: FormErrors } | null {
  for (let step = 0; step <= LAST_STEP; step++) {
    const errors = validateStep(step, form);
    if (Object.keys(errors).length > 0) return { step, errors };
  }
  return null;
}

/** Trims text and drops entries the user left blank. */
export function cleanForm(form: GenerateCvForm): GenerateCvForm {
  const t = (s: string) => s.trim();
  return {
    ...form,
    fullName: t(form.fullName),
    email: t(form.email),
    phone: t(form.phone),
    location: t(form.location),
    website: t(form.website),
    summary: t(form.summary),
    education: form.education
      .filter((e) => !isBlank(e.institution, e.qualification, e.startYear, e.endYear, e.details))
      .map((e) => ({
        ...e,
        institution: t(e.institution),
        qualification: t(e.qualification),
        startYear: t(e.startYear),
        endYear: t(e.endYear),
        details: t(e.details),
      })),
    experience: form.experience
      .filter((x) => !isBlank(x.role, x.company, x.location, x.startDate, x.endDate, x.description))
      .map((x) => ({
        ...x,
        role: t(x.role),
        company: t(x.company),
        location: t(x.location),
        startDate: t(x.startDate),
        endDate: x.current ? "" : t(x.endDate),
        description: t(x.description),
      })),
    skills: form.skills.map(t).filter(Boolean),
    projects: form.projects
      .filter((p) => !isBlank(p.name, p.description, p.link))
      .map((p) => ({ ...p, name: t(p.name), description: t(p.description), link: t(p.link) })),
    certifications: form.certifications
      .filter((c) => !isBlank(c.name, c.issuer, c.year))
      .map((c) => ({ ...c, name: t(c.name), issuer: t(c.issuer), year: t(c.year) })),
    achievements: form.achievements
      .split("\n")
      .map(t)
      .filter(Boolean)
      .join("\n"),
    targetRole: t(form.targetRole),
    jobDescription: t(form.jobDescription),
  };
}