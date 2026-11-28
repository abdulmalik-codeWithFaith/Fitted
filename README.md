# AI Career Assistant

An AI-powered career assistant that helps students, graduates, professionals, and job seekers create professional CVs or tailor existing CVs to specific job opportunities. Powered by Google Gemini AI, the platform can also generate optional, personalized cover letters.

## Features

### 1. Landing Page
- Introduces the platform and its benefits.
- Includes a clear **Try Now** call-to-action.
- Allows users to choose between two options:
  - **Generate a New CV** – Create a CV from scratch.
  - **Update an Existing CV** – Improve an existing CV for a specific job role.

### 2. Generate a New CV
A guided onboarding process collects the information needed to create a professional CV:

- Personal and contact information.
- Professional summary or career objective.
- Educational background.
- Work experience (if applicable).
- Skills and technical abilities.
- Projects.
- Certifications and achievements.

Gemini AI uses the information provided to generate professional CV content.

### 3. Update an Existing CV
Users can:
- Upload an existing CV in PDF format.
- Paste the target job description or requirements.
- Provide additional instructions about what they want improved.
- Select an optional checkbox to generate a cover letter.

Gemini AI analyzes the existing CV against the job requirements and restructures the content to better match the target role while preserving the user's actual qualifications and experience.

### 4. Authentication
Users can complete either CV creation process before signing in.

However, users must sign in before they can view their generated results.

For this frontend project, authentication and session management will be simulated using browser Local Storage.

### 5. Results Page
After signing in, users can:

- View their generated or updated CV.
- Download their CV in PDF format.
- View their generated cover letter, if requested.
- Copy the cover letter.
- Click **Try Again** to start another CV creation or update process.

The results page will also include a history section, displayed in a sidebar or at the bottom of the page, where users can revisit previously generated or updated CVs and their cover letters.

### 6. AI Integration
**Google Gemini AI** powers the intelligent features of the platform.

It handles:
- Generating professional CV content.
- Analyzing uploaded CVs.
- Comparing CVs with job descriptions.
- Improving and restructuring CV sections.
- Identifying relevant skills and keywords.
- Generating personalized cover letters.

## Main User Flow

1. User visits the landing page.
2. Clicks **Try Now**.
3. Chooses between **Generate a New CV** and **Update an Existing CV**.
4. Completes the onboarding form or uploads an existing CV.
5. Provides job requirements and optionally requests a cover letter.
6. Submits the information for AI processing.
7. Signs in to access the results.
8. Views and downloads the generated or updated CV.
9. Copies the cover letter if available.
10. Revisits previous results through history or clicks **Try Again** to create another CV.

## Technology Stack

### Frontend
- **React.js** – User interface development.
- **TypeScript** – Type safety and maintainable code.
- **Tailwind CSS** – Responsive styling.
- **Lucide React** – Icons.
- **Framer Motion** – Animations and transitions.

### AI
- **Google Gemini AI** – CV generation, analysis, optimization, and cover letter generation.

### Supporting Libraries and Tools
- **Local Storage** – Simulated authentication, session management, and CV history.
- **@react-pdf/renderer** – Generating downloadable CV documents in PDF format.

## Getting Started

### Prerequisites
- Node.js (LTS recommended).
- npm.

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project directory:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Environment Variables

Gemini API requests should be handled through a secure backend or serverless function.

Example environment variable:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Never expose your private Gemini API key in frontend code or commit it to GitHub.

## Important Notes

- Local Storage authentication is for frontend demonstration purposes only and is not secure production authentication.
- CV history is stored locally in the browser.
- A production version should use real authentication and persistent database storage.
- Gemini API requests should be handled securely on the server.
- AI must not invent work experience, educational qualifications, skills, or certifications.

## Project Goal

To make creating and tailoring professional career documents simple and accessible for everyone.

Users should be able to generate a CV, improve an existing CV for a particular opportunity, optionally generate a cover letter, and download their documents with ease.

**Generate a CV. Update a CV. Download. Apply.**