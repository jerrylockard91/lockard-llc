# nginx Service

## Purpose

Document nginx service state and operations for `lockard-llc`.

## Current State

- nginx is installed, enabled, and running.
- nginx currently listens on TCP port `80`.
- The active config appears to be the Debian default site.

## Recommendations

- Keep nginx if it will reverse proxy the camera dashboard, MediaMTX WebRTC endpoint, or another web UI.
- Do not leave the default site as the final production config.
- Use HTTPS for browser-facing dashboards when practical.
