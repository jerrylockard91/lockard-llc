# Web nginx

## Purpose

Document web-facing nginx configuration for `lockard-llc`.

## Current State

nginx is serving the Debian default site from `/var/www/html`.

## Planned Netboot Endpoint

Self-hosted netboot.xyz assets should be served on the LAN at:

```text
http://192.168.12.167/netboot.xyz/
```

The repository contains a reusable nginx location snippet at:

```text
netboot/config/nginx-lockard-netboot.conf
```

Do not publish this endpoint to the internet without explicit review.

## Recommended Structure

```text
/srv/www/default/
  index.html

/srv/www/apps/
  app-name/
    public/
    data/
    logs/

/srv/www/netboot.xyz/
  ipxe/
  *.ipxe
```
