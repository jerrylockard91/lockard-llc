# UFW

## Purpose

Document UFW state, intended posture, and rollout procedure for `lockard-llc`.

## Current State

UFW is installed and rules were staged, but UFW was documented as inactive.

## Minimum Target State

- Default incoming: deny.
- Default outgoing: allow.
- Allow SSH from LAN or VPN only.
- Allow HTTP/HTTPS as needed.
- Allow PXE/TFTP only from LAN if PXE remains required.
- Block rpcbind from outside.

## Rollback

If UFW blocks intended local access while physically or otherwise safely connected:

```bash
sudo ufw disable
sudo ufw status verbose
```
