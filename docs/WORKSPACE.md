# Workspace Overview

This repo is managed using a combination of npm workspaces (for Node.js apps) and Melos (for Flutter apps).

## Scripts & Tools

- `package.json` (root): Manages npm workspaces for `admin/` and `apps/dvogpt/`.
- `pubspec.yaml` + `melos.yaml` (root): Workspace commands for `apps/landing` and `apps/petpass`.
- `firebase/config/apps/`: Client-safe Firebase env files used by Flutter release builds.

## Components

- `admin/`: Shared backend logic, Prisma schema, and Firebase Admin setup.
- `apps/landing/`: Flutter web landing site.
- `apps/dvogpt/`: Next.js survivor-first web app.
- `apps/petpass/`: Flutter app for pet continuity.

## Tests

Tests live with each app.

- Flutter apps: `apps/landing/test/` and `apps/petpass/test/`
- dvoGPT/Admin: Validation runs through `npm run lint`, `npm run typecheck`, and `npm run build` within their respective workspaces.

Common commands from root:

- Flutter workspace: `dart run melos run analyze` and `dart run melos run test`
- Node workspace: `npm install` (installs all), `npm run lint -w apps/dvogpt`, etc.

## Documentation

- Repo architecture: `docs/arch/`
- Workspace/dev/deploy guides: `docs/README.md`, `docs/dev/README.md`, `docs/deploy/README.md`
- Landing docs: `docs/landing/`
- dvoGPT docs: `docs/dvogpt/` and `apps/dvogpt/README.md`
