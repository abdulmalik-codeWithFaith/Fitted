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

/** A submitted request waiting for the user to sign in before the AI runs. */
export interface PendingRequest {
  mode: "generate";
  form: GenerateCvForm;
  createdAt: number;
}

export type FormErrors = Record<string, string>;