# fail2ban

## Purpose

Document fail2ban state for SSH brute-force protection on `lockard-llc`.

## Current State

- `fail2ban.service` is installed, enabled, and running.
- The `sshd` jail was documented as active.

## Documented Configuration

```text
[DEFAULT]
banaction = nftables
banaction_allports = nftables[type=allports]

[sshd]
backend = systemd
journalmatch = _SYSTEMD_UNIT=ssh.service + _COMM=sshd
enabled = true
```
