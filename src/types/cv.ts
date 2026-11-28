export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  startYear: string;
  endYear: string;
  details: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  link: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

/** Everything collected by the "Generate a new CV" onboarding. */
export interface GenerateCvForm {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  skills: string[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  /** One achievement per line. */
  achievements: string;
  targetRole: string;
  jobDescription: string;
  wantsCoverLetter: boolean;
}

/** Everything collected by the "Update an existing CV" form. */
export interface UpdateCvForm {
  fileName: string;
  /** The uploaded PDF, base64 encoded, so it can wait through the sign-in step. */
  pdfBase64: string;
  jobDescription: string;
  /** What the user wants improved or changed. */
  instructions: string;
  wantsCoverLetter: boolean;
}

/** A submitted request waiting for the user to sign in before the AI runs. */
export type PendingRequest =
  | { mode: "generate"; form: GenerateCvForm; createdAt: number }
  | { mode: "update"; form: UpdateCvForm; createdAt: number };

export type FormErrors = Record<string, string>;