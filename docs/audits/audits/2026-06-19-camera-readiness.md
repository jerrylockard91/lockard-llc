# 2026-06-19 RTSP/WebRTC Camera Server Readiness Audit

## Purpose

This document records the current server state and recommended changes before using this Raspberry Pi as a personal smart-home camera/security server for TP-Link cameras, RTSP streams, and WebRTC viewing.

The goal is to make the Pi reliable on the LAN, reduce exposed network services, avoid SD-card wear, and choose a lightweight camera streaming stack that fits the hardware.

## Current Host State

Observed on 2026-06-19.

- Hostname: `lockard-llc`
- OS: Debian GNU/Linux 13 `trixie`
- Kernel: `6.12.75+rpt-rpi-v8`
- Architecture: `aarch64`
- CPU: 4-core ARM Cortex-A72
- Memory: 3.7 GiB RAM
- Swap: 2.0 GiB zram
- Uptime at audit: about 1 day
- Primary network interface: `wlan0`
- Current LAN IP: `192.168.12.167`
- Default gateway: `192.168.12.1`
- Ethernet: `eth0` present but down/unavailable
- Root storage: `/dev/mmcblk0p2`, ext4, about 116 GB total
- Free disk space at audit: about 102 GB free

Current network address:

```text
wlan0: 192.168.12.167/24
```

Current routing:

```text
default via 192.168.12.1 dev wlan0 proto dhcp src 192.168.12.167 metric 600
192.168.12.0/24 dev wlan0 proto kernel scope link src 192.168.12.167 metric 600
```

## Package And Tooling State

Already installed:

- `nginx`
- `fail2ban`
- `ufw`
- `unattended-upgrades`
- `ffmpeg`
- `vlc`
- `v4l-utils`
- `dnsmasq`
- `rpcbind`
- full Raspberry Pi desktop/GUI stack

Not installed at audit:

- Docker
- Podman
- coturn
- MediaMTX

Package update status:

```text
apt list --upgradable showed no pending upgrades.
```

FFmpeg version:

```text
ffmpeg version 7.1.4-0+deb13u1+rpt1
```

Important FFmpeg capabilities observed:

- `libx264`
- `libx265`
- `libvpx`
- `libopus`
- `libsrt`
- `librist`
- `libssh`
- `v4l2-request`
- ARM NEON enabled

This is a good base for stream testing and light media work, but CPU-heavy transcoding should still be avoided.

## Services Observed

Running services included:

- `ssh.service`
- `nginx.service`
- `dnsmasq.service`
- `fail2ban.service`
- `unattended-upgrades.service`
- `avahi-daemon.service`
- `bluetooth.service`
- `cups.service`
- `lightdm.service`
- `nfs-blkmap.service`
- `rpcbind.service`
- `NetworkManager.service`
- `wpa_supplicant.service`

Useful services:

- `ssh`: remote administration
- `nginx`: reverse proxy/web access
- `fail2ban`: SSH brute-force protection
- `unattended-upgrades`: automatic security maintenance

Services that should be intentional on a camera/security server:

- `dnsmasq`: currently used for PXE/TFTP proxy mode
- `rpcbind`: only needed for NFS/RPC workloads
- `nfs-blkmap`: only needed for NFS/pNFS
- `bluetooth`: only needed for Bluetooth devices
- `cups`: only needed for printing
- `lightdm`: only needed if the Pi is used as a desktop
- `avahi-daemon`: only needed if `.local`/mDNS discovery is desired

## Listening Network Ports

Host-level socket inventory showed these listeners:

```text
TCP 22    SSH
TCP 80    nginx
TCP 111   rpcbind
UDP 67    dnsmasq DHCP/PXE proxy
UDP 69    dnsmasq TFTP
UDP 111   rpcbind
UDP 4011  PXE proxy
UDP 5353  Avahi/mDNS
```

These were listening on broad/all interfaces:

```text
0.0.0.0:22
0.0.0.0:80
0.0.0.0:111
0.0.0.0:67
0.0.0.0:69
0.0.0.0:4011
0.0.0.0:5353
```

Security note:

For a smart-home security/camera server, exposed services should be minimal. SSH and the camera/web service are expected. RPC/NFS, TFTP, PXE, Bluetooth, printing, and desktop login should be disabled unless they are actively needed.

## Existing dnsmasq/PXE Configuration

The active dnsmasq config at `/etc/dnsmasq.d/pxe.conf` enables TFTP/PXE proxy behavior:

```text
enable-tftp
tftp-root=/srv/tftp
dhcp-range=192.168.12.0,proxy
dhcp-boot=netboot.xyz-undionly.kpxe
dhcp-match=set:efi,option:client-arch,7
dhcp-boot=tag:efi,netboot.xyz.efi
pxe-service=x86PC,"Network Boot",netboot.xyz-undionly.kpxe
pxe-service=BC_EFI,"UEFI Network Boot",netboot.xyz.efi
```

This explains ports `67/udp`, `69/udp`, and `4011/udp`.

Recommendation:

- Keep `dnsmasq` only if this Pi is intentionally used for PXE/network boot.
- Disable `dnsmasq` if this Pi is becoming a dedicated camera/security server and PXE is not needed.

Disable command if PXE/TFTP is not needed:

```bash
sudo systemctl disable --now dnsmasq
```

## nginx State

nginx is installed, enabled, and running.

Current config appears to be the Debian default site:

```text
/etc/nginx/sites-enabled/default -> /etc/nginx/sites-available/default
```

nginx currently listens on:

```text
80/tcp
```

Recommendation:

- Keep nginx if it will reverse proxy the camera dashboard, MediaMTX WebRTC endpoint, or another web UI.
- Do not leave the default site as the final production config.
- Use HTTPS for any browser-facing dashboard, even on LAN if practical.
- Avoid exposing nginx publicly unless authentication and TLS are configured.

## SSH State And Hardening

SSH is installed, enabled, and listening on port `22`.

The base `/etc/ssh/sshd_config` includes:

```text
Include /etc/ssh/sshd_config.d/*.conf
KbdInteractiveAuthentication no
UsePAM yes
X11Forwarding yes
```

Password login appears not fully hardened yet. Earlier maintenance notes also showed there was no `authorized_keys` file at the time of first audit.

Recommended SSH sequence:

1. Add an SSH public key for `admin`.
2. Confirm a second terminal can log in using the key.
3. Keep the working session open.
4. Disable password login.
5. Reload SSH.
6. Test a new login again.

Suggested hardening drop-in:

```bash
sudo nano /etc/ssh/sshd_config.d/99-hardening.conf
```

Recommended contents:

```sshconfig
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
X11Forwarding no
AllowTcpForwarding no
MaxAuthTries 3
```

Validate and reload:

```bash
sudo sshd -t
sudo systemctl reload ssh
```

Important:

Do not expose SSH to the public internet until key-based login is working and password login is disabled.

## fail2ban State

`fail2ban.service` is installed, enabled, and running.

Current `/etc/fail2ban/jail.d/defaults-debian.conf`:

```text
[DEFAULT]
banaction = nftables
banaction_allports = nftables[type=allports]

[sshd]
backend = systemd
journalmatch = _SYSTEMD_UNIT=ssh.service + _COMM=sshd
enabled = true
```

Recommendation:

- Keep fail2ban enabled.
- Confirm the `sshd` jail is active:

```bash
sudo fail2ban-client status
sudo fail2ban-client status sshd
```

## Firewall State And Recommended Rules

UFW is installed. Earlier notes indicate rules were staged, but UFW was not enabled yet.

Before enabling UFW:

- Confirm SSH works from another LAN device.
- Confirm whether PXE/TFTP is still needed.
- Confirm whether nginx should remain reachable on LAN.
- Confirm which camera server ports will be used.

Baseline policy:

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
```

Recommended LAN-only access:

```bash
sudo ufw allow from 192.168.12.0/24 to any port 22 proto tcp comment SSH-LAN
sudo ufw allow from 192.168.12.0/24 to any port 80 proto tcp comment HTTP-LAN
sudo ufw allow from 192.168.12.0/24 to any port 443 proto tcp comment HTTPS-LAN
```

If using MediaMTX defaults for local RTSP/WebRTC:

```bash
sudo ufw allow from 192.168.12.0/24 to any port 8554 proto tcp comment RTSP-MediaMTX-LAN
sudo ufw allow from 192.168.12.0/24 to any port 8889 proto tcp comment WebRTC-MediaMTX-LAN
sudo ufw allow from 192.168.12.0/24 to any port 8189 proto udp comment WebRTC-ICE-MediaMTX-LAN
```

Only if PXE/TFTP remains needed:

```bash
sudo ufw allow from 192.168.12.0/24 to any port 67 proto udp comment PXE-DHCP-LAN
sudo ufw allow from 192.168.12.0/24 to any port 69 proto udp comment PXE-TFTP-LAN
sudo ufw allow from 192.168.12.0/24 to any port 4011 proto udp comment PXEProxy-LAN
```

Only if mDNS remains desired:

```bash
sudo ufw allow from 192.168.12.0/24 to any port 5353 proto udp comment mDNS-LAN
```

Enable and check:

```bash
sudo ufw enable
sudo ufw status verbose
```

Do not forward these to the internet:

- `22/tcp` unless SSH is hardened and there is a strong reason
- `67/udp`
- `69/udp`
- `111/tcp`
- `111/udp`
- `4011/udp`
- camera RTSP ports directly

## Recommended Cleanup Commands

Only run these after confirming the services are not needed.

Disable RPC/NFS-related services if NFS is not used:

```bash
sudo systemctl disable --now rpcbind rpcbind.socket nfs-blkmap
```

Disable printing if the Pi is not a print server:

```bash
sudo systemctl disable --now cups cups-browsed
```

Disable Bluetooth if unused:

```bash
sudo systemctl disable --now bluetooth
```

Disable desktop login if the Pi will be headless:

```bash
sudo systemctl disable --now lightdm
```

Disable PXE/TFTP if network boot is unused:

```bash
sudo systemctl disable --now dnsmasq
```

Optional: disable Avahi/mDNS if `.local` discovery is not needed:

```bash
sudo systemctl disable --now avahi-daemon
```

## Network Reliability Recommendations

Current concern:

The server is on Wi-Fi with a DHCP address.

For RTSP/WebRTC, especially with multiple cameras, wired Ethernet is strongly preferred.

Recommended network changes:

1. Connect the Pi to Ethernet if possible.
2. Reserve a static IP in the router.
3. Keep the camera server address stable.
4. Avoid relying on changing DHCP leases.
5. If a camera VLAN/IoT VLAN is available, use it.

If keeping Wi-Fi:

- Reserve `192.168.12.167` for the Pi's Wi-Fi MAC.
- Keep cameras close to access points.
- Reduce unnecessary camera bitrates.
- Prefer substreams for live browser dashboards.

## Camera Network Security Recommendations

Recommended camera network model:

- Put cameras on an IoT/camera VLAN or separate SSID if the router supports it.
- Block cameras from initiating broad LAN access.
- Allow cameras to reach only:
  - the camera server
  - DNS if needed
  - NTP if needed
  - firmware/update endpoints only if intentionally allowed
- Block camera internet access if TP-Link cloud features are not needed.
- Disable UPnP on the router and cameras.
- Do not expose camera RTSP ports directly to the internet.
- Use strong unique passwords per camera.
- Keep camera firmware updated.

Remote access recommendation:

- Use WireGuard, Tailscale, or another VPN overlay.
- Avoid public port forwarding for RTSP/WebRTC.
- If public access is required, put it behind HTTPS, authentication, rate limiting, and a reverse proxy.

## Recommended RTSP/WebRTC Stack

Best lightweight fit for this Pi:

- MediaMTX as the RTSP/WebRTC bridge
- nginx as optional reverse proxy
- fail2ban and UFW for host security
- external SSD or NAS for any recordings

Why MediaMTX:

- Lightweight
- Supports RTSP
- Supports WebRTC
- Good fit for relay/gateway use
- Avoids the overhead of a full NVR if the main goal is live viewing

Suggested architecture:

```text
TP-Link Cameras
    -> RTSP streams on camera LAN/VLAN
    -> MediaMTX on Raspberry Pi
    -> WebRTC for browser/mobile viewing on LAN/VPN
    -> nginx reverse proxy if a clean HTTPS endpoint is wanted
