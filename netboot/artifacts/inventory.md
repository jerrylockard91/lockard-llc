# Lockard LLC Netboot - Artifact Inventory

## Purpose

Record every file in `artifacts/` — its source, version, checksum, and purpose — so the PXE boot environment is reproducible.

## Bootloaders

| File                   | Source                         | Version    | Checksum (SHA256) | Purpose                                     |
| ---------------------- | ------------------------------ | ---------- | ----------------- | ------------------------------------------- |
| `ipxe.pxe`             | Tiny PXE Server `files/`       | ipxe build | TBD               | BIOS PXE bootstrap (arch 0x00)              |
| `ipxe-x86_64.efi`      | Tiny PXE Server `files/`       | ipxe build | TBD               | UEFI x64 PXE bootstrap (arch 0x07, 0x09)   |
| `ipxe-undionly.kpxe`   | Tiny PXE Server `files/`       | ipxe build | TBD               | Fallback for problematic BIOS NICs          |
| `wimboot`              | Tiny PXE Server `files/`       | latest     | TBD               | Windows PE kernel (chainloads bootmgr)      |
| `bootmgr`              | Tiny PXE Server `files/`       | Windows    | TBD               | Windows Boot Manager (BIOS)                 |
| `bootmgr.efi`          | Tiny PXE Server `files/`       | Windows    | TBD               | Windows Boot Manager (UEFI)                 |

## iPXE Scripts (Lockard LLC Netboot)

| File               | Purpose                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `menu.ipxe`        | Entry point — chain-loaded by iPXE after DHCP                                                                      |
| `src/main.ipxe`    | Branded main menu with category navigation                                                                         |
| `src/linux.ipxe`   | Linux distribution submenu (chains to local netboot.xyz first, public netboot.xyz fallback second)                 |
| `src/windows.ipxe` | Windows PE boot (wimboot + bootmgr)                                                                                |
| `src/tools.ipxe`   | Utility tools (iPXE shell, reboot, poweroff)                                                                       |
| `src/custom.ipxe`  | Placeholder for future custom boot entries                                                                         |

## Migration Notes

- Files were sourced from the retired Windows Tiny PXE Server at `C:\Users\jerry\dev-tools\pxesrv\files\`
- Removed: GRUB, syslinux, ISCSIConsole, PHP/VBS/Python boot scripts, Ubuntu/Debian/OpenSUSE installer configs, memdisk, memtest
- Added: Custom branded iPXE menu scripts in `src/`
- Linux distro installers now prefer the local Lockard LLC self-hosted netboot.xyz endpoint and retain `https://boot.netboot.xyz` as fallback
