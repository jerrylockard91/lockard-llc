# Lockard LLC Netboot

## Purpose

This directory is the digital twin and operational documentation for the PXE network boot service running on the `lockard-llc` Raspberry Pi.

## Quick Start

```bash
# SSH into the Pi
ssh admin@192.168.12.167

# Start and enable dnsmasq
sudo systemctl enable --now dnsmasq

# Verify PXE ports are listening
sudo ss -tulpn | grep -E ':67|:69|:4011'
```

## Architecture

```
Client PXE Boot
    |
    v
DHCP broadcast
    |
    v
lockard-llc dnsmasq (proxy DHCP, UDP 67/4011)
    |
    v
TFTP (UDP 69) delivers:
  BIOS:     ipxe.pxe
  UEFI x64: ipxe-x86_64.efi
    |
    v
iPXE loads → menu.ipxe → src/main.ipxe
    |
    v
  +-- Linux Distributions (chains to local netboot.xyz, with public fallback)
  +-- Windows PE (wimboot + bootmgr)
  +-- Utilities (iPXE shell, reboot, poweroff)
  +-- Custom (placeholder for future additions)
```

## Directories

| Path                    | Contents                                                      |
| ----------------------- | ------------------------------------------------------------- |
| `config/`               | dnsmasq configuration files                                   |
| `artifacts/`            | Bootloaders (ipxe.pxe, ipxe-x86_64.efi, wimboot, etc.)        |
| `artifacts/src/`        | iPXE menu scripts (main.ipxe, linux.ipxe, windows.ipxe, etc.) |
| `selfhost/`             | Lockard LLC netboot.xyz self-hosting overrides and workflow   |
| `upstream/netboot.xyz/` | Shallow clone of upstream netboot.xyz source                  |
| `workflows/`            | Setup, client, and migration documentation                    |

## Access

- **SSH**: `ssh admin@192.168.12.167` or `ssh admin@lockard-llc.lan`
- **TFTP root**: `/srv/tftp/`
- **Config**: `/etc/dnsmasq.d/pxe.conf`
- **Repo**: `/home/admin/lockard-llc/netboot/`

## Self-Hosted netboot.xyz

DOCUMENTED:

- Upstream source: `netboot/upstream/netboot.xyz`
- Lockard overrides: `netboot/selfhost/lockard-netbootxyz-overrides.yml`
- Intended web root: `/srv/www/netboot.xyz`
- Intended LAN URL: `http://192.168.12.167/netboot.xyz/`
- Brand/domain: `Lockard LLC` and `lockard.tech`

RECOMMENDATION:

- Keep iPXE chain URLs on the LAN IP until `boot.lockard.tech` is explicitly configured for LAN clients.
- Keep public `https://boot.netboot.xyz` as a fallback menu option.

See [selfhost/README.md](selfhost/README.md) for build, deployment, verification, and rollback steps.
