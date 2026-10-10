# Getting Started

## Requirements

- Node.js 22 or newer
- npm 10.8.2 or newer
- A browser with WebGL enabled

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The starter scene can be rotated by
dragging and zoomed with the scroll wheel or trackpad.

## Project structure

- `src/index.ts` builds the page shell and starts the scene.
- `src/scene.ts` creates the Three.js scene, camera, lighting, geometry, and
  orbit controls.
- `src/index.css` contains the page and canvas styles.

Use `npm run build` to create a production bundle and `npm run preview` to
serve it locally. Run `npm run typecheck` and `npm run test:e2e` before
submitting changes.
