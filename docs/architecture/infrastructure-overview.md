# Lockard LLC Media And AI Platform

## Purpose

This repository is the living documentation and operational knowledge base for the Raspberry Pi 4 server named `lockard-llc`.

The long-term goal is to build a self-hosted platform combining:

* Secure Linux administration
* Camera streaming and recording
* AI-assisted scene analysis
* Web applications and APIs
* Personal live streaming infrastructure
* Authentication and user management
* Future tipping and subscription systems
* Complete documentation and disaster recovery

---

## Documentation Philosophy

Every change gets documented.

Nothing exists without documentation.

The repository should contain enough information to rebuild the entire server from scratch.

This repository serves as:

* Inventory
* Configuration history
* Operations manual
* Disaster recovery manual
* Architecture reference
* Knowledge base
* AI context for Codex, Gemini CLI, Claude Code, and ChatGPT

---

## Current Hardware

Server:

* Raspberry Pi 4
* Hostname: `lockard-llc`
* Debian 13 (Trixie)
* 4 GB RAM
* 128 GB microSD
* Current IP: `192.168.12.167`

Configured Cameras:

* 2 TP-Link Tapo indoor cameras

Planned Cameras:

* 1 Wyze indoor RTSP camera
* 1 Wyze outdoor RTSP camera

---

## Repository Layout

```text
lockard-llc/
  README.md
  AGENTS.md
  VISION.md
  ROADMAP.md
  TODO.md
  ai/
  ai-vision/
  architecture/
  audits/
  cameras/
  coding/
  commands/
  integrations/
  inventory/
  logs/
  netboot/           # PXE netboot server config, bootloaders, and menu scripts
  network/
  scripts/
  security/
  services/
  snapshots/
  web/
```

---

## Long-Term Phases

1. Infrastructure and security
2. RTSP camera gateway
3. Recording and storage
4. AI vision and automation
5. Private streaming platform
6. Public platform expansion

---

## AI Agents

This repository is intended to be consumed by:

* OpenAI Codex
* Gemini CLI
* Claude Code
* ChatGPT

AI agents should:

* Document changes.
* Preserve backups.
* Explain commands.
* Prefer Docker when practical.
* Avoid destructive actions.
* Record ports, dependencies, and configuration changes.
* Update documentation after major modifications.

---

## Goal

If the server is lost, the system should be reproducible from these documents and backups alone.

## Important Documents

* [AGENTS.md](AGENTS.md): operating rules for AI agents and maintainers.
* [VISION.md](VISION.md): long-term platform vision.
* [ROADMAP.md](ROADMAP.md): phased implementation roadmap.
* [TODO.md](TODO.md): current prioritized next steps.
* [audits/](audits/): historical audits and source observations.
* [architecture/overview.md](architecture/overview.md): current architecture summary.
* [commands/common.md](commands/common.md): common maintenance commands.
* [netboot/README.md](netboot/README.md): PXE netboot server documentation.
