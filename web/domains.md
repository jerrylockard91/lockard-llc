# Domains

## Purpose

Document domain names and DNS resolution methods for accessing `lockard-llc`.

## Current Access Methods

| Method | Address | Status |
|--------|---------|--------|
| LAN IP | `http://192.168.12.167` | Always works |
| Router DNS | `http://lockard-llc.lan` | Works (router-provided DNS) |
| mDNS (avahi) | `http://lockard-llc.local` | Not available (avahi inactive) |

## Planned Domains

- `lockard.tech` has been purchased and is the preferred public brand/domain.
- No public DNS, Cloudflare, TLS, or public exposure configuration has been documented yet.
- `boot.lockard.tech` is the recommended future hostname for self-hosted netboot.xyz if split-horizon LAN DNS, VPN DNS, or a carefully reviewed public endpoint is configured.
- nginx currently serves the default Debian page.
- Custom sites under `/srv/www/` would be served via nginx site configs.

## Netboot Domain Decision

DOCUMENTED:

- The Lockard LLC iPXE menu currently uses `http://192.168.12.167/netboot.xyz/` for local netboot.xyz assets.
- `lockard.tech` is used as the visible brand/domain in documentation and menus.

RECOMMENDATION:

- Keep PXE chain URLs on the LAN IP until DNS behavior for PXE clients is tested.
- Do not expose PXE, TFTP, or netboot endpoints publicly without explicit security review and documentation.

## Future Options

- Set up public DNS for `lockard.tech` if needed for browser-facing sites.
- Use Tailscale or WireGuard VPN instead of public exposure.
- Consider Cloudflare Tunnel for HTTPS without port forwarding.
