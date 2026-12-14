# Campus Workspace

A responsive React single-page workspace for campus learning and personal notes.

## Current implementation
- Vite + React application with React Router and Tailwind CSS.
- Landing, sign-in, registration, dashboard, notes and fallback pages.
- Responsive navigation and reusable Button, Card, Input and Alert UI components.
- Notes preview supports create, read, update, delete and search in page state.
- Private dashboard and notes routes redirect to sign-in when no preview user is active.
- Institutional email format accepts addresses such as `student@iiuc.ac.bd` and `student@ac.bd`.
- GitHub Actions runs a production build check on pushes and pull requests.

## Important: preview mode only
Firebase Authentication and Cloud Firestore are **not connected yet**. The current sign-in form is a UI preview, not real account authentication. Notes are temporary in-memory sample data and do not persist after refresh. Do not use this preview to store private information.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

To create a production build, run `npm run build`.

## Firebase integration still required
The next stage must connect Firebase Email/Password Authentication, email verification, persistent auth state and Cloud Firestore. Firestore must contain exactly one collection named `notes`, with ownership rules so each signed-in user can access only their own notes. The real Firebase web configuration belongs in a local `.env` file, which must never be committed. Never commit service-account credentials.

## AI-assisted development log
- **Task understanding:** build the required campus workspace SPA and then connect Firebase securely.
- **AI assistance:** AI helped scaffold the React/Vite project, page layout and reusable UI foundation.
- **Decisions:** complete and check the frontend foundation before Firebase setup; keep authentication and notes clearly labelled as preview-only until Firebase is connected.
- **Testing:** GitHub Actions is configured to run `npm install` and `npm run build`. Manual browser testing and Firebase end-to-end tests remain pending.
- **Reflection:** AI-generated code still needs human review and real testing before submission.
