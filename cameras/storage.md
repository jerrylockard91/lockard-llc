# Camera Storage

## Purpose

Document storage requirements and warnings for camera recording on `lockard-llc`.

## Current Warning

Do not use the SD card for continuous recording.

## Recommended Storage

- USB SSD mounted under `/srv/cameras` or `/var/lib/cameras`.
- NAS share if the network is reliable.
- Separate filesystem for recordings.
- Monitoring for free space and write errors.

## Rough Estimates

```text
1 Mbps continuous stream ~= 10.8 GB/day
4 Mbps continuous stream ~= 43.2 GB/day
4 cameras at 4 Mbps ~= 172.8 GB/day
```
