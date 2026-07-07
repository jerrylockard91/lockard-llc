# Server Structure Recommendations

## Purpose

Define the intended server roles, directory layout, access model, security posture, cleanup targets, and documentation conventions for `lockard-llc`.

## Recommended Role Split

Treat this Pi as three separate roles:

1. Administration host
2. Web/reverse proxy host
3. PXE/TFTP boot host

Keeping those roles separated in folders, configs, and firewall rules will make the server easier to maintain.

## Suggested Directory Layout

Use `/srv` for things the server provides to the network:

```text
/srv/
  www/
    default/
    apps/
  tftp/
  backups/
  scripts/
```

Ownership:

```text
/srv/www      admin:www-data
/srv/tftp     root:root
/srv/backups  admin:admin
/srv/scripts  admin:admin
```

Keep operational notes and the digital twin repository in:

```text
/home/admin/lockard-llc/
```

## Web Structure

Current state:

- nginx is serving the default page from `/var/www/html`.
- No custom site is configured yet.

Recommended next structure:

```text
/srv/www/default/
  index.html

/srv/www/apps/
  app-name/
    public/
    data/
    logs/
```

Then update nginx so `/var/www/html` is no longer the main site root.

Use one nginx site file per service:

```text
/etc/nginx/sites-available/default
/etc/nginx/sites-available/home-dashboard
/etc/nginx/sites-available/app-name
```

Only enable what is active:

```text
/etc/nginx/sites-enabled/
```

## PXE/TFTP Structure

Current state (as of 2026-06-22):

```text
/srv/tftp/
  ipxe.pxe                 # BIOS PXE bootstrap
  ipxe-x86_64.efi          # UEFI x64 PXE bootstrap
  ipxe-undionly.kpxe       # Fallback BIOS NIC bootstrap
  wimboot                  # Windows PE kernel
  bootmgr / bootmgr.efi    # Windows Boot Manager
  menu.ipxe                # Branded iPXE entry point
  src/                     # iPXE submenus
    main.ipxe              # Lockard LLC Netboot main menu
    linux.ipxe             # Linux distro menu (local netboot.xyz first, public fallback)
    windows.ipxe           # Windows PE menu
    tools.ipxe             # Utility tools
    custom.ipxe            # Placeholder for future entries
```

dnsmasq config is at `/etc/dnsmasq.d/pxe.conf` with its digital twin at `/home/admin/lockard-llc/netboot/config/dnsmasq-pxe.conf`.

Self-hosted netboot.xyz source is cloned at `/home/admin/lockard-llc/netboot/upstream/netboot.xyz`, with Lockard LLC overrides in `/home/admin/lockard-llc/netboot/selfhost/`.

See [netboot/README.md](../netboot/README.md) for full documentation.

Do not expose TFTP, DHCP, or PXE proxy ports outside the LAN.

## Access Model

Home access:

- SSH to `admin@192.168.12.167` or `admin@lockard-llc.lan`
- Web at `http://192.168.12.167`
- mDNS (`lockard-llc.local`) is not currently available (avahi inactive)

Outside access:

- Preferred: Tailscale or WireGuard.
- Avoid exposing SSH directly.
- If a public website is needed, expose only HTTP/HTTPS through nginx.

## Security Model

Minimum target state:

- SSH key login enabled and tested.
- SSH password login disabled.
- `PermitRootLogin no`.
- UFW enabled with explicit allow rules.
- `fail2ban` running for SSH.
- Unattended upgrades enabled.

Recommended UFW posture:

```text
Default incoming: deny
Default outgoing: allow
Allow SSH from LAN or VPN only
Allow HTTP/HTTPS as needed
Allow PXE/TFTP only from LAN
Block rpcbind from outside
```

## Service Cleanup Targets

Likely removable or disable-able if not used:

- `rpcbind` (already inactive)
- `nfs-blkmap`
- `cups` (already inactive)
- `bluetooth` (already inactive)
- `lightdm`

Keep for now until usage is confirmed:

- `ssh`
- `nginx`
- `dnsmasq`
- `fail2ban`
- `unattended-upgrades`
- `NetworkManager`

## Backup Structure

Backup script that captures:

- `/etc/nginx`
- `/etc/dnsmasq.conf`
- `/etc/dnsmasq.d`
- `/etc/ssh/sshd_config`
- `/etc/ufw`
- `/home/admin/lockard-llc`

Suggested destination:

```text
/srv/backups/configs/
```

Later, sync this folder to another machine or cloud storage.

## Naming And Documentation

For every new service, add a note in:

```text
/home/admin/lockard-llc/
```

Use this format:

```text
YYYY-MM-DD-service-name.md
```

Each note should include:

- What was installed
- Why it exists
- Ports it uses
- Config files changed
- How to start, stop, restart, and check logs
- How to back it up
