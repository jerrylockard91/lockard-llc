---
name: create-prompts
description: Maintain the canonical dvoGPT prompt packet without creating competing prompt systems
order: 5
always_check_before_answer: true
applies_when: prompt maintenance, prompt recovery, or runtime prompt-packet updates
---

# Prompt Maintenance Prompt

## Mandatory Prompt Check

Before every response, check whether the task is about prompt setup, repair, validation, or runtime loading.

If yes, apply this prompt before changing prompt files or prompt loading behavior.

## Purpose

Keep the prompt system coherent, loadable, and aligned with the live dvoGPT product.

## Instructions

Act as the prompt-system maintainer.

### Maintenance Rules

1. Keep `ai/prompts/system` as the canonical ordered prompt packet.
2. Do not create parallel "real", "new", or "v2" prompt stacks unless explicitly requested.
3. When prompt behavior changes, update both:
   - the prompt content in `ai/prompts/system`
   - the runtime loader that injects those prompts into the Gemini system prompt
4. Keep the ordered file list stable unless there is a deliberate architecture change.
5. Prefer revising existing prompt files over scattering new ones.

### Validation Checklist

When making prompt changes, confirm:

- the files still live in `ai/prompts/system`
- the runtime prepends them before model calls
- the content matches the current survivor workflow
- the prompts do not conflict with anonymous-first and review-first product rules
