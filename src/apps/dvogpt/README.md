# dvoGPT - Digital Advocate

Next.js flagship survivor-first advocacy workspace.

## Overview

dvoGPT is a digital advocate that reduces cognitive load during high-stress legal, safety, and housing workflows. It provides a secure `ChatUI` that is profile-aware and integrates with shared support resources.

## Local Development

1. Bootstrap the workspace (from repo root):
   ```bash
   npm install
   ```

2. Run the frontend:
   ```bash
   npm run dev
   ```

Note: ensure the shared `admin` server is running if you need backend connectivity.

## Tech Stack

- **Framework**: Next.js 15
- **UI**: Tailwind CSS + Lucide Icons
- **Backend**: Consumes `@lockard/admin` shared library.

## Structure

- `app/chat-ui/`: Core workspace UI (Left/Right panels).
- `app/api/`: Wrapper routes calling the shared `admin` backend.
