# Rang Tasks Pro — Setup Guide

## What is included
- `index.html`: upgraded dashboard; retains the original `localStorage` keys (`rang-tasks`, `rang-daily`, `rang-skills`, `rang-v2-settings`).
- `manifest.webmanifest`: install metadata for supported browsers.
- `sw.js`: offline app-shell cache.
- `icons/`: app icons.

## Important data safety
Your existing data stays in the same browser profile on the same device because the original storage keys are unchanged. Before moving devices or clearing browser data, open Settings → Backup & restore → Export backup (JSON). On the new device, open Rang Tasks → Settings → Import backup. A PWA does not automatically sync localStorage between Windows and Android.

## Run locally on Windows
1. Extract this ZIP to a folder, e.g. `C:\RangTasksPro`.
2. Install Python 3 if it is not already installed.
3. Open that folder in File Explorer, click the address bar, type `cmd`, and press Enter.
4. Run: `python -m http.server 8000`
5. In Chrome or Edge open `http://localhost:8000`.
6. Click **Install app** in the header if the browser offers it, or use the browser menu → **Install Rang Tasks**.

## Install on Android
1. Put the extracted project on an HTTPS static host (for example, your own GitHub Pages deployment) or open it from a local development server on the phone.
2. Open the HTTPS site in Chrome.
3. Open Chrome menu (⋮) → **Install app** or **Add to Home screen**.
4. Launch Rang Tasks from the home screen.

## Publish using GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder (not the ZIP itself) to the repository root.
3. In repository Settings → Pages, select deployment from the `main` branch and `/ (root)`.
4. Wait for GitHub Pages to publish, then open the HTTPS URL on Windows and Android.

## Current scope / honest limitations
- Tasks, habits, skills, college details and settings remain local to each device/browser. Use JSON export/import to transfer data.
- Real login, automatic cloud sync across devices, shared workspaces, server push notifications and a Play Store release need a backend/provider account and additional deployment configuration; they are not faked in this client-only build.
- Offline app shell is cached after the first successful visit. Google Fonts are optional and fall back to system fonts offline.
- For best safety, keep regular JSON backups. Clearing site data/browser storage can erase local data.


## Smart task reminders
Open Settings → Smart task reminders. Tap “Allow notifications” and grant permission, enable reminders, and choose a daily reminder time. The app checks incomplete tasks whose due date is today or earlier, and sends one notification per task per day while the app is running (including an active background tab). Marking a task complete stops future reminders.

This local-only PWA cannot reliably schedule notifications while the browser/app is fully closed. Reliable closed-app notifications on both Windows and Android require a push service/backend and device subscription setup.


## IIT Patna semester subjects (My College)
My College now has a Semester + Branch selector. The subject lists come from `iitp-courses.js`. Fill the `common` list (and branch lists) for every semester from the official ACC portal, then bump `CACHE_NAME` in `sw.js` so installed apps refresh. Subjects in the file can be sent to the task subject list with the “Use these as task subjects” button.

## Before Play Store upload
- The contact email is already set in `privacy.html`. Use the page URL as the privacy policy link in Play Console.
- Install buttons are hidden automatically when the app runs inside the Android app.
- `.well-known/assetlinks.json` must be served from the root of the domain (a separate `<username>.github.io` repository for GitHub Pages), not from the project sub-folder.
