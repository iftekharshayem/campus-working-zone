# Campus Workspace

A responsive React single-page workspace for campus learning and personal notes.

## Implemented
- Vite + React SPA with React Router and Tailwind CSS.
- Landing, sign-in, registration, dashboard, notes and fallback pages.
- Responsive navigation and reusable Button, Card, Input and Alert UI components.
- Firebase SDK setup using Vite environment variables.
- Email/password registration with verification email and verified-email login checks.
- Institutional email validation for addresses such as `student@iiuc.ac.bd`.
- Protected dashboard and notes routes.
- Firestore notes subscription and create, read, update and delete operations scoped to the signed-in user's UID.
- Firestore security rules in `firestore.rules` require verified institutional users and enforce note ownership.
- GitHub Actions production build check on pushes and pull requests.

## Setup required from the project owner
Firebase Web App configuration for the Campus Working Zone project is prefilled in `.env.example`. Copy `.env.example` to `.env` before running locally. The Firebase web config (including the API key) is public client configuration, not a service-account credential. Never commit `.env`, passwords, service-account JSON files or private keys.

In Firebase Console:
1. Enable Authentication → Email/Password.
2. Enable Cloud Firestore.
3. Publish the rules from `firestore.rules`.
4. Copy `.env.example` to `.env` (the public web config is already filled in).

The app uses exactly one Firestore collection: `notes`. Each note stores `title`, `content`, `userId` and `createdAt`.

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Create the local `.env` file as described above.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

To create a production build, run `npm run build`.

## Testing still required
- Add the real Firebase Web App config and verify that the app initializes.
- Test registration, verification email, verified and unverified login, refresh persistence and sign-out.
- Test note CRUD and confirm one user cannot access another user's notes.
- Test all routes and responsive layouts in a browser.
- Complete deployment and prepare the final submission ZIP.

## AI-assisted development log
- **Task understanding:** build the campus workspace SPA and connect Firebase securely.
- **AI assistance:** AI helped scaffold the React/Vite project, reusable UI, Firebase authentication flow, Firestore operations and security rules.
- **Decisions:** keep Firebase configuration in local environment variables, require verified institutional email, and enforce ownership in Firestore rules rather than relying only on frontend checks.
- **Testing:** GitHub Actions runs `npm install` and `npm run build`; Firebase end-to-end and browser tests remain pending.
- **Reflection:** generated code and security rules must be tested against the real Firebase project before submission.
