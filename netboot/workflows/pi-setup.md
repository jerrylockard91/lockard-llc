# Pi Setup: PXE Netboot Server

## Purpose

Document how to set up the `lockard-llc` Raspberry Pi as a PXE network boot server from scratch.

## Prerequisites

- Raspberry Pi running Debian 13 (Trixie)
- `admin` user with sudo access
- Network access to the LAN

## Step 1: Install dnsmasq

```bash
sudo apt-get update
sudo apt-get install -y dnsmasq
```

## Step 2: Deploy boot artifacts

```bash
# Create TFTP root
sudo mkdir -p /srv/tftp

# Copy bootloaders and iPXE scripts
sudo cp -r /home/admin/lockard-llc/netboot/artifacts/* /srv/tftp/

# Clean up stray source scripts from TFTP root (they live in the repo, not TFTP)
sudo rm -rf /srv/tftp/src

# Set permissions
sudo chown -R root:root /srv/tftp
sudo find /srv/tftp -type d -exec chmod 755 {} \;
sudo find /srv/tftp -type f -exec chmod 644 {} \;
```

## Step 3: Deploy dnsmasq config

```bash
sudo cp /home/admin/lockard-llc/netboot/config/dnsmasq-pxe.conf /etc/dnsmasq.d/pxe.conf
sudo chown root:root /etc/dnsmasq.d/pxe.conf
sudo chmod 644 /etc/dnsmasq.d/pxe.conf
```

## Step 4: Enable and start dnsmasq

```bash
sudo systemctl enable dnsmasq
sudo systemctl restart dnsmasq
```

## Step 5: Verify

```bash
# Check service status
sudo systemctl status dnsmasq --no-pager

# Check listening ports (should show :67, :69, :4011)
sudo ss -tulpn | grep -E ':67|:69|:4011'

# Check TFTP root contents
ls -la /srv/tftp/
```

## Step 6: Test PXE boot

Boot a client machine via PXE over the LAN. It should:

1. Get DHCP from the router
2. Receive PXE proxy info from dnsmasq
3. Download `ipxe.pxe` (or `ipxe-x86_64.efi`) via TFTP
4. Load the branded "Lockard LLC Netboot" menu
5. Navigate to local netboot.xyz, public netboot.xyz fallback, Windows PE, or desired utility and boot

## Step 7: Optional self-hosted netboot.xyz

See [../selfhost/README.md](../selfhost/README.md) to build and publish the local Lockard LLC netboot.xyz endpoint under `/srv/www/netboot.xyz`.

## Rollback

```bash
sudo systemctl stop dnsmasq
sudo rm /etc/dnsmasq.d/pxe.conf
sudo rm -rf /srv/tftp/*
```
