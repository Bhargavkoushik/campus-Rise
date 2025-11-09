# Campus Rise

Campus Rise is a small demo web application for students and admins to discover internships and jobs, browse curated learning resources, take quizzes, and manage opportunities. This repository contains a React + TypeScript frontend (Vite + Chakra UI) and a placeholder/mock backend used for development.

Key features
- Role-based login/register (student & admin)
- Student profile with editable fields and avatar upload
- Opportunities (students can apply, admins can CRUD)
- Resources/courses (admins can CRUD)
- Quiz creation and submission (admin review page)
- In-frontend mock API for local development

Tech stack
- Frontend: React, TypeScript, Vite, Chakra UI, Recharts
- Mock backend: in-memory API under `frontend/src/api/mockApi.ts` (no external DB required for local testing)

Prerequisites
- Node.js (LTS version recommended, e.g. 16+ or 18+)
- npm (comes with Node.js)

Quick start (frontend)

1. Open a terminal and change to the frontend directory:

```powershell
cd "c:\Users\<your-user>\OneDrive\campus rise\frontend"
```

2. Install dependencies:

```powershell
npm install
```

3. Run the development server:

```powershell
npm run dev
```

4. Build for production:

```powershell
npm run build
```

Notes about the backend
- This repository includes a `backend/` folder. Depending on the project stage that folder may contain a separate Node/Express service. The frontend currently ships with a mock API (`frontend/src/api/mockApi.ts`) which is used by default for local development and demos. If you prefer to run a real backend, inspect the `backend/` folder and follow its README (if present).

Testing and linting
- There is not a full test suite included by default. You can add tests with your preferred framework (Jest/React Testing Library, Vitest, etc.).
- ESLint/Prettier are not enforced by default in this repo — consider adding them for CI and Sonar checks.

Common commands
- Start frontend dev server: `npm run dev`
- Build frontend for production: `npm run build`
- Run backend (if present): check `backend/README.md` or run `cd backend && npm install && npm run dev`

Troubleshooting
- If the UI looks wrong in dark mode, open `frontend/src/theme.ts` and adjust color tokens. The hero and card backgrounds are theme-aware.
- If you see TypeScript errors after edits, run `npm run build` in the `frontend` folder to see the compiler output.

Contact
For questions about the project structure or to request new features, open an issue in the repository or reach out to the maintainer.