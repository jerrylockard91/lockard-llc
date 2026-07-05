# Lockard LLC Docs

Lockard LLC is a shared workspace with four primary components:

- `admin/` - The shared Node.js server and Firebase Admin portion.
- `apps/landing` - The live Flutter web landing site at `https://lockard.llc`
- `apps/dvogpt` - The survivor-first Next.js app at `https://dvogpt.lockard.llc`
- `apps/petpass` - A Flutter app root for the PetPass product direction at `https://petpass.help`

## Product Flow

1. `landing` (`https://lockard.llc`): Public trust, mission, and company entry point.
2. `dvoGPT` (`https://dvogpt.lockard.llc`): Flagship survivor-first action and advocacy workspace.
3. `petpass` (`https://petpass.help`): Pet continuity direction with a tracked local Flutter app root.
4. `admin`: Shared backend infrastructure and Firebase management.

## Canonical Structure

- Active app code:
  - `admin/` (Node.js/TypeScript)
  - `apps/landing` (Flutter)
  - `apps/petpass` (Flutter)
  - `apps/dvogpt` (Next.js)
- Managed release/config paths in this repo:
  - `firebase/config/apps/landing`
  - `firebase/config/apps/petpass`
  - `pubspec.yaml`
  - `melos.yaml`
  - `package.json` (root npm workspace)
- AI memory:
  - `ai/codex/memory`
  - `ai/gemini/memory`

## Documentation Map

1. `docs/arch/README.md`: Repo architecture and product shape.
2. `docs/dev/README.md`: Local development workflow for landing, dvoGPT, and admin.
3. `docs/deploy/README.md`: Deployment notes.
4. `docs/WORKSPACE.md`: Workspace layout, validation, and release workflow.
5. `docs/security/README.md`: Security and privacy notes.
