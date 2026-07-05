# Security

## Core Rules
1. Never commit secrets.
2. Maintain glass-box transparency: every autonomous action must be observable in the Advocate Brain.
3. HITL priority: high-risk browser actions (for example, form submission) require human-in-the-loop confirmation.

## Secret Locations
- dvoGPT API keys: apps/dvogpt/.env.local
- Firebase configuration: firebase/README.md

## Privacy Model
Survivor data is stored in Firebase-backed services with least-privilege access rules. Emotional state tracking and personal identifiers (name, phone) should remain encrypted or access-restricted and available only within approved advocate session context.
