# DNS

## Purpose

Document DNS and name-resolution state for `lockard-llc`.

## Current State

- The Pi is reachable via the router's DNS at `lockard-llc.lan` (resolves to `192.168.12.167`).
- `avahi-daemon` (mDNS/Bonjour) is currently **inactive** — `.local` hostname resolution does not work.
- dnsmasq has DNS **disabled** (`port=0` in config) — it serves PXE/TFTP only.
- Upstream DNS is provided by the router DHCP (typically the ISP or gateway DNS).

## SSH Access

```bash
ssh admin@192.168.12.167
ssh admin@lockard-llc.lan
```

## Open Questions

- Whether mDNS/avahi (`.local` discovery) should be re-enabled if needed for services.
- Whether the router DNS hostname (`lockard-llc.lan`) is sufficient for all use cases.
