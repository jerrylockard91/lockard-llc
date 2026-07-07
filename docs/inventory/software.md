# Software Inventory

## Purpose

Record documented installed and absent software on `lockard-llc`.

## Installed At Audit

- nginx.
- fail2ban.
- ufw.
- unattended-upgrades.
- ffmpeg.
- vlc.
- v4l-utils.
- dnsmasq.
- rpcbind.
- Raspberry Pi desktop/GUI stack.

## Not Installed At Audit

- Docker.
- Podman.
- coturn.
- MediaMTX.

## Netboot Artifacts

PXE boot files are deployed to `/srv/tftp/` and mirrored in the repo at `netboot/artifacts/`:

| File | Version/Source | Size |
|---|---|---|
| `ipxe.pxe` | Tiny PXE Server (migrated) | 332 KB |
| `ipxe-x86_64.efi` | Tiny PXE Server (migrated) | 1,003 KB |
| `ipxe-undionly.kpxe` | Tiny PXE Server (migrated) | 68 KB |
| `wimboot` | Tiny PXE Server (migrated) | 50 KB |
| `bootmgr` | Tiny PXE Server (migrated) | 495 KB |
| `bootmgr.efi` | Tiny PXE Server (migrated) | 3,039 KB |

iPXE menu scripts in `netboot/artifacts/src/`: custom branded "Lockard LLC Netboot" menu system.

Self-hosted netboot.xyz source is cloned at `netboot/upstream/netboot.xyz` at commit `5a21a4be33e089ea6cd334e48574e04c9a2a7ccd`.

## FFmpeg Notes

FFmpeg version at audit:

```text
ffmpeg version 7.1.4-0+deb13u1+rpt1
```

Capabilities observed included `libx264`, `libx265`, `libvpx`, `libopus`, `libsrt`, `librist`, `libssh`, `v4l2-request`, and ARM NEON.
