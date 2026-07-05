# Common Maintenance Commands

## Purpose

Collect common read-only or maintenance commands used to inspect and administer `lockard-llc`.

## Access

```bash
ssh admin@192.168.12.167
ssh admin@lockard-llc.lan
```

## System Status

```bash
hostnamectl
ip addr show
ip route show
df -h
```

## Services

```bash
sudo systemctl status ssh nginx dnsmasq fail2ban unattended-upgrades --no-pager
sudo systemctl list-units --type=service --state=running
sudo ss -tulpn
```

## PXE / Netboot Diagnostics

```bash
sudo systemctl status dnsmasq --no-pager
sudo ss -tulpn | grep -E ':67|:69|:4011'
ls -la /srv/tftp/
dnsmasq --test
sudo journalctl -u dnsmasq --since "1 hour ago" --no-pager
```

## Self-Hosted netboot.xyz Diagnostics

```bash
sudo systemctl status nginx --no-pager
sudo ss -tulpn | grep -E ':80'
curl -I http://127.0.0.1/netboot.xyz/
curl -I http://192.168.12.167/netboot.xyz/
ls -la /srv/www/netboot.xyz/
```

## Updates

```bash
sudo apt-get update
sudo apt-get upgrade
sudo apt-get autoremove
sudo apt-get check
```

## Security

```bash
sudo fail2ban-client status
sudo fail2ban-client status sshd
sudo ufw status verbose
sudo ufw show added
sudo nft list ruleset
sudo sshd -T
```

## Camera Server / RTSP / WebRTC

```bash
ffmpeg -version
ffmpeg -hide_banner -codecs | grep -E '264|265|opus|vp8|vp9'
command -v docker
command -v podman
sudo ss -tulpn
```

MediaMTX default ports to check if installed later:

```bash
sudo ss -tulpn | grep -E ':8554|:8889|:8189'
```

Raspberry Pi hardware health:

```bash
vcgencmd version
vcgencmd get_throttled
vcgencmd measure_temp
```

## Logs

```bash
sudo journalctl -u ssh --since "24 hours ago" --no-pager
sudo journalctl -u fail2ban --since "24 hours ago" --no-pager
sudo journalctl -p warning..alert --since "24 hours ago" --no-pager
```

## Web Check

```bash
curl -I http://127.0.0.1
curl -I http://192.168.12.167
```
