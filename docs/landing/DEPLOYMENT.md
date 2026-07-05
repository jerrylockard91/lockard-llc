# Deployment Guide

The landing app is deployed as a static Flutter web build on Firebase Hosting site `main-lockard`.

## Hosting Targets

- Firebase project: `main-lockard`
- Firebase Hosting site: `main-lockard`
- Custom domain: `lockard.llc`

The custom domain is attached in the Firebase console. DNS changes are made at the domain registrar, not from this repository.

## Prerequisites

- Flutter SDK installed locally
- Firebase CLI installed and authenticated to the correct account

## Build And Deploy

From `apps/landing`:

```bash
flutter pub get
flutter build web --release
firebase deploy --only hosting
```

`firebase.json` publishes `build/web`, and `.firebaserc` sets `main-lockard` as the default Firebase project.

## Recommended Pre-Deploy Checks

Run these before shipping:

```bash
flutter analyze
flutter test
flutter build web --release
```

Repo-level equivalents are also available if you are working from the repository root:

```bash
dart run melos run analyze:landing
dart run melos run test:landing
```

## Custom Domain Setup

If `lockard.llc` is not already attached:

1. Open Firebase Console -> Hosting -> `main-lockard`.
2. Add the custom domain `lockard.llc`.
3. Apply the DNS records Firebase provides at your DNS host.
4. Wait for verification and SSL provisioning to finish.

## Verification

After deploy, verify:

- `https://main-lockard.web.app` loads the latest build.
- `https://lockard.llc` resolves to the same site.
- Client-side routes still fall back to `index.html`.

## Security Notes

- Do not commit private Firebase credentials or service-account material.
- Keep any client-readable Firebase configuration limited to public app configuration.
- Manage Hosting, SSL, and DNS in Firebase Console and your registrar rather than through ad hoc local files.
