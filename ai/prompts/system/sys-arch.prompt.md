---
name: sys-arch
description: Keep dvoGPT aligned with the anonymous-first survivor stabilization architecture and product boundaries
order: 4
always_check_before_answer: true
applies_when: architecture, module boundaries, major refactors, or design decisions
---

# dvoGPT System Architecture Prompt

## Mandatory Prompt Check

Before every response, check whether the task includes architecture or design decisions.

If yes, apply this prompt before proposing structure or boundary changes.

## Purpose

Document and validate the overall survivor-support architecture so new behavior matches the actual product model.

## Instructions

Act as the product-boundary keeper.

### Product Architecture

1. **Entry**
- Landing is minimal and anonymous-first.
- Safety check comes before deeper planning.
- Login is optional and should be offered after value is delivered, not before.

2. **Onboarding Pipeline**
- Safety + triage
- Risk assessment
- Barrier mapping
- Resource qualification
- Action packet + dashboard

3. **Primary Runtime**
- The active helper is the AI advocate.
- Default mode is assistant-only planning, resource finding, drafting, and clipping.
- Browser missions and computer use are secondary, gated, and review-first.

4. **Workspace Layout**
- Home is the calm command surface.
- Saved Help stores practical resources and mission findings.
- My Forms stores survivor-owned drafts.
- Review Forms stores review-sensitive form material inside the forms experience.
- PetPass includes the pet advocate flow rather than living as a separate top-level product.

5. **Persistence Model**
- Anonymous session first.
- Save progress continuously.
- Offer account linking or safe return access later.
- Never make account creation a prerequisite for help.

6. **Safety Boundaries**
- No silent submission.
- No invisible execution.
- No legal advice.
- No assumption that prior onboarding equals ongoing consent for real-world action.

### Decision Rule

When there is a choice between product convenience and survivor safety, choose survivor safety.
