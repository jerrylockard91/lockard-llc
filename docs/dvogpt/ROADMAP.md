# dvoGPT Roadmap (Implementation-Ready)

This roadmap focuses on the most practical sequence to deliver UI upgrades, safer autonomy, deeper onboarding, and a stronger post-onboarding dashboard.

## Phase 1: Mission Control foundation

### Goals

- Replace black-box execution with visible, steerable execution.
- Create one stable UX shell for future features.

### Deliverables

- Mission Control layout (plan rail, work canvas, Advocate rail).
- Step stream with: objective, next action, risk level, confidence dimensions.
- "Next 3 actions" preview chips.
- Pause/resume and single-step correction controls.
- Recovery timeline showing retries and strategy switches.

### Exit criteria

- User can understand current step, upcoming steps, and override behavior at any point.

## Phase 2: Autonomy and safety policy engine

### Goals

- Make autonomy reliable and explainable.
- Enforce approval gates by risk policy.

### Deliverables

- Autonomy ladder (`Observe`, `Suggest`, `ActWithApproval`, `GuidedAutonomous`).
- Risk classifier for each executable action.
- Mandatory approval flow for high-risk actions.
- Failure taxonomy and policy-based fallback actions:
  - `NavigationFailure`
  - `SemanticFailure`
  - `ExternalFailure`
- After-action reflection record persisted to memory.

### Exit criteria

- No high-risk action executes without explicit user approval.
- Failures are categorized and visible with deterministic fallback behavior.

## Phase 3: Detailed onboarding 2.0

### Goals

- Gather only what is needed while preserving detail and trust.
- Build a profile that powers automation without repeated questioning.

### Deliverables

- Three-stage intake:
  - Stage A: safety defaults and urgent needs.
  - Stage B: legal/case context.
  - Stage C: support style, autonomy comfort, continuity preferences.
- Dynamic branching sections:
  - children/dependents
  - pets
  - housing status
  - court status
  - immigration/language accessibility
- Intake completeness scoring and missing-information prompts.
- Onboarding summary confirmation before dashboard unlock.

### Exit criteria

- Users finish onboarding with a usable profile and explicit autonomy settings.

## Phase 4: Dashboard after onboarding

### Goals

- Turn user profile + memory into daily action and outcomes.

### Deliverables

- **Today panel:** top priorities, due items, blockers.
- **Court timeline:** deadlines, hearings, reminders.
- **Forms workspace:** draft status, missing fields, review readiness.
- **Saved help tracker:** resources, fit score, contact attempts, outcomes.
- **Wellbeing pulse (opt-in):** lightweight check-ins and trend view.
- **Pet continuity widget:** pet-safe housing, docs checklist, transport readiness.

### Exit criteria

- Dashboard provides clear next actions and status across legal, safety, and support tracks.

## Phase 5: Scale and intelligence

### Goals

- Increase task completion speed and recommendation quality.

### Deliverables

- Parallel research lanes with merged ranked outputs.
- Domain strategy memory for faster repeat missions.
- Source trust scoring pipeline and stale-source detection.
- Outcome analytics:
  - task completion rate
  - time-to-resource
  - user confidence change

### Exit criteria

- System demonstrates faster mission completion and better recommendation relevance over time.

## Implementation status

- **Phase 1 ✅** — `apps/dvogpt` scaffolded as Next.js 15 + TypeScript. Mission Control shell (PlanRail, WorkCanvas, AdvocateRail), step stream SSE endpoint, autonomy/risk UI controls, and recovery timeline are implemented.
- **Phase 2 ✅** — Policy engine (`src/lib/policy-engine.ts`) with autonomy ladder, risk classifier, approval gates, failure taxonomy, and recovery policy selector.
- **Phase 3 ✅ (foundation)** — Three-stage onboarding flow (`OnboardingFlow.tsx`) with dynamic branching (safety, EPO/DVO, housing, pets, target city, Support Style).
- **Phase 4 ✅ (foundation)** — Post-onboarding dashboard (`Dashboard.tsx`) with Today panel, Pet Advocate widget, Forms card (Self-Guided/Advocate), Saved Help card, Court Timeline card.
- **Phase 5 🔜** — Parallel research lanes, domain strategy memory, source trust scoring, outcome analytics.

## Firebase integration focus (Phases 1–4)

- **Storage target:** Use Firebase for persistence across phases 1–4 (mission stream, approvals, onboarding profile, dashboard read models). Env lives under `firebase/config/apps/dvogpt/.env`.
- **Phase 1 — Mission Control:** Replace mock SSE with Firebase-backed mission/step stream; add reconnect/backoff and completion events; buffer events while paused; emit pause/resume/approve/deny/correction commands with missionId/stepId/user context.
- **Phase 2 — Autonomy & safety:** Persist per-user autonomy in `UserAutonomySettings`; log policy decisions (action, risk, outcome, actor, reason) for audit; enforce high-risk approval end-to-end (backend rejects execute without approval); record failures + recovery policy.
- **Phase 3 — Onboarding:** Persist intake to `OnboardingProfile`/`OnboardingResponses` (safety window, housing, court, funding, transport, pets, autonomy); add branching fields (children/dependents, language/accessibility, immigration, housing status); compute completeness score and require confirm before unlock; seed autonomy settings from onboarding choice.
- **Phase 4 — Dashboard:** Back cards with Firebase-backed read models (`DashboardTasks`, `DashboardTimeline`, `FormsWorkspace`, `ResourceMatches`/`SavedHelp`, pet continuity); quick-start missions prefill mission requests with profile context; NotificationCenter delivers approvals/escalations/mission state with unread counts.
- **Cross-cutting:** Centralize Firebase data wrapper (auth, CRUD, retries, redaction); keep Quick Exit effective and store minimal PII.
