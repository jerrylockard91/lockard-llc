# AI Memory Bank (Lockard LLC)

This file is the canonical shared memory for both Codex CLI and Gemini CLI.

## Current repo truth

- Active local apps:
  - `apps/landing` (Flutter web)
  - `apps/petpass` (Flutter)
  - `apps/dvogpt` (Next.js + TypeScript)
- Flutter workspace roots are defined in root `pubspec.yaml` under `workspace`:
  - `apps/landing`
  - `apps/petpass`
- Melos scripts currently live in `melos.yaml`.
- dvoGPT uses an independent Node/npm workflow and is not managed by Melos scripts.

## Runtime and config paths

- Firebase env templates:
  - `firebase/config/apps/landing/.env.example`
  - `firebase/config/apps/petpass/.env.example`
  - `firebase/config/apps/dvogpt/.env.example`
- Landing Hosting config:
  - `apps/landing/firebase.json`
  - `apps/landing/.firebaserc`
- dvoGPT Firebase RTDB integration:
  - `apps/dvogpt/src/lib/firebase-rtdb.ts`
  - `apps/dvogpt/src/lib/workspace-store.ts`
  - `apps/dvogpt/src/lib/config/runtime-config.ts`

## Tech snapshot

### landing

- Stack: Flutter + Dart, Firebase Core.
- Hosting: Firebase Hosting site `main-lockard`.
- Build output: `apps/landing/build/web`.
- Direct deploy command (from `apps/landing`):
  - `npx firebase deploy --only hosting`

### petpass

- Stack: Flutter + Dart, Firebase Core.
- Build output: `apps/petpass/build/web`.
- Repo-level Hosting deploy is not yet configured for petpass.

### dvogpt

- Stack: Next.js 15, React 18, TypeScript, Firebase SDK, Gemini SDK.
- Primary scripts:
  - `npm run dev`
  - `npm run lint`
  - `npm run type-check`
  - `npm run build`
- Product runtime mode: assistant-first support flow; computer-use workflow is currently paused and represented as coming soon in UI.

## Command reality

- Root Flutter checks:
  - `dart pub get`
  - `dart run melos run get`
  - `dart run melos run analyze`
  - `dart run melos run test`
  - `dart run melos run format`
- If `dart run melos run ...` fails with `NoScriptException`, treat root `pubspec.yaml` Melos config as out of sync with `melos.yaml` and fix before relying on scripted runs.

## Prompt execution policy

Before any AI response, load and apply `ai/prompts/system/README.md` and follow its mandatory ordered prompt check.

## Naming policy

Preserve approved survivor-facing UI language exactly:

- `Home`
- `Support Style`
- `Self-Guided`
- `Advocate`
- `Saved Help`
- `My Forms`
- `Review Forms`
- `Pet Advocate`
- `PetPass`

## Memory consistency policy

- Codex and Gemini memory must stay mirrored.
- Keep memory aligned to current code, not old roadmap assumptions.
- Remove stale references to deprecated tooling or paths.
- Never store secrets in memory.

