# Bobinage Platform

Modern, professional, responsive web platform to manage technical references, documents, and download history.

- Frontend: React (Vite) + Tailwind CSS
- Routing: React Router with basename (GitHub Pages compatible)
- Backend: Firebase (Auth, Firestore, Storage)
- Hosting: GitHub Pages via GitHub Actions

## Features
- Secure login (username mapped to email), Forgot Password, Change Password
- Dashboard with live search, add new reference, and reference cards
- Menu per reference (Instructions du Travail, Aide Visuelle, Vidéos, Outils de Travail)
- Per-section file upload (PDF/Word/Excel/MP4), view (PDF/video), download, edit, delete
- Download history page with who/what/when

> Notes: The initial implementation includes local storage placeholders for files, references, and history to allow immediate UI testing. Enable Firebase to persist data in the cloud.

---

## Local Development

### 1) Install dependencies
```bash
npm ci
# or: npm install
```

### 2) Create env file
Copy `.env.example` to `.env` and set your values. For a quick local test without Firebase, you can set:
```env
VITE_USE_LOCAL_AUTH=true
VITE_PUBLIC_BASE=/
```
Then run:
```bash
npm run dev
```
Open the URL it prints (usually http://localhost:5173).

Login with:
- Username: PMELCOM
- Password: PM2026 (or change via Change Password button in local mode)

---

## Firebase Setup

1) Create a Firebase project at https://console.firebase.google.com
2) Add a Web App to obtain Firebase config values.
3) Enable Authentication -> Sign-in method -> Email/Password
4) Create a user account that maps to the username "PMELCOM" (e.g., pmelcom@example.com).
5) Enable Firestore (production mode) and Storage.
6) Set Firestore and Storage Security Rules (see samples below), and adjust as needed.

Update `.env` with your Firebase config and set `VITE_USE_LOCAL_AUTH=false`:
```env
VITE_PUBLIC_BASE=/bobinage-platform/
VITE_USE_LOCAL_AUTH=false
VITE_PM_USERNAME=PMELCOM
VITE_PM_EMAIL=pmelcom@example.com
VITE_FIREBASE_API_KEY=... 
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### Suggested Firestore Collections
- `users`: { uid, email, role }
- `references`: { code, createdAt, createdBy }
- `files`: { referenceId, sectionType, filename, mimeType, storagePath, url, uploadedAt, uploadedBy }
- `downloads`: { fileId, referenceId, userId, timestamp, userAgent }

### Example Firestore Rules (`firestore.rules`)
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() { return request.auth != null; }

    match /{document=**} {
      allow read, write: if isSignedIn();
    }
  }
}
```
Harden these for least-privilege as you refine roles.

### Example Storage Rules (`storage.rules`)
```js
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isSignedIn() { return request.auth != null; }
    match /{allPaths=**} {
      allow read, write: if isSignedIn();
    }
  }
}
```

---

## GitHub Pages Deployment

This repo is set up for GitHub Pages via Actions:
- Workflow: `.github/workflows/deploy.yml`
- Vite base path: `vite.config.js` uses `VITE_PUBLIC_BASE` (default `/bobinage-platform/`).

### 1) Create GitHub repository
- Name: `bobinage-platform`
- Push this project to the repo

### 2) Configure GitHub Pages
- Settings -> Pages -> Source: GitHub Actions

### 3) Add Repository Secrets (Settings -> Secrets and variables -> Actions -> New repository secret)
```
VITE_USE_LOCAL_AUTH=false
VITE_PM_EMAIL=pmelcom@example.com
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```
Commit to `main`. The action will build and deploy to GitHub Pages.

Your URL will be:
```
https://<your-username>.github.io/bobinage-platform/
```

---

## Roadmap (Next Steps)
- Replace local placeholder storage with Firestore/Storage operations throughout:
  - `src/pages/Dashboard.jsx`
  - `src/ui/SectionPanel.jsx`
  - `src/pages/History.jsx`
- Implement real-time subscriptions (Firestore onSnapshot) for references, files, and downloads.
- Validate MIME types at upload; generate Storage paths per reference/section.
- Add file preview using PDF.js (for in-app previews) and enhanced video player.
- Improve auth guard using `onAuthStateChanged` for instantaneous state.
- Add role-based access if needed.

---

## Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --port 5173"
  }
}
```

---

## License
Private/internal use unless otherwise specified.
