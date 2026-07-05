# Lockard LLC Self-Hosted netboot.xyz

## Purpose

Document the local self-hosted netboot.xyz source, build settings, deployment path, and branding decisions for `lockard-llc`.

## Current State

DOCUMENTED:

- Upstream source is cloned at `netboot/upstream/netboot.xyz`.
- Lockard-specific build overrides live at `netboot/selfhost/lockard-netbootxyz-overrides.yml`.
- Intended web deployment path is `/srv/www/netboot.xyz`.
- Intended LAN URL is `http://192.168.12.167/netboot.xyz/`.
- netboot.xyz `boot_domain` is intentionally set to `192.168.12.167/netboot.xyz` because the generated iPXE scripts append paths like `/menu.ipxe`.
- Brand/domain identity is `Lockard LLC` and `lockard.tech`.

OBSERVED:

- The upstream clone currently points at commit `5a21a4be33e089ea6cd334e48574e04c9a2a7ccd`.
- This shell cannot verify the live `/srv/tftp` or live `dnsmasq` service because `/srv/tftp` is not mounted here and `sudo` is blocked by the execution environment.

## Domain Decision

RECOMMENDATION:

- Use the LAN IP `192.168.12.167` inside iPXE chain commands for now.
- Use `lockard.tech` as the visible brand and future public/private DNS name.
- Do not point PXE clients at public `lockard.tech` until DNS, nginx, TLS, and exposure choices are explicitly reviewed.
- Prefer a future `boot.lockard.tech` hostname for the netboot endpoint if split-horizon LAN DNS or Cloudflare Tunnel is configured.

ASSUMED:

- `lockard.tech` is owned by the operator but is not yet configured in this repository.
- The router does not currently provide a documented custom DNS override for `boot.lockard.tech`.

## Build Procedure

These commands build self-hosted netboot.xyz output using the cloned upstream source and Lockard overrides.

```bash
cd /home/admin/lockard-llc/netboot/upstream/netboot.xyz
cp ../../selfhost/lockard-netbootxyz-overrides.yml user_overrides.yml
ansible-playbook site.yml
```

The upstream project normally writes output to `/var/www/html`. For repository-safe builds, use Docker from the upstream directory instead:

```bash
cd /home/admin/lockard-llc/netboot/upstream/netboot.xyz
cp ../../selfhost/lockard-netbootxyz-overrides.yml user_overrides.yml
docker build -t lockard-netbootxyz --platform=linux/amd64 -f Dockerfile .
docker run --rm -it --platform=linux/amd64 -v "$(pwd)":/buildout lockard-netbootxyz
```

The Docker build output is expected under `netboot/upstream/netboot.xyz/buildout`.

## Deployment Procedure

Back up existing web output before replacing it:

```bash
sudo mkdir -p /srv/backups/configs
sudo tar -czf /srv/backups/configs/netboot-www-$(date +%F-%H%M%S).tar.gz /srv/www/netboot.xyz 2>/dev/null || true
```

Deploy generated files:

```bash
sudo mkdir -p /srv/www/netboot.xyz
sudo rsync -a --delete /home/admin/lockard-llc/netboot/upstream/netboot.xyz/buildout/ /srv/www/netboot.xyz/
sudo chown -R root:root /srv/www/netboot.xyz
sudo find /srv/www/netboot.xyz -type d -exec chmod 755 {} \;
sudo find /srv/www/netboot.xyz -type f -exec chmod 644 {} \;
```

Add the nginx location from `netboot/config/nginx-lockard-netboot.conf` to the active LAN server block, then test and reload nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

## PXE Chain Targets

The custom Lockard menu chains self-hosted netboot.xyz over HTTP:

```text
BIOS: http://192.168.12.167/netboot.xyz/ipxe/netboot.xyz.lkrn
UEFI: http://192.168.12.167/netboot.xyz/ipxe/netboot.xyz.efi
```

The public fallback remains:

```text
https://boot.netboot.xyz
```

## Verification

OBSERVED:

- Not verified live from this shell.

Run these commands on the Raspberry Pi host:

```bash
sudo systemctl status dnsmasq nginx --no-pager
sudo ss -tulpn | grep -E ':67|:69|:80|:4011'
curl -I http://127.0.0.1/netboot.xyz/
curl -I http://192.168.12.167/netboot.xyz/
ls -la /srv/tftp/
ls -la /srv/www/netboot.xyz/
```

Then boot a LAN client via PXE and choose:

```text
Linux / netboot.xyz local (Lockard LLC)
```

## Rollback

To roll back the self-hosted web endpoint:

```bash
sudo rm -rf /srv/www/netboot.xyz
sudo systemctl reload nginx
```

To roll back the iPXE menu change, restore `netboot/artifacts/src/linux.ipxe` from repository history or replace the local chain target with:

```text
chain https://boot.netboot.xyz
```