```

Avoid if possible:

- CPU-heavy transcoding
- Recording many streams to the SD card
- Direct public exposure of camera feeds

Use H.264 where possible:

- WebRTC/browser playback is much easier with H.264.
- If cameras output H.265 only, clients may fail to play directly and the Pi may need to transcode.
- Multiple H.265-to-H.264 transcodes are not a good workload for this Pi.

## Full NVR Considerations

If the goal becomes 24/7 recording, motion detection, or AI detection, consider the limits:

- The Pi can relay several streams if it is not transcoding.
- The Pi is not ideal for heavy multi-camera AI detection.
- Continuous recording requires external storage.
- A Coral TPU or more powerful NVR host may be needed for AI workloads.

Possible NVR software options:

- Frigate: powerful, but heavier; best with Coral TPU and proper storage.
- Shinobi: flexible, but heavier than a simple gateway.
- ZoneMinder: mature, but often heavier.
- MediaMTX: best lightweight RTSP/WebRTC gateway.

Recommended first step:

Start with MediaMTX for live viewing. Add a real NVR later only if recording/AI needs are clear.

## Storage Planning

Current root disk appears to be an SD card-backed `/dev/mmcblk0`.

Do not use the SD card for continuous recording.

Recommended storage:

- USB SSD mounted under `/srv/cameras` or `/var/lib/cameras`
- NAS share if the network is reliable
- Separate filesystem for recordings
- Monitoring for free space and write errors

Rough storage estimate:

```text
1 Mbps continuous stream ~= 10.8 GB/day
4 Mbps continuous stream ~= 43.2 GB/day
4 cameras at 4 Mbps ~= 172.8 GB/day
```

Retention estimate examples:

```text
4 cameras x 4 Mbps x 7 days  ~= 1.2 TB
4 cameras x 2 Mbps x 7 days  ~= 604 GB
2 cameras x 2 Mbps x 7 days  ~= 302 GB
```

Use camera substreams for dashboards:

- Main stream: recording/high quality
- Substream: live grid/mobile viewing

## Recommended Setup Order

1. Move to wired Ethernet if possible.
2. Set router DHCP reservation/static IP.
3. Add SSH key login.
4. Disable SSH password login.
5. Decide whether PXE/TFTP is still needed.
6. Disable unused services.
7. Enable UFW with LAN-only rules.
8. Add external SSD if recording is planned.
9. Install MediaMTX.
10. Add one TP-Link camera stream.
11. Test RTSP relay.
12. Test WebRTC playback locally.
13. Add remaining cameras one at a time.
14. Add VPN remote access.
15. Consider NVR/recording only after live viewing is stable.

## Commands To Recheck Server State Later

General system:

```bash
hostnamectl
uname -a
uptime
free -h
df -hT
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINTS,MODEL
```

Network:

```bash
ip -brief addr
ip route
nmcli device status
nmcli connection show
sudo ss -tulpn
```

Services:

```bash
systemctl list-units --type=service --state=running
systemctl list-unit-files --type=service
sudo systemctl status ssh nginx dnsmasq fail2ban rpcbind nfs-blkmap bluetooth cups lightdm --no-pager
```

Security:

```bash
sudo ufw status verbose
sudo nft list ruleset
sudo fail2ban-client status
sudo fail2ban-client status sshd
sudo sshd -T
```

Updates:

```bash
sudo apt-get update
apt list --upgradable
sudo apt-get upgrade
sudo apt-get autoremove
```

Media tooling:

```bash
ffmpeg -version
ffmpeg -hide_banner -codecs | grep -E '264|265|opus|vp8|vp9'
command -v docker
command -v podman
```

Raspberry Pi hardware health, run on the real host:

```bash
vcgencmd version
vcgencmd get_throttled
vcgencmd measure_temp
```

## Root-Only Checks That Needed Local Sudo

Some privileged checks require a sudo password in an interactive shell:

```bash
sudo ufw status verbose
sudo nft list ruleset
sudo fail2ban-client status
sudo fail2ban-client status sshd
sudo sshd -T
```

These should be run directly on the Pi or over SSH.

## Priority Summary

Highest priority:

1. Use wired Ethernet if possible.
2. Reserve/static IP for the Pi.
3. Add SSH keys and disable password SSH.
4. Enable a restrictive firewall.
5. Disable unneeded network services.
6. Do not record to SD card.

Best starting stack:

```text
MediaMTX + nginx + UFW + fail2ban + VPN remote access
```

Avoid:

```text
public RTSP exposure
public SSH password login
recording to SD card
unneeded PXE/TFTP/RPC services
heavy transcoding on the Pi
```
