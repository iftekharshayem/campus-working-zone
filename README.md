# Campus Workspace

A React single-page campus workspace for private notes.

## Current stage
The MP5 frontend foundation is being built with Vite, React Router and Tailwind CSS. Authentication and cloud persistence are not connected yet; the next stage will integrate Firebase Authentication and Cloud Firestore.

## Features planned
- Landing, login, registration, dashboard and notes routes
- Responsive shared navigation and reusable UI components
- Institutional email validation for `@ac.bd`
- Firebase email verification and protected routes
- Personal notes CRUD backed by one Firestore collection: `notes`

## Run locally
1. Install Node.js (LTS).
2. Run `npm install`.
3. Run `npm run dev`.

## Firebase setup
Firebase environment variables and Firestore security rules will be documented after Firebase is configured. Never commit a real `.env` file or service-account credentials.

## AI-assisted development log
- Task understanding: build the required campus workspace SPA and then connect Firebase securely.
- Assistance: AI helped scaffold the React/Vite project and reusable UI foundation.
- Decision: build and verify the frontend before configuring Firebase.
- Testing: pending local install/build and browser checks.
- Reflection: generated code still needs to be run, reviewed and tested before submission.
