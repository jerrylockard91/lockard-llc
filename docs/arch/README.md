# Architecture

## Repo Model

Lockard LLC tracks four primary components in this repo:

- `admin/`: Node.js/TypeScript shared backend logic and Firebase Admin management.
- `apps/landing`: Flutter landing site managed through Melos.
- `apps/petpass`: Flutter app root managed through Melos.
- `apps/dvogpt`: Next.js app with its own npm-based workflow, consuming `@lockard/admin`.

## Product Intent

### Landing

`landing` is the public front door for Lockard LLC and mission messaging.

### dvoGPT

`dvoGPT` is the flagship survivor-first product direction. It uses the `ChatUI` for reduced cognitive load and advocacy.

### admin

`admin` centralizes the shared Prisma schema and server-side logic (AI assist, intake, resource search) that powers all Lockard apps.

### PetPass

`PetPass` is the survivor-pet continuity product direction.

## Domain Map

- `https://lockard.llc` -> landing
- `https://dvogpt.lockard.llc` -> dvoGPT
- `https://petpass.help` -> PetPass
