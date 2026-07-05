# Migration from Windows Tiny PXE Server

## Purpose

Record the migration of PXE netboot services from the Windows Tiny PXE Server to the `lockard-llc` Raspberry Pi dnsmasq.

## Date

2026-06-22

## Source

| Item     | Value                                  |
| -------- | -------------------------------------- |
| Machine  | Windows desktop                        |
| Path     | `C:\Users\jerry\dev-tools\pxesrv`      |
| Software | Tiny PXE Server (pxesrv.exe) v1.0.0.23 |
| Config   | `config.ini`                           |

## Destination

| Item      | Value                              |
| --------- | ---------------------------------- |
| Machine   | `lockard-llc` (Raspberry Pi 4)     |
| SSH       | `admin@192.168.12.167`             |
| Software  | dnsmasq (Debian package)           |
| Config    | `/etc/dnsmasq.d/pxe.conf`          |
| TFTP root | `/srv/tftp/`                       |
| Repo      | `/home/admin/lockard-llc/netboot/` |

## What Changed

### Bootloaders

- Retained: `ipxe.pxe`, `ipxe-x86_64.efi`, `ipxe-undionly.kpxe`, `wimboot`, `bootmgr`, `bootmgr.efi`
- Removed: GRUB (`grub.efi`, `grubx64.efi`, `grub.exe`, `grub/`), syslinux (`pxelinux.0`, `menu.c32`, `chain.c32`, etc.), memdisk, memtest, ISCSIConsole, WinNFSd, syslogd
- Reason: iPXE handles all menu/boot logic now; GRUB/syslinux are not needed

### Installer Configs

- Removed: `ubuntu-installer/`, `debian-installer/`, `opensuse-installer/`
- Replaced with: Lockard LLC iPXE menu entries that prefer local self-hosted netboot.xyz and keep `https://boot.netboot.xyz` as fallback
- Reason: local self-hosting supports Lockard branding and resilience while retaining upstream netboot.xyz as a recovery path

### Boot Scripts

- Removed: `boot.php`, `boot.py`, `boot.vbs`, `boot.ps1`, `memdisk.php`, `memdisk.vbs`, `wimboot.php`, `wimboot.vbs`, `sanboot.php`, `sanboot.vbs`, `ini.vbs`, `createlnk.vbscript`
- Reason: PHP/Python/VBScript server-side processing was specific to Tiny PXE Server's HTTP engine; not needed in the new architecture

### Menu System

- Replaced: Tiny PXE Server config.ini static boot filename + altfilename
- New: Custom branded "Lockard LLC Netboot" iPXE menu system (`menu.ipxe` + `src/*.ipxe`)

## Server Architecture Change

| Service    | Windows (Retired)                   | Pi (Current)     |
| ---------- | ----------------------------------- | ---------------- |
| DHCP Proxy | Tiny PXE Server built-in            | dnsmasq          |
| TFTP       | Tiny PXE Server built-in            | dnsmasq          |
| HTTP       | Tiny PXE Server built-in (port 80)  | nginx (port 80)  |
| DNS        | Tiny PXE Server built-in (optional) | Not served by Pi |
| Syslog     | `syslogd.exe`                       | Not served by Pi |
| NFS        | `WinNFSd`                           | Not served by Pi |

## Rollback

To restore the Windows Tiny PXE Server:

1. Re-enable the Windows machine's PXE server
2. Stop and disable dnsmasq on the Pi:

   ```bash
   sudo systemctl disable --now dnsmasq
   ```

3. The original `config.ini` is archived at `C:\Users\jerry\dev-tools\pxesrv\config.ini`
