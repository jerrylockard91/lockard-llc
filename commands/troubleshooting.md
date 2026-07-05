# Troubleshooting Commands

## Purpose

Collect troubleshooting commands for `lockard-llc`.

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
