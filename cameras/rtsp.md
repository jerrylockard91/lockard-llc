# RTSP

## Purpose

Document RTSP camera streaming strategy for `lockard-llc`.

## Recommendations

- Do not expose camera RTSP ports directly to the internet.
- Prefer H.264 where possible.
- Avoid CPU-heavy transcoding on the Raspberry Pi.
- Add camera streams one at a time and test relay behavior before expanding.
