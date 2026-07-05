# Network

## Purpose

Document known network state and recommendations for `lockard-llc`.

## Current Documented Addressing

| Property | Value |
|----------|-------|
| Hostname | `lockard-llc` |
| LAN IP | `192.168.12.167` |
| Network | `192.168.12.0/24` |
| Gateway | `192.168.12.1` |
| Primary interface | `wlan0` |
| Ethernet | `eth0` — present but down |
| DNS name (router) | `lockard-llc.lan` |

## Current Routing

```text
default via 192.168.12.1 dev wlan0 proto dhcp src 192.168.12.167 metric 600
192.168.12.0/24 dev wlan0 proto kernel scope link src 192.168.12.167 metric 600
```

## Hostname Resolution

| Method | Name | Status |
|--------|------|--------|
| Router DNS | `lockard-llc.lan` | Works (resolves to `192.168.12.167`) |
| mDNS (Avahi) | `lockard-llc.local` | Inactive — avahi-daemon not running |

SSH is reachable via IP or router DNS name:

```bash
ssh admin@192.168.12.167
ssh admin@lockard-llc.lan
```

## Recommendations

- Move to wired Ethernet if possible.
- Reserve `192.168.12.167` for the Pi in the router.
- Prefer VPN remote access over public port forwarding.

## Camera Static Addresses

The TP-Link Tapo camera `orbit` in the living room is configured with camera-side static network settings:

- IP address: `192.168.12.132`.
- MAC address: `98:BA:5F:5F:B7:66`.
- Gateway: `192.168.12.1`.
- Subnet mask: `255.255.255.0`.
- DNS: `192.168.12.1`.

`OBSERVED:` After restart on 2026-06-20, `orbit` responded to ICMP ping from `lockard-llc` at `192.168.12.132`.

The TP-Link Tapo camera `Explorer` in the bedroom is configured with camera-side static network settings:

- IP address: `192.168.12.243`.
- MAC address: `98:BA:5F:5F:A4:F5`.
- Gateway: `192.168.12.1`.
- Subnet mask: `255.255.255.0`.
- DNS: `192.168.12.1`.

`DOCUMENTED:` On 2026-06-27, user reported these static settings after configuring the camera. Live reachability has not yet been observed from `lockard-llc`.

## PXE Network Boot

`lockard-llc` provides PXE network boot services via dnsmasq on UDP ports 67 (DHCP proxy), 69 (TFTP), and 4011 (PXE proxy). See [services/dnsmasq.md](../services/dnsmasq.md) and [netboot/README.md](../netboot/README.md).
