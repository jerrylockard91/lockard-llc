# Lockard LLC Admin & Shared Server

This directory contains the shared backend logic, Prisma schema, and Firebase configuration for the Lockard LLC ecosystem.

## Structure

- `src/` - TypeScript source code (Logic moved from dvoGPT)
- `prisma/` - Database schema and migrations
- `firebase.json` & `.firebaserc` - Firebase configuration

## Shared Server

The shared server is an Express application that provides API endpoints for:
- Intake submissions
- AI assistance (dvoGPT)
- Resource searching

To run the server:
```bash
npm install
npm run dev
```

## Library Usage

This package is also available as a workspace library `@lockard/admin`.
Other apps in the monorepo (like `apps/dvogpt`) can import logic directly:

```typescript
import { saveIntake } from '@lockard/admin';
```

## Firebase

Firebase Admin SDK is initialized in `src/firebase.ts`. 
Ensure you have service account credentials configured if running outside of GCP/Firebase environments.
