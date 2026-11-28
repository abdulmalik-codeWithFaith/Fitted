// Every field is a string (empty when unknown) so the AI's JSON schema stays
// simple and the preview and PDF never have to handle missing values.

export interface CvExperience {
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
}

export interface CvEducation {
  institution: string;
  qualification: string;
  dates: string;
  details: string[];
}

export interface CvProject {
  name: string;
  description: string;
  link: string;
}

export interface CvCertification {
  name: string;
  issuer: string;
  year: string;
}

export interface GeneratedCv {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  experience: CvExperience[];
  education: CvEducation[];
  skills: string[];
  projects: CvProject[];
  certifications: CvCertification[];
  achievements: string[];
}

export interface GeneratedResult {
  cv: GeneratedCv;
  /** The job this CV is for, shown in the history list. */
  title: string;
  /** Paragraphs separated by a blank line. Empty when no cover letter was requested. */
  coverLetter: string;
}

/** One saved result in the user's history. */
export interface HistoryEntry {
  id: string;
  createdAt: number;
  mode: "generate" | "update";
  /** The target job title, shown in the history list. */
  title: string;
  wantsCoverLetter: boolean;
  cv: GeneratedCv;
  coverLetter: string;
}