# Firewall

## Purpose

Document firewall state, planned UFW rules, and firewall rollout cautions for `lockard-llc`.

## Current State

UFW is installed but was documented as inactive.

## Baseline Policy

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
```

## Recommended LAN Rules

```bash
sudo ufw allow from 192.168.12.0/24 to any port 22 proto tcp comment SSH-LAN
sudo ufw allow from 192.168.12.0/24 to any port 80 proto tcp comment HTTP-LAN
sudo ufw allow from 192.168.12.0/24 to any port 443 proto tcp comment HTTPS-LAN
```

## Caution

Do not enable UFW until SSH access from another LAN device is tested and PXE/TFTP requirements are confirmed.
