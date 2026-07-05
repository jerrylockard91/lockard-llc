# Lockard LLC Landing

Flutter landing site for `lockard.llc`.

## Overview

The landing page serves as the public entry point for Lockard LLC, communicating our mission and values while offering a secure way for survivors and partners to get in touch.

## Local Development

1. Install Flutter dependencies:
   ```bash
   flutter pub get
   ```

2. Run locally:
   ```bash
   flutter run -d chrome
   ```

## Firebase Deployment

Deployment is managed via Melos from the repo root:
```bash
dart run melos run deploy:landing
```

Or directly from this directory:
```bash
firebase deploy --only hosting
```

## Structure

- `lib/src/core/`: Shared UI widgets and theme.
- `lib/src/feat/landing/`: Main landing page sections.
- `lib/src/feat/contact/`: Contact form logic.
