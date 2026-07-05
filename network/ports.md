# Ports

## Purpose

Track documented listening ports and planned service ports for `lockard-llc`.

## Currently Listening Ports

| Port | Protocol | Service | Purpose | Status |
|------|----------|---------|---------|--------|
| `22` | TCP | SSH | Remote administration | Listening |
| `80` | TCP | nginx | Web server; planned self-hosted netboot.xyz HTTP endpoint | Listening |
| `67` | UDP | dnsmasq | DHCP/PXE proxy | Listening |
| `69` | UDP | dnsmasq | TFTP (boot file delivery) | Listening |
| `4011` | UDP | dnsmasq | PXE proxy (alternative port) | Listening |

## Inactive / Not Listening

These services are installed but not currently providing service:

| Port | Protocol | Service | Note |
|------|----------|---------|------|
| `111` | TCP/UDP | rpcbind | Inactive — disabled |
| `5353` | UDP | Avahi/mDNS | Inactive — avahi-daemon not running |

## PXE Ports

The three UDP ports `67`, `69`, and `4011` are all served by `dnsmasq` and are required for PXE network boot:

- **UDP 67/4011**: Proxy DHCP — listens for PXE client discovery broadcasts and responds with boot file information
- **UDP 69**: TFTP — serves bootloaders (`ipxe.pxe`, `ipxe-x86_64.efi`) and iPXE menu scripts

The local self-hosted netboot.xyz menu assets are intended to use nginx on TCP `80` at `http://192.168.12.167/netboot.xyz/`.

## Planned MediaMTX Defaults To Check If Installed Later

- TCP `8554`: RTSP.
- TCP `8889`: WebRTC HTTP endpoint.
- UDP `8189`: WebRTC ICE.

## Public Exposure Warning

Do not forward SSH, RTSP, PXE, TFTP, netboot HTTP assets, dashboards, APIs, or RPC ports to the internet without explicit hardening and documentation.
