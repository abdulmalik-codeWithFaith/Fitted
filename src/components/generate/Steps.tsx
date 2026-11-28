import { Dispatch, SetStateAction } from "react";
import { AddButton, EntryCard } from "../form/EntryCard";
import { CheckboxField, TextAreaField, TextField } from "../form/Field";
import TagInput from "../form/TagInput";
import {
  blankCertification,
  blankEducation,
  blankExperience,
  blankProject,
  patchList,
} from "../../lib/generateForm";
import { FormErrors, GenerateCvForm } from "../../types/cv";

export interface StepProps {
  form: GenerateCvForm;
  setForm: Dispatch<SetStateAction<GenerateCvForm>>;
  errors: FormErrors;
}

export function AboutStep({ form, setForm, errors }: StepProps) {
  const set = (patch: Partial<GenerateCvForm>) => setForm((f) => ({ ...f, ...patch }));
  return (
    <div className="grid gap-5">
      <TextField
        label="Full name"
        value={form.fullName}
        onChange={(fullName) => set({ fullName })}
        error={errors.fullName}
        autoComplete="name"
        placeholder="Amaka Okafor"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Email"
          type="email"
          value={form.email}
          onChange={(email) => set({ email })}
          error={errors.email}
          autoComplete="email"
          placeholder="amaka@example.com"
        />
        <TextField
          label="Phone"
          type="tel"
          optional
          value={form.phone}
          onChange={(phone) => set({ phone })}
          autoComplete="tel"
          placeholder="+234 801 234 5678"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Location"
          optional
          value={form.location}
          onChange={(location) => set({ location })}
          autoComplete="address-level2"
          placeholder="Lagos, Nigeria"
        />
        <TextField
          label="LinkedIn or portfolio link"
          type="url"
          optional
          value={form.website}
          onChange={(website) => set({ website })}
          autoComplete="url"
          placeholder="linkedin.com/in/amaka"
        />
      </div>
      <TextAreaField
        label="Professional summary or career objective"
        optional
        rows={4}
        value={form.summary}
        onChange={(summary) => set({ summary })}
        hint="Two or three sentences about who you are and what you want. Leave it blank and we'll write one from your answers."
      />
    </div>
  );
}

export function EducationStep({ form, setForm, errors }: StepProps) {
  const { education } = form;
  return (
    <div className="grid gap-5">
      {education.map((item, i) => {
        const patch = (p: Partial<typeof item>) =>
          setForm((f) => ({ ...f, education: patchList(f.education, item.id, p) }));
        return (
          <EntryCard
            key={item.id}
            title={item.institution.trim() || `School or course ${i + 1}`}
            onRemove={
              education.length > 1
                ? () => setForm((f) => ({ ...f, education: f.education.filter((e) => e.id !== item.id) }))
                : undefined
            }
          >
            <TextField
              label="School or course"
              value={item.institution}
              onChange={(institution) => patch({ institution })}
              error={errors[`education.${item.id}.institution`]}
              placeholder="University of Lagos"
            />
            <TextField
              label="Qualification"
              value={item.qualification}
              onChange={(qualification) => patch({ qualification })}
              error={errors[`education.${item.id}.qualification`]}
              placeholder="BSc Statistics"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Start year"
                optional
                value={item.startYear}
                onChange={(startYear) => patch({ startYear })}
                placeholder="2020"
              />
              <TextField
                label="End year"
                optional
                value={item.endYear}
                onChange={(endYear) => patch({ endYear })}
                hint="Use the year you expect to finish if you're still studying."
                placeholder="2024"
              />
            </div>
            <TextAreaField
              label="Grade and highlights"
              optional
              rows={3}
              value={item.details}
              onChange={(details) => patch({ details })}
              placeholder="Second class upper. Final-year project on retail demand forecasting."
            />
          </EntryCard>
        );
      })}
      <AddButton
        label="Add another school or course"
        onClick={() => setForm((f) => ({ ...f, education: [...f.education, blankEducation()] }))}
      />
    </div>
  );
}

