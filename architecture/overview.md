# Architecture Overview

## Purpose

Summarize the documented architecture of `lockard-llc` without inventing undocumented components.

## Current Documented Roles

- Administration host over SSH.
- Web/reverse proxy host using nginx.
- PXE/TFTP boot host using dnsmasq.

## Current Documented Services

| Service                | Port(s)          | Purpose                        | Status          |
| ---------------------- | ---------------- | ------------------------------ | --------------- |
| `ssh`                  | TCP 22           | Remote administration          | Active          |
| `nginx`                | TCP 80           | Web server                     | Active          |
| `dnsmasq`              | UDP 67, 69, 4011 | PXE/TFTP proxy netboot         | Active, enabled |
| `fail2ban`             | —                | SSH brute-force protection     | Active          |
| `unattended-upgrades`  | —                | Automatic security maintenance | Active          |

## PXE/Netboot Architecture

The PXE netboot service uses a **proxy DHCP model** — the router assigns IP addresses, and `lockard-llc` provides PXE boot information.

### Boot flow

```
Client PXE ROM
  -> Router DHCP (IP lease)
  -> dnsmasq proxy DHCP (UDP 67/4011) + TFTP (UDP 69)
  -> iPXE bootloader (BIOS: ipxe.pxe, UEFI: ipxe-x86_64.efi)
  -> "Lockard LLC Netboot" branded menu
  -> local self-hosted netboot.xyz, public netboot.xyz fallback, or Windows PE
```

### Key components

- **dnsmasq**: DHCP proxy, TFTP server
- **iPXE**: Advanced network bootloader (replaces limited PXE ROM)
- **Custom menu**: Branded "Lockard LLC Netboot" multi-category menu
- **netboot.xyz**: Local self-hosted backend for Linux distribution installers, with public netboot.xyz fallback

See [netboot/README.md](../netboot/README.md) for the full PXE/netboot documentation.

## Planned Direction

The recommended first camera/security stack is:

```text
MediaMTX + nginx + UFW + fail2ban + VPN remote access
```

Recording should not be written continuously to the SD card.
