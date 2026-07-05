# Roadmap

## Purpose

Track the long-term implementation phases for `lockard-llc`.

## Phases

1. Infrastructure and security.
2. RTSP camera gateway.
3. Recording and storage.
4. AI vision and automation.
5. Private streaming platform.
6. Public platform expansion.

## Current Priority

The current documented priority is infrastructure hardening before camera or public-facing expansion:

- Move to wired Ethernet if possible.
- Reserve a static LAN IP in the router.
- Add SSH key login.
- Disable SSH password login after key login is tested.
- Enable a restrictive firewall.
- Disable unused network services only after confirming they are not needed.

## Completed

- **PXE/Netboot**: dnsmasq configured and active (UDP 67, 69, 4011). Custom branded "Lockard LLC Netboot" iPXE menu documented. Windows Tiny PXE Server retired. Local netboot.xyz self-host source cloned and staged; live build/deploy verification remains. (2026-06-27)