export function ExperienceStep({ form, setForm, errors }: StepProps) {
  const { experience } = form;
  return (
    <div className="grid gap-5">
      {experience.length === 0 && (
        <p className="rounded-xl bg-slip px-5 py-4 text-ink/80">
          No work experience added. You can skip this step, or add a job, internship, volunteering
          or part-time work.
        </p>
      )}
      {experience.map((item, i) => {
        const patch = (p: Partial<typeof item>) =>
          setForm((f) => ({ ...f, experience: patchList(f.experience, item.id, p) }));
        return (
          <EntryCard
            key={item.id}
            title={item.role.trim() || `Job ${i + 1}`}
            onRemove={() =>
              setForm((f) => ({ ...f, experience: f.experience.filter((x) => x.id !== item.id) }))
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Job title"
                value={item.role}
                onChange={(role) => patch({ role })}
                error={errors[`experience.${item.id}.role`]}
                placeholder="Sales assistant"
              />
              <TextField
                label="Company or organisation"
                value={item.company}
                onChange={(company) => patch({ company })}
                error={errors[`experience.${item.id}.company`]}
                placeholder="Campus Mart"
              />
            </div>
            <TextField
              label="Location"
              optional
              value={item.location}
              onChange={(location) => patch({ location })}
              placeholder="Lagos, Nigeria"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Start date"
                optional
                value={item.startDate}
                onChange={(startDate) => patch({ startDate })}
                placeholder="Jan 2023"
              />
              <TextField
                label="End date"
                optional
                value={item.endDate}
                onChange={(endDate) => patch({ endDate })}
                disabled={item.current}
                placeholder="Aug 2023"
              />
            </div>
            <CheckboxField
              label="I still work here"
              checked={item.current}
              onChange={(current) => patch({ current, endDate: current ? "" : item.endDate })}
            />
            <TextAreaField
              label="What you did"
              optional
              rows={4}
              value={item.description}
              onChange={(description) => patch({ description })}
              hint="List your main tasks and results, one per line. Include numbers if you have them."
            />
          </EntryCard>
        );
      })}
      <AddButton
        label={experience.length === 0 ? "Add a job" : "Add another job"}
        onClick={() => setForm((f) => ({ ...f, experience: [...f.experience, blankExperience()] }))}
      />
    </div>
  );
}

export function SkillsStep({ form, setForm, errors }: StepProps) {
  return (
    <TagInput
      label="Your skills"
      hint="Add tools, technical abilities and strengths. Press Enter or comma after each one."
      placeholder="For example: Excel, SQL, customer service"
      values={form.skills}
      onChange={(skills) => setForm((f) => ({ ...f, skills }))}
      error={errors.skills}
    />
  );
}

export function ExtrasStep({ form, setForm, errors }: StepProps) {
  const { projects, certifications } = form;
  return (
    <div className="grid gap-10">
      <section className="grid gap-5" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="text-xl font-bold tracking-tight">
          Projects
        </h2>
        {projects.map((item, i) => {
          const patch = (p: Partial<typeof item>) =>
            setForm((f) => ({ ...f, projects: patchList(f.projects, item.id, p) }));
          return (
            <EntryCard
              key={item.id}
              title={item.name.trim() || `Project ${i + 1}`}
              onRemove={() =>
                setForm((f) => ({ ...f, projects: f.projects.filter((p) => p.id !== item.id) }))
              }
            >
              <TextField
                label="Project name"
                value={item.name}
                onChange={(name) => patch({ name })}
                error={errors[`projects.${item.id}.name`]}
                placeholder="Sales dashboard for a campus shop"
              />
              <TextAreaField
                label="What it was and what you did"
                optional
                rows={3}
                value={item.description}
                onChange={(description) => patch({ description })}
              />
              <TextField
                label="Link"
                type="url"
                optional
                value={item.link}
                onChange={(link) => patch({ link })}
                placeholder="github.com/amaka/sales-dashboard"
              />
            </EntryCard>
          );
        })}
        <AddButton
          label="Add a project"
          onClick={() => setForm((f) => ({ ...f, projects: [...f.projects, blankProject()] }))}
        />
      </section>

      <section className="grid gap-5" aria-labelledby="certs-heading">
        <h2 id="certs-heading" className="text-xl font-bold tracking-tight">
          Certifications
        </h2>
        {certifications.map((item, i) => {
          const patch = (p: Partial<typeof item>) =>
            setForm((f) => ({ ...f, certifications: patchList(f.certifications, item.id, p) }));
          return (
            <EntryCard
              key={item.id}
              title={item.name.trim() || `Certification ${i + 1}`}
              onRemove={() =>
                setForm((f) => ({
                  ...f,
                  certifications: f.certifications.filter((c) => c.id !== item.id),
                }))
              }
            >
              <TextField
                label="Certification name"
                value={item.name}
                onChange={(name) => patch({ name })}
                error={errors[`certifications.${item.id}.name`]}
                placeholder="Google Data Analytics Certificate"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  label="Issued by"
                  optional
                  value={item.issuer}
                  onChange={(issuer) => patch({ issuer })}
                  placeholder="Google"
                />
                <TextField
                  label="Year"
                  optional
                  value={item.year}
                  onChange={(year) => patch({ year })}
                  placeholder="2024"
                />
              </div>
            </EntryCard>
          );
        })}
        <AddButton
          label="Add a certification"
          onClick={() =>
            setForm((f) => ({ ...f, certifications: [...f.certifications, blankCertification()] }))
          }
        />
      </section>

      <section aria-labelledby="achievements-heading" className="grid gap-4">
        <h2 id="achievements-heading" className="text-xl font-bold tracking-tight">
          Achievements
        </h2>
        <TextAreaField
          label="Awards, scholarships and recognition"
          optional
          rows={4}
          value={form.achievements}
          onChange={(achievements) => setForm((f) => ({ ...f, achievements }))}
          hint="One per line."
        />
      </section>
    </div>
  );
}

export function JobStep({ form, setForm, errors }: StepProps) {
  const set = (patch: Partial<GenerateCvForm>) => setForm((f) => ({ ...f, ...patch }));
  return (
    <div className="grid gap-6">
      <TextField
        label="Job title you're aiming for"
        value={form.targetRole}
        onChange={(targetRole) => set({ targetRole })}
        error={errors.targetRole}
        placeholder="Junior data analyst"
      />
      <TextAreaField
        label="Job description"
        optional
        rows={9}
        value={form.jobDescription}
        onChange={(jobDescription) => set({ jobDescription })}
        hint="Paste the job post and we'll tailor your CV to it. Skip it and we'll write a CV for the job title."
      />
      <CheckboxField
        label="Write a cover letter too"
        hint="A letter for this role, ready to copy."
        checked={form.wantsCoverLetter}
        onChange={(wantsCoverLetter) => set({ wantsCoverLetter })}
      />
    </div>
  );
}