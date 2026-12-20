# Nidmegent Member Portal — Phase 1 foundation

## Firebase project
`nidmegent-member-portal`

## Included
- Firebase modular Web SDK initialization
- Email/password login and logout
- Role-claim based route visibility and guards
- Dashboard and read-only profile view
- Password change
- Firestore rules with separate public/private member documents
- Placeholder pages for the next feature phases

## Required Firebase Console setup
1. Authentication → Sign-in method → enable Email/Password.
2. Authentication → Settings → Authorized domains → add the GitHub Pages host (`nidmegent.github.io`).
3. Firestore Database → create database.
4. Publish `firestore.rules` from the Firebase Console Rules tab.
5. Create member records using `members/{uid}/public/profile`; private data belongs in `members/{uid}/private/profile`.

## Important: role assignment
The client cannot assign roles. Roles are Firebase Auth custom claims named `role` with exactly one of:
`MEMBER`, `Admin`, `OWNER`.

Assign the initial OWNER and subsequent roles using a trusted Admin SDK environment only. Never place a service-account JSON file or Admin SDK private key in this repository or GitHub Pages. The browser app intentionally shows an account setup message when the role claim is missing.

## First owner bootstrap
1. Create the first user in Firebase Authentication manually.
2. Obtain that user's UID from the Authentication users list.
3. From a trusted local environment with Firebase Admin SDK credentials, set custom claim `{ role: "OWNER" }`.
4. Sign in again (or force-refresh the ID token) so the claim is loaded.

## Deploy
Upload the contents of this folder to the root of the existing `nidmegent/nidsight.app` repository. Enable GitHub Pages from `main` / root.

## Security notes
- Firebase web config is public client configuration; security comes from Authentication and Firestore Rules, not hiding the config.
- Do not put real names or addresses in public profile documents.
- This is a Phase 1 foundation, not the completed portal. Forms, payment administration, Discord OAuth, member CRUD and Storage upload are scheduled for later phases.
