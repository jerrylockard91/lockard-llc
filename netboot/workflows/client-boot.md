# Client PXE Boot Guide

## Purpose

Explain how to boot a client machine from the `lockard-llc` PXE netboot server.

## Prerequisites

- Client machine must support PXE boot (BIOS/UEFI setting)
- Client must be on the same LAN (192.168.12.0/24)
- `lockard-llc` PXE server must be online and dnsmasq running

## Boot Procedure

1. Enter the client machine's boot menu (usually F12, F2, Del, or Esc during power-on)
2. Select the **Network Boot** or **PXE Boot** option
3. The client will:
   - Get an IP from the router's DHCP
   - Receive PXE proxy info from `lockard-llc`
   - Download the appropriate bootloader via TFTP
4. The "Lockard LLC Netboot" branded menu appears

## Menu Navigation

| Key | Action              |
| --- | ------------------- |
| `l` | Linux Distributions |
| `w` | Windows PE          |
| `t` | Utilities           |
| `s` | iPXE Shell          |
| `x` | Exit to BIOS        |

## Troubleshooting

### "No boot filename received" or PXE fails

- Ensure dnsmasq is running: `sudo systemctl status dnsmasq`
- Check ports: `sudo ss -tulpn | grep -E ':67|:69|:4011'`
- Verify TFTP root: `ls -la /srv/tftp/`

### iPXE loads but menu doesn't appear

- Ensure `menu.ipxe` exists in TFTP root
- Check dnsmasq option 175 is set correctly in config

### Local netboot.xyz fails

- Confirm nginx serves the local endpoint: `curl -I http://192.168.12.167/netboot.xyz/`
- Confirm generated files exist in `/srv/www/netboot.xyz/`
- Use the public fallback entry if the local self-host endpoint has not been built yet

### Windows PE fails

- A `boot.wim` must be placed in `/srv/tftp/sources/`
- `boot.wim` is not included in the repo — generate from a Windows installation media

## SSH into the Pi

```bash
ssh admin@192.168.12.167
ssh admin@lockard-llc.lan
```
