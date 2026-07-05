# VS Code Workspace

## Purpose

Document the VS Code workspace configuration for maintaining the `lockard-llc` digital twin.

## Workspace Files

- `.vscode/settings.json`: canonical workspace settings for this repository.
- `.vscode/extensions.json`: recommended extensions for documentation, shell scripts, Git, Remote SSH, Python, and future Docker work.
- `.vscode/tasks.json`: convenience tasks for documented scripts in `scripts/`.
- `lockard-llc.code-workspace`: lightweight workspace entry point for opening the repository.

No `.vscode/launch.json` is currently needed because no runnable application entrypoint is documented.

## Recommended Extensions

- Markdown authoring: Markdown All in One and markdownlint.
- Git review: GitLens.
- Remote administration: Remote SSH.
- Scripts and future development: ShellCheck, Python, and Docker.

These recommendations match the documented repository scope: Markdown documentation, Bash maintenance scripts, SSH-based administration, and planned Python/Docker development.

## Tasks

The workspace tasks run scripts through `bash` so they do not depend on executable file bits:

```bash
bash scripts/audit.sh
bash scripts/backup.sh
bash scripts/health.sh
bash scripts/update.sh
```

The scripts are placeholders today. Implement each script idempotently before relying on it for real maintenance.

## Search And Explorer Behavior

Backup markdown files are hidden from Explorer and search with `**/*.backup-*`.

Search also excludes `.gemini/skills/**` because it duplicates `.agents/skills`, and excludes large binary netboot artifacts. These files remain in the repository; they are only removed from routine VS Code search results.
