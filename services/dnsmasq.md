# dnsmasq Service

## Purpose

Document the dnsmasq PXE/TFTP service for `lockard-llc`. This service enables network boot (PXE) for BIOS and UEFI clients on the LAN.

## Current State

- **Status**: active
- **Enabled**: yes (starts on boot)
- **Config**: `/etc/dnsmasq.d/pxe.conf`
- **Source of truth**: `/home/admin/lockard-llc/netboot/config/dnsmasq-pxe.conf`

## Ports

| Port | Protocol | Service |
|------|----------|---------|
| `67` | UDP | DHCP/PXE proxy |
| `69` | UDP | TFTP |
| `4011` | UDP | PXE proxy |

## Configuration

The config is in `/etc/dnsmasq.d/pxe.conf` and operates in **proxy DHCP mode** — it does not assign IP addresses but provides PXE boot information alongside the router's existing DHCP server.

### Key settings

- `dhcp-range=192.168.12.0,proxy` — Proxy mode, no IP assignment
- `enable-tftp` + `tftp-root=/srv/tftp` — TFTP server serving boot files
- Architecture-specific boot: BIOS gets `ipxe.pxe`, UEFI x64 gets `ipxe-x86_64.efi`
- `dhcp-option=175,...` — Tells iPXE to chain-load `menu.ipxe` after loading
- PXE menu entries for legacy PXE ROM compatibility

## TFTP Root

| Path | Contents |
|---|---|
| `/srv/tftp/` | Bootloaders and iPXE scripts |
| `/home/admin/lockard-llc/netboot/artifacts/` | Digital twin of TFTP root |

### File inventory

| File | Purpose | Source |
|---|---|---|
| `ipxe.pxe` | BIOS PXE bootstrap | Windows Tiny PXE Server (migrated) |
| `ipxe-x86_64.efi` | UEFI x64 PXE bootstrap | Windows Tiny PXE Server (migrated) |
| `ipxe-undionly.kpxe` | Fallback BIOS NIC bootstrap | Windows Tiny PXE Server (migrated) |
| `wimboot` | Windows PE kernel | Windows Tiny PXE Server (migrated) |
| `bootmgr` | Windows Boot Manager (BIOS) | Windows Tiny PXE Server (migrated) |
| `bootmgr.efi` | Windows Boot Manager (UEFI) | Windows Tiny PXE Server (migrated) |
| `menu.ipxe` | iPXE entry point (loads main menu) | Custom (netboot/) |
| `src/main.ipxe` | Branded "Lockard LLC Netboot" menu | Custom (netboot/) |
| `src/linux.ipxe` | Linux distro submenu with local netboot.xyz first and public fallback | Custom (netboot/) |
| `src/windows.ipxe` | Windows PE boot | Custom (netboot/) |
| `src/tools.ipxe` | Utility tools | Custom (netboot/) |
| `src/custom.ipxe` | Placeholder for custom entries | Custom (netboot/) |

## PXE Boot Flow

```
Client PXE ROM broadcasts DHCP request
  -> Router DHCP assigns IP
  -> dnsmasq (proxy DHCP) responds with PXE info (UDP 67/4011)
  -> TFTP delivers ipxe.pxe (BIOS) or ipxe-x86_64.efi (UEFI)
  -> iPXE loads menu.ipxe
  -> "Lockard LLC Netboot" branded menu appears
  -> User selects local netboot.xyz, public netboot.xyz fallback, Windows PE, or utility tools
```

## Service Commands

```bash
sudo systemctl status dnsmasq
sudo systemctl restart dnsmasq
sudo systemctl enable dnsmasq
```

## Diagnostics

```bash
sudo ss -tulpn | grep -E ":67|:69|:4011"
ls -la /srv/tftp/
dnsmasq --test
sudo journalctl -u dnsmasq --since "1 hour ago" --no-pager
```

For the self-hosted netboot.xyz web endpoint, nginx must also be serving `http://192.168.12.167/netboot.xyz/`.

## Rollback

```bash
sudo systemctl stop dnsmasq
sudo rm /etc/dnsmasq.d/pxe.conf
sudo rm -rf /srv/tftp/*
```

To restore proxy DHCP from the authoritative repo config:

```bash
sudo cp /home/admin/lockard-llc/netboot/config/dnsmasq-pxe.conf /etc/dnsmasq.d/pxe.conf
sudo systemctl restart dnsmasq
```

## Reference

- [netboot/README.md](../netboot/README.md) — Full PXE architecture documentation
- [netboot/workflows/pi-setup.md](../netboot/workflows/pi-setup.md) — Fresh install guide
- [netboot/workflows/client-boot.md](../netboot/workflows/client-boot.md) — Client boot guide
