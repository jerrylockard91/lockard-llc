# Lockard LLC Monorepo

The unified workspace for survivor-focused advocacy products.

## Overview

Lockard LLC builds safety-first, trauma-informed technology to support survivors and their families.

- **`apps/landing`**: The public front door. A Flutter web application that communicates our mission, values, and provides a secure contact path.
- **`apps/dvogpt`**: The flagship digital advocate. A Next.js application providing a secure `ChatUI` for triage, planning, and resource navigation.
- **`admin`**: The shared engine. A Node.js backend that centralizes AI logic, Prisma schemas, and Firebase Admin management for the entire ecosystem.
- **`apps/petpass`**: Survivor-pet continuity. A Flutter application focused on pet safety and records.

## Quick Start

1. **Bootstrap Node Workspaces**:
   ```bash
   npm install
   ```

2. **Bootstrap Flutter Workspaces**:
   ```bash
   dart pub get
   dart run melos run get
   ```

3. **Start Development**:
   - Shared Server: `npm run dev -w admin`
   - dvoGPT: `npm run dev -w apps/dvogpt`
   - Landing: `dart run melos run landing:web`

## Documentation

Detailed guides are available in the `docs/` directory:
- [Workspace Overview](docs/WORKSPACE.md)
- [Architecture](docs/arch/README.md)
- [Development Guide](docs/dev/README.md)
- [Deployment Guide](docs/deploy/README.md)
