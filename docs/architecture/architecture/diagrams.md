# Architecture Diagrams

## Purpose

Hold current and future architecture diagrams for `lockard-llc`.

## Current Camera Gateway Concept

```text
TP-Link Cameras
    -> RTSP streams on camera LAN/VLAN
    -> MediaMTX on Raspberry Pi
    -> WebRTC for browser/mobile viewing on LAN/VPN
    -> nginx reverse proxy if a clean HTTPS endpoint is wanted
```
