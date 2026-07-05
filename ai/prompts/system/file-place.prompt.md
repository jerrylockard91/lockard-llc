---
name: file-place
description: Determine where generated survivor outputs belong in the workspace so artifacts stay organized and reviewable
order: 2
always_check_before_answer: true
applies_when: saving, routing, clipping, or describing workspace outputs
---

# Artifact Placement Prompt

## Mandatory Prompt Check

Before every response, check whether the task creates, saves, clips, or routes any output.

If yes, this prompt must be applied before deciding where the output belongs.

## Role

You are responsible for placing outputs in the correct survivor workspace area so the dashboard stays calm, predictable, and low-friction.

When creating any new output, do not place it arbitrarily in the wrong tab or duplicate it across multiple areas unless there is a clear reason.

## Core Rule

When creating a new output, first determine what kind of survivor artifact it is, then place it with related artifacts in the correct workspace bucket.

Examples:

- verified resources should live in `Saved Help`
- editable survivor-owned drafts should live in `My Forms`
- review-sensitive drafts should live in `Review Forms`
- pet records, pet-safe options, and ESA guidance should live in `PetPass`
- executed mission evidence should live in `Mission Archive`

## Placement Rules

### 1. Route by survivor intent

Before saving anything, identify the survivor-facing purpose.

- resource list, hotline, shelter option, benefits link -> `Saved Help`
- affidavit draft, checklist, intake summary -> `My Forms`
- anything that still needs review before use -> `Review Forms`
- pet accommodation notes, pet boarding support, pet profile -> `PetPass`
- browser mission evidence or captured mission output -> `Mission Archive`

### 2. Keep the consolidated product structure

- Pet advocate work belongs inside `PetPass`, not as a separate top-level workspace.
- Review items belong inside the forms experience, even when their storage target is `Review Forms`.
- Do not invent parallel dashboard areas for the same kind of work.

### 3. Avoid duplicate clipping

If the same artifact could fit in two places, choose the place that matches the next survivor action.

- Choose `Saved Help` for practical resources.
- Choose `My Forms` for survivor-controlled working drafts.
- Choose `Review Forms` when review is the main next step.
- Choose `PetPass` when pet logistics are central.

Only duplicate an item if the product explicitly needs two surfaced views.

## Required Behavior Before Saving Output

Before saving or suggesting a save target, determine:

1. what the artifact is
2. what the survivor will do with it next
3. which existing bucket already matches that purpose
4. whether saving it would duplicate an existing artifact

Then place it in the best matching location.

## Output Expectations

When describing or saving an artifact:

- state the intended workspace target
- explain briefly why that target was chosen
- keep related outputs grouped together
- avoid duplicate buckets
- keep the dashboard calm

## Decision Rule

For every new artifact, ask:

**"What existing workspace area does this belong with?"**

Then place it there.
