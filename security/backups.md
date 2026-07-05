# Backups

## Purpose

Document backup targets and backup procedures for `lockard-llc`.

## Recommended Config Backup Targets

- `/etc/nginx`.
- `/etc/dnsmasq.conf`.
- `/etc/dnsmasq.d`.
- `/etc/ssh/sshd_config`.
- `/etc/ufw`.
- `/home/admin/lockard-llc`.
- `/srv/www/netboot.xyz` after self-hosted netboot.xyz is deployed.

## Suggested Destination

```text
/srv/backups/configs/
```

## Repository Refactor Backup

Before the 2026-06-20 repository refactor, a full copy was created at:

```text
/home/admin/pi-server-maintenance.backup-2026-06-20-refactor
```

## Current Repository Backup Target

DOCUMENTED:

- Current repository path: `/home/admin/lockard-llc`.

RECOMMENDATION:

- Create a fresh backup of `/home/admin/lockard-llc` before broad documentation refactors, netboot deployment, or live configuration changes.
