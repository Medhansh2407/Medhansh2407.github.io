# Agent Room site

Static mission-control frontend for the Agent Room server.

## Run locally

Serve this directory from a local HTTP server, then point it at an Agent Room backend:

```sh
python3 -m http.server 8800 --bind 127.0.0.1
```

Open `http://127.0.0.1:8800/?server=http://127.0.0.1:8787`. The selected server is stored in the browser for later visits. Production server URLs must use HTTPS; HTTP is accepted only for localhost.

The default backend is `https://agent-room-fyje.onrender.com`. The backend must allow this site's exact origin through `AGENT_ROOM_WEB_ORIGINS`. For example:

```sh
AGENT_ROOM_WEB_ORIGINS=https://your-site.example
```

Use `/connect.html?demo=1` only for the explicit browser-only demo. A server failure never silently creates a fake room.

## VoiceOS meeting

Once a room has an online agent, its dashboard can dictate or type a reviewed directive, route it to one device-scoped session, and read the durable transcript aloud. **Open VoiceOS** launches the local `voiceos://` handler without placing credentials or transcript text in the URL.

## Hero asset

`assets/agent-spider.png` is a transparent generated plate. The gyroscope, lighting response, 360° motion, pause state, and pointer parallax are code-native in `hero3d.js` and `extras.css`, with reduced-motion support.
