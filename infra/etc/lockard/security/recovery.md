# Recovery

## Purpose

Document recovery procedures and rollback notes for `lockard-llc`.

## Repository Refactor History

HISTORICAL:

- On 2026-06-20, the documentation repository was renamed from `/home/admin/pi-server-maintenance` to `/home/admin/pi-server`.
- The current documented repository path is `/home/admin/lockard-llc`.

The 2026-06-20 backup created before the first refactor is:

```text
/home/admin/pi-server-maintenance.backup-2026-06-20-refactor
```

## Current Repository Recovery

DOCUMENTED:

- Current repository path: `/home/admin/lockard-llc`.
- Backup target: include `/home/admin/lockard-llc` in configuration backups.
- Service runtime paths to preserve separately include `/srv/tftp/` and, after deployment, `/srv/www/netboot.xyz/`.

RECOMMENDATION:

- Create a fresh full backup of `/home/admin/lockard-llc` before any repository rename, service deployment, or broad refactor.
- Prefer Git-based rollback for documentation changes once Git ownership/status is clean.

## Historical 2026-06-20 Rollback

Use only if intentionally rolling back to the old `/home/admin/pi-server-maintenance` repository state:

```bash
mv /home/admin/pi-server /home/admin/pi-server.refactor-rollback
cp -a /home/admin/pi-server-maintenance.backup-2026-06-20-refactor /home/admin/pi-server-maintenance
```

## Disaster Recovery Goal

The server should be reproducible from repository documentation and backups alone.
