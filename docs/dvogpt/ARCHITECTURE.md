# dvoGPT Architecture Blueprint

## Scope

This blueprint defines the architecture direction for Mission Control UI, autonomy controls, onboarding, and post-onboarding dashboard in `apps/dvogpt`.

## System layers

1. **Frontend (Next.js + React)**
   - Mission Control shell and dashboard surfaces.
   - Real-time event rendering (SSE/WebSocket).
   - HITL controls (pause, approve, correct, autonomy level).
2. **Orchestration service**
   - Mission planner/executor coordination.
   - Risk classification and policy gate checks.
   - Failure taxonomy + recovery strategy engine.
3. **Execution layer**
   - Browser automation adapters (Stagehand/Browserbase).
   - Tool connector routing and retries.
4. **Memory/data layer (Firebase RTDB)**
   - Persistent user profile, mission history, forms state, and dashboard aggregates.

## Mission Control UI model

### Primary layout

- **Plan Rail (left):** mission objective, progress checkpoints, blocked items.
- **Work Canvas (center):** active browser/task workspace.
- **Advocate Rail (right):** reasoning feed, confidence dimensions, risk state, controls.

### Realtime event contract (conceptual)

Each mission event should include:

- `missionId`
- `stepId`
- `timestamp`
- `objective`
- `nextAction`
- `riskLevel`
- `confidence` (`actionCertainty`, `sourceReliability`, `reasoningClarity`)
- `status` (`planned`, `executing`, `succeeded`, `failed`, `skipped`)
- `failureType` (optional)
- `recoveryPolicy` (optional)

## Autonomy and safety architecture

### Policy engine

Inputs:

- user autonomy level
- action risk level
- mission mode
- current failure state

Outputs:

- execute now
- require approval
- block and escalate
- switch strategy

### Action risk classes

- **Low:** read/search/scroll.
- **Medium:** navigation, field entry, drafts.
- **High:** submit, share, delete, account/security changes.

### HITL controls

- pause/resume mission
- approve/reject pending action
- one-step correction input
- downgrade autonomy immediately

## Onboarding architecture

### Flow stages

1. Safety and urgency.
2. Legal and case context.
3. Support preferences and autonomy.

### Branching engine

Questions are conditionally activated by profile traits to avoid unnecessary burden and improve relevance.

### Onboarding outputs

- canonical survivor profile
- autonomy preference profile
- safety settings profile
- data completeness score

## Post-onboarding dashboard architecture

### Derived views

- Today priorities
- timeline and deadlines
- forms readiness
- resource tracker
- wellbeing trend (opt-in)
- pet continuity panel

### Data strategy

Store source records in normalized tables; compute dashboard cards from lightweight read models/materialized views.

## Firebase data model

Required conceptual tables:

- `AdvocateMemory`
- `MissionHistory`
- `MissionSteps`
- `OnboardingProfile`
- `OnboardingResponses`
- `DashboardCards`
- `DashboardTasks`
- `DashboardTimeline`
- `SafetyPreferences`
- `UserAutonomySettings`
- `ResourceMatches`
- `FormsWorkspace`
- `WellbeingCheckins`
- `PetContinuity`

## Observability requirements

- Track per-step latency, retries, and recovery path.
- Log policy decisions and approval gates.
- Surface user-facing explanations from the same event stream.

## Security and privacy requirements

- Minimize PII collection by default and use least-privilege table permissions.
- Keep secrets out of source; require environment variables for setup scripts.
- Treat wellbeing and safety data as sensitive and access-controlled.
