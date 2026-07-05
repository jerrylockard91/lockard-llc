# TP-Link Tapo Cameras

## Purpose

Document TP-Link Tapo camera setup and operations for `lockard-llc`.

## Current State

Two TP-Link Tapo cameras are documented:

- `orbit` in the living room at `192.168.12.132`.
- `Explorer` in the bedroom at `192.168.12.243`.

## Camera Wi-Fi Backup

DOCUMENTED:

- The Tapo app offers a "Camera Wi-Fi Backup" option that can let a camera switch between the normal home Wi-Fi and a Tapo hub hotspot/AP when supported.

RECOMMENDATION:

- Keep cameras on the normal home Wi-Fi for the current `lockard-llc` plan.
- Leave Camera Wi-Fi Backup disabled unless a Tapo hub is intentionally being used as the camera fallback network.
- Do not rely on the Raspberry Pi as that backup network unless the Pi is deliberately configured as a Wi-Fi access point/router and documented as part of the network design.

## Cameras

### orbit

#### Purpose

Document the TP-Link Tapo camera named `orbit`.

#### Identity

- Name: `orbit`.
- Location: living room.
- Current IP: `192.168.12.132`.
- MAC address: `98:BA:5F:5F:B7:66`.
- Static network configuration: configured on the camera.
- Gateway: `192.168.12.1`.
- Subnet mask: `255.255.255.0`.
- DNS: `192.168.12.1`.
- Camera account username: `lockard-llc`.
- Camera account password: not stored here.

#### Evidence

- `OBSERVED:` On 2026-06-20, `192.168.12.132` responded to ICMP ping from `lockard-llc`.
- `OBSERVED:` On 2026-06-20, `ip neigh show 192.168.12.132` reported MAC `98:ba:5f:5f:b7:66` on `wlan0`.
- `DOCUMENTED:` User identified the camera as `orbit` in the living room and provided current network identity.
- `DOCUMENTED:` On 2026-06-20, user configured static network settings on the camera and restarted it.
- `OBSERVED:` After the camera restart on 2026-06-20, `192.168.12.132` responded to ICMP ping from `lockard-llc` with 0% packet loss.
- `DOCUMENTED:` On 2026-06-27, user confirmed Orbit is a Tapo camera in the living room, set static IP `192.168.12.132`, gateway `192.168.12.1`, DNS `192.168.12.1`, and camera account username `lockard-llc`.
- `DOCUMENTED:` On 2026-06-27, user confirmed Orbit MAC address `98:BA:5F:5F:B7:66`.
- `TODO:` User typed Orbit subnet mask as `255.55.255.0`; verify the Tapo app is actually set to `255.255.255.0`.

#### Network Plan

- The T-Mobile `G5AR/G5SE` gateway did not expose a DHCP reservation workflow through `192.168.12.1`, so static network settings were configured on the camera instead.
- Keep the camera on the LAN or an IoT/camera network that can reach the Raspberry Pi camera server.
- Do not expose camera management or RTSP ports directly to the internet.

#### Static IP Procedure Used

Camera-side static network settings:

```text
IP address: 192.168.12.132
Gateway: 192.168.12.1
Subnet mask: 255.255.255.0
DNS: 192.168.12.1
```

Verification from `lockard-llc`:

```bash
ping -c 2 192.168.12.132
ip neigh show 192.168.12.132
```

Rollback:

1. Open the camera network settings in the Tapo app.
2. Change the camera back from static/manual IP to DHCP/automatic addressing.
3. Restart the camera or renew its network lease.
4. Confirm the camera receives an address on `192.168.12.0/24`.

#### Router DHCP Reservation Notes

Router DHCP reservation would still be cleaner long term, but the T-Mobile `G5AR/G5SE` gateway only exposed status at `192.168.12.1` during setup. If a future router or gateway supports DHCP reservations, reserve:

```text
Device name: orbit
MAC address: 98:BA:5F:5F:B7:66
Reserved IP: 192.168.12.132
```

### Explorer

#### Purpose

Document the TP-Link Tapo camera named `Explorer`.

#### Identity

- Name: `Explorer`.
- Location: bedroom.
- Current IP: `192.168.12.243`.
- MAC address: `98:BA:5F:5F:A4:F5`.
- Static network configuration: configured on the camera.
- Gateway: `192.168.12.1`.
- Subnet mask: `255.255.255.0`.
- DNS: `192.168.12.1`.
- Camera account username: `lockard-llc`.
- Camera account password: not stored here.

#### Evidence

- `DOCUMENTED:` On 2026-06-27, user identified `Explorer` as a Tapo camera in the bedroom and provided current static network settings.
- `DOCUMENTED:` On 2026-06-27, user provided Explorer MAC address `98:BA:5F:5F:A4:F5`.
- `DOCUMENTED:` User stated the camera account password will be written down outside this repository.
- `TODO:` Verify reachability from `lockard-llc` with ping and neighbor table.

#### Network Plan

- Keep the camera on the LAN or an IoT/camera network that can reach the Raspberry Pi camera server.
- Do not expose camera management or RTSP ports directly to the internet.

#### Static IP Procedure Used

Camera-side static network settings:

```text
IP address: 192.168.12.243
Gateway: 192.168.12.1
Subnet mask: 255.255.255.0
DNS: 192.168.12.1
```

Verification from `lockard-llc`:

```bash
ping -c 2 192.168.12.243
ip neigh show 192.168.12.243
```

Rollback:

1. Open the camera network settings in the Tapo app.
2. Change the camera back from static/manual IP to DHCP/automatic addressing.
3. Restart the camera or renew its network lease.
4. Confirm the camera receives an address on `192.168.12.0/24`.

#### Router DHCP Reservation Notes

If a future router or gateway supports DHCP reservations, reserve:

```text
Device name: Explorer
MAC address: 98:BA:5F:5F:A4:F5
Reserved IP: 192.168.12.243
```

#### Stream State

No RTSP or WebRTC stream URL is documented yet.

#### Security Notes

- Do not store the camera password in repository markdown.
- Store camera credentials in a password manager or protected secret store.
- Use strong unique credentials for every camera.
- Disable UPnP on cameras and the router if possible.
