# DHCP

## Purpose

Document DHCP state, router reservation needs, and PXE-related DHCP behavior.

## Router Reservation Task

Set a DHCP reservation for:

- MAC: `dc:a6:32:a6:eb:8d`.
- Desired IP: `192.168.12.167`.

## Camera Reservation Tasks

The T-Mobile `G5AR/G5SE` gateway did not expose a DHCP reservation workflow through the local status page at `192.168.12.1`.

Camera-side static network settings were configured for TP-Link Tapo cameras instead:

- Device name: `orbit`.
- Location: living room.
- MAC: `98:BA:5F:5F:B7:66`.
- Static IP: `192.168.12.132`.
- Gateway: `192.168.12.1`.
- Subnet mask: `255.255.255.0`.
- DNS: `192.168.12.1`.
- Status: active and reachable after camera restart on 2026-06-20; static settings reconfirmed by user on 2026-06-27.

- Device name: `Explorer`.
- Location: bedroom.
- MAC: `98:BA:5F:5F:A4:F5`.
- Static IP: `192.168.12.243`.
- Gateway: `192.168.12.1`.
- Subnet mask: `255.255.255.0`.
- DNS: `192.168.12.1`.
- Status: configured by user on 2026-06-27; live reachability not yet observed from `lockard-llc`.

If a future router supports DHCP reservations, reserve:

- `192.168.12.132` for Orbit MAC `98:BA:5F:5F:B7:66`.
- `192.168.12.243` for Explorer MAC `98:BA:5F:5F:A4:F5`.

Then consider moving cameras back to DHCP with reservations.

## PXE Proxy DHCP

`dnsmasq` runs in **proxy DHCP mode** on `lockard-llc` — it does not assign IP addresses but provides PXE boot information alongside the router's existing DHCP server.

### How it works

1. Client PXE ROM sends a DHCP discovery broadcast.
2. The router's DHCP server responds with an IP lease.
3. `dnsmasq` (listening on UDP 67 and 4011) responds with PXE boot information:
   - TFTP server address (`192.168.12.167`)
   - Boot filename (`ipxe.pxe` for BIOS, `ipxe-x86_64.efi` for UEFI)
   - iPXE chain-loading hint (option 175)
4. Client downloads the bootloader via TFTP and boots.

### Architecture

- BIOS clients (arch 0x00) → `ipxe.pxe`
- UEFI x64 clients (arch 0x07, 0x09) → `ipxe-x86_64.efi`
- After iPXE loads → chain-loads `menu.ipxe` → branded "Lockard LLC Netboot" menu
- See [netboot/README.md](../netboot/README.md) for full details
