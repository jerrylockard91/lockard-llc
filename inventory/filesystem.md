# Filesystem Inventory

## Purpose

Document known filesystem layout and intended server data locations.

## Current Documented Storage

- Root disk appears to be SD-card backed at `/dev/mmcblk0p2`.
- Free disk space at audit was about 102 GB.

## Intended Server Data Layout

Use `/srv` for things the server provides to the network:

```text
/srv/
  www/
    default/       # Default nginx site (index.html)
    apps/          # Web applications
    netboot.xyz/   # Self-hosted netboot.xyz web assets (iPXE scripts, bootloaders)
  tftp/
    netboot.xyz/   # Upstream netboot.xyz artifacts (if mirrored here)
    custom/        # Custom iPXE scripts and bootloaders
    src/           # iPXE submenu scripts (main.ipxe, linux.ipxe, etc.)
  backups/
    configs/       # Configuration backups
  scripts/
```

Keep the repository (digital twin) and operational notes in:

```text
/home/admin/lockard-llc/
  netboot/
    artifacts/     # Bootloaders and iPXE scripts (TFTP digital twin)
    config/        # dnsmasq and nginx config (system config digital twins)
    selfhost/      # Lockard LLC netboot.xyz overrides
    upstream/      # Upstream netboot.xyz source clone
    workflows/     # Setup and migration documentation
```

## Camera Storage Warning

Do not use the SD card for continuous recording. Use USB SSD or NAS storage before adding camera recording workloads.
