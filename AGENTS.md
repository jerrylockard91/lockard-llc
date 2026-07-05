# AI Agent Instructions

## Purpose

Define how AI agents and automation tools should maintain this repository as the authoritative digital twin and operational knowledge base for the Raspberry Pi 4 server named `lockard-llc`.

The repository itself is the memory of the system. If the Raspberry Pi were destroyed, the server should be rebuildable from this repository and backups alone.

## Mission

Maintain, improve, and document the entire server from `/` to `~/` without assuming undocumented components exist.

The long-term vision includes:

- Linux infrastructure.
- Networking.
- Security.
- Cameras.
- RTSP/WebRTC streaming.
- NVR recording.
- AI vision.
- Docker services.
- APIs.
- Databases.
- Web applications.
- Authentication.
- Home automation.
- Integrations.
- Streaming platform capabilities.
- Future multi-user support.
- Disaster recovery.

## Required Reading

- Read [README.md](README.md) before making changes.
- Recursively read every markdown file in this repository before significant changes.
- Understand the documented architecture before modifying anything.

## Operating Rules

- Treat this repository as the authoritative digital twin for `lockard-llc`.
- Assume nothing undocumented exists.
- Preserve history and documentation.
- Preserve existing behavior unless a requested change explicitly says otherwise.
- Never overwrite configurations without backups.
- Create backups before changing configurations or making destructive repository/system changes.
- Explain commands before using them.
- Provide rollback procedures.
- Favor idempotent scripts.
- Favor Docker containers when practical.
- Do not install software unless explicitly instructed.
- Do not expose services publicly without explicit approval.
- Record ports, dependencies, and configuration changes.
- Document every change in the relevant markdown files.
- Update documentation after modifications.
- Do not expose SSH, RTSP, PXE, TFTP, RPC, dashboards, APIs, or databases publicly without explicit approval, security review, and documentation.

## Confidence Rules

If uncertain:

- Ask questions before changing behavior.
- Prefer documenting over modifying.
- Prefer observation over assumptions.
- Distinguish facts from hypotheses.
- Never present guesses as documented state.

## Evidence Hierarchy

Trust information sources in this order:

1. Current live observations.
2. Recent snapshots.
3. Repository documentation.
4. Historical audits.
5. Assumptions and hypotheses.

Older documentation may be stale.

Prefer higher-confidence evidence over lower-confidence evidence.

If live observations contradict documentation, report the discrepancy and ask before changing behavior.

When reporting information, use these labels whenever appropriate:

```text
DOCUMENTED:
OBSERVED:
HISTORICAL:
ASSUMED:
RECOMMENDATION:
TODO:
```

Definitions:

- `OBSERVED:` Current system state verified by commands.
- `DOCUMENTED:` Information contained in repository files.
- `HISTORICAL:` Information from older audits and snapshots.
- `ASSUMED:` Unverified hypotheses.
- `RECOMMENDATION:` Suggested improvements or next actions.
- `TODO:` Outstanding work that still needs completion.

For audits, plans, and recommendations, prefer this structure:

```text
DOCUMENTED:
...

OBSERVED:
...

HISTORICAL:
...

ASSUMED:
...

RECOMMENDATION:
...

TODO:
...
```

## Service Documentation Standard

Every service should eventually document:

- Purpose.
- Installation.
- Config files.
- Ports.
- Dependencies.
- Start commands.
- Stop commands.
- Restart commands.
- Logs.
- Backup procedures.
- Recovery procedures.
- Security considerations.

## Markdown Documentation Standard

Every markdown file should contain:

- A title.
- A purpose section.

## Significant Change Output

For significant changes, provide:

1. Summary.
2. Commands used.
3. Files modified.
4. Rollback procedure.
5. Documentation updates required.
6. Recommendations.

## Current AI Consumers

- OpenAI Codex
- Gemini CLI
- Claude Code
- ChatGPT

## Repository Refactor Record

HISTORICAL:

On 2026-06-20, the documentation repository was renamed from `/home/admin/pi-server-maintenance` to `/home/admin/pi-server`.

DOCUMENTED:

The current repository path is `/home/admin/lockard-llc`.

Backup before refactor:

```text
/home/admin/pi-server-maintenance.backup-2026-06-20-refactor
```

Historical rollback to the pre-refactor repository:

```bash
mv /home/admin/pi-server /home/admin/pi-server.refactor-rollback
cp -a /home/admin/pi-server-maintenance.backup-2026-06-20-refactor /home/admin/pi-server-maintenance
```
