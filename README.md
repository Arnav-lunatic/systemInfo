# systemInfo

A small Electron demo that surfaces system information from the main process and contains a lightweight renderer UI.

## Features
- Minimal Electron app demonstrating main/renderer/preload separation
- Example IPC and command-runner helper in `src/electron/commandRunner.js`

## Prerequisites
- Node.js (recommended: active LTS)
- npm

## Install
Run from the project root:

```bash
npm install
```

## Run (development)
This project uses `electronmon` for an easy development loop.

```bash
npm run dev
```

## Project structure
- `src/electron/main.js` — Electron main process entry
- `src/electron/preload.js` — Preload script exposing safe APIs
- `src/electron/commandRunner.js` — Helper that runs system commands
- `src/electron/systemInfo.js` — System info helpers
- `src/renderer/index.html` — Renderer UI
- `src/renderer/renderer.js` — Renderer frontend logic
- `src/renderer/style.css` — Renderer styles

## Notes
- `package.json` defines `dev` which runs `electronmon .` and developer dependencies include `electron` and `electronmon`.
- This repository is aimed at learning and experimentation; do not run untrusted commands with the command runner in production.

## License
ISC
