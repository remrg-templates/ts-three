# Architecture Overview

The app shell in `src/index.ts` creates the accessible page layout, then starts the WebGL experience through `createScene` in `src/scene.ts`. The scene module owns its Three.js scene, camera, renderer, controls, lighting, and geometry; it also handles resizing, animation, and resource cleanup.

The page is bundled by Vite. `src/index.css` styles the application shell and the renderer's canvas, while `index.html` supplies the document entry point.
