# Next Steps

## Purpose

Track current prioritized work for `lockard-llc` without changing the underlying system until each task is intentionally executed and documented.

## High Priority

1. Move the Pi to wired Ethernet if possible.
2. Add an SSH public key for `admin`.
3. Test key-based SSH login from another device.
4. Disable SSH password login after key login works.
5. Set a router DHCP reservation/static IP for the Pi.
6. Choose outside access method: VPN overlay preferred, router port forwarding only if needed.
7. Add USB SSD/NAS storage before recording camera footage.
8. Use a lightweight RTSP/WebRTC gateway such as MediaMTX before trying a full NVR.

## Firewall

UFW rules are staged but not enabled.

Before enabling UFW, confirm:

- SSH works from another device on the LAN.
- nginx should remain reachable on port `80`.
- PXE/TFTP is in use (dnsmasq active on UDP 67, 69, 4011).

Enable when ready:

```bash
sudo ufw enable
sudo ufw status verbose
```

## Cleanup Candidates

Only disable these after confirming they are not needed:

- `rpcbind.service`
- `rpcbind.socket`
- `nfs-blkmap.service`
- `bluetooth.service`
- `cups.service`
- `cups.socket`
- `cups.path`
- `lightdm.service`
- `avahi-daemon.service` if `.local` discovery is no longer needed

Possible cleanup commands:

```bash
sudo systemctl disable --now rpcbind.service rpcbind.socket nfs-blkmap.service
sudo systemctl disable --now bluetooth.service
sudo systemctl disable --now cups.service cups.socket cups.path
sudo systemctl disable --now lightdm.service
sudo systemctl disable --now avahi-daemon.service
```

Do not run these blindly if the Pi is being used with a desktop, Bluetooth devices, printers, NFS, or `.local` discovery.

## Camera Server Priorities

Recommended first camera/security stack:

- MediaMTX for RTSP/WebRTC relay.
- nginx as optional local HTTPS/reverse proxy.
- UFW with LAN-only rules.
- fail2ban for SSH protection.
- VPN remote access instead of public camera ports.

Avoid:

- Recording to the SD card.
- Public RTSP exposure.
- Public SSH password login.
- Heavy transcoding on the Pi.
- Leaving RPC services enabled if unused.

## SSH Hardening

After key login works, create an SSH hardening drop-in:

```text
PasswordAuthentication no
PermitRootLogin no
PubkeyAuthentication yes
```

Then validate and reload SSH:

```bash
sudo sshd -t
sudo systemctl reload ssh
```

Keep one existing SSH session open while testing a new login.

## Completed

- PXE netboot: dnsmasq configured and active on UDP 67, 69, 4011. Custom branded "Lockard LLC Netboot" iPXE menu documented. Windows Tiny PXE Server retired. Local netboot.xyz self-host source cloned and staged in repo; live endpoint still needs build/deploy verification. (2026-06-27)
