# Cameras

## Purpose

Track planned and configured cameras for `lockard-llc`.

## Planned Cameras

- 2 TP-Link Tapo indoor cameras.
- 1 Wyze indoor RTSP camera.
- 1 Wyze outdoor RTSP camera.

## Current State

Two TP-Link Tapo cameras are now documented:

- Name: `orbit`.
- Location: living room.
- Current IP: `192.168.12.132`.
- MAC address: `98:BA:5F:5F:B7:66`.
- Static address status: static network settings configured on the camera.

- Name: `Explorer`.
- Location: bedroom.
- Current IP: `192.168.12.243`.
- MAC address: `98:BA:5F:5F:A4:F5`.
- Static address status: static network settings configured on the camera.

Camera account username: `lockard-llc`.

Credentials: camera account password exists, but password is intentionally not stored in this repository.

No configured RTSP/WebRTC camera streams are documented yet.

## Security Notes

- Store camera passwords in a password manager or another protected secret store, not in repository markdown.
- Camera account username may be documented; camera passwords must stay out of Git.
- Do not expose camera RTSP, web, or management ports directly to the internet.
- Prefer VPN access for remote viewing and administration.
