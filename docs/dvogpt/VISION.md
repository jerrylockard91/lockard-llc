# dvoGPT Vision and Build Direction

## Product mission

dvoGPT is a survivor-first autonomous digital advocate that reduces cognitive load during high-stress legal, safety, housing, and continuity workflows. It is not legal advice and does not directly file orders. It helps users prepare, organize, and complete actions with clear human control.

## Experience principles

1. **Safety first:** Every flow defaults to survivor safety, privacy, and recoverability.
2. **Glass-box autonomy:** The system explains what it is doing, why, and what it will do next.
3. **Human steering at any time:** Users can pause, correct, approve, or downgrade autonomy.
4. **Long-horizon support:** The product should track and assist over months, not single sessions.
5. **Action over chat:** The core value is completing meaningful tasks, not only conversation.

## Core surfaces

1. **Mission Control UI**
   - Left rail: mission plan, checkpoints, blockers.
   - Center: browser/work canvas.
   - Right rail: Advocate Brain (reasoning, confidence, risk, interventions).
2. **Detailed onboarding**
   - Progressive intake with dynamic branching by user context.
   - Safety profile and autonomy preferences captured early.
3. **Post-onboarding dashboard**
   - Daily priorities, court timeline, forms readiness, saved resources, wellbeing pulse, pet continuity.

## Autonomy model

Autonomy is a policy-controlled ladder, not a binary.

- `Observe`: system only reads and recommends.
- `Suggest`: proposes actions with explicit user confirms.
- `ActWithApproval`: executes low/medium risk with approval gates.
- `GuidedAutonomous`: auto-executes low risk, requires explicit approval for high risk.

Risk classes:

- **Low:** reading, searching, scrolling.
- **Medium:** navigation, draft edits, form filling.
- **High:** submissions, account changes, data sharing, destructive actions.

## Trust and explainability

dvoGPT should report confidence as dimensions, not one score:

- `actionCertainty`: confidence that an interaction target is correct.
- `sourceReliability`: trust rating for external content/source.
- `reasoningClarity`: internal consistency of the chosen strategy.

Every mission step should also include a short "why this step" note and an optional "what could go wrong" panel.

## Memory goals (12-month support horizon)

Persistent memory should store:

- Safety profile and communication constraints.
- Key dates, tasks, and deadlines.
- Resource interactions and fit outcomes.
- Completed and blocked mission patterns.
- Emotional and wellbeing trend snapshots (opt-in).

## Build reality in this repository

`apps/dvogpt` is now a real Next.js 15 + TypeScript app. Phase 1 (Mission Control) and Phase 2 (policy engine) are implemented. Phase 3 onboarding and Phase 4 dashboard have functional foundations. Run `npm install && npm run dev` from `apps/dvogpt` to start the app locally.
