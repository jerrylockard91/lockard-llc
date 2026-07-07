# SSH Security

## Purpose

Document SSH state and hardening plan for `lockard-llc`.

## Current State

- SSH is installed, enabled, and listening on TCP port `22`.
- Password authentication is currently enabled (default).
- Public key authentication is supported but no key is yet added to `authorized_keys`.
- The `admin` user has sudo access.
- `/home/admin/.ssh/authorized_keys` did not exist at first audit and has not yet been configured.

## Access

```bash
ssh admin@192.168.12.167
ssh admin@lockard-llc.lan
```

## Hardening Sequence

1. Add an SSH public key for `admin`.
2. Confirm a second terminal can log in using the key.
3. Keep the working session open.
4. Disable password login.
5. Reload SSH.
6. Test a new login again.

## Prerequisite Check

Check current SSH authentication methods:

```bash
sudo sshd -T | grep -E 'pubkey|password'
```

## Apply Hardening

Create or edit `/etc/ssh/sshd_config.d/hardening.conf`:

```sshconfig
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
X11Forwarding no
AllowTcpForwarding no
MaxAuthTries 3
```

Validate and reload:

```bash
sudo sshd -t
sudo systemctl reload ssh
```

## Add SSH Key

```bash
mkdir -p ~/.ssh
chmod 700 ~/.ssh
echo "ssh-ed25519 AAAA... your-key-comment" >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

## Rollback

If key login fails and you're locked out, console access is required. Connect a monitor and keyboard to the Pi, then:

```bash
sudo sed -i 's/PasswordAuthentication no/#PasswordAuthentication no/' /etc/ssh/sshd_config.d/hardening.conf
sudo rm /etc/ssh/sshd_config.d/hardening.conf
sudo systemctl reload ssh
```
