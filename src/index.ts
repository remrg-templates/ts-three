import './index.css';
import { createScene } from './scene';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
	throw new Error('Failed to find the app element');
}

app.innerHTML = `
	<main class="experience">
		<header class="experience__header">
			<p class="eyebrow">A Three.js starter</p>
			<h1>A tiny universe</h1>
			<p class="intro">
				A little room to experiment with light, geometry, and motion.
			</p>
		</header>
		<section
			class="scene"
			aria-label="Interactive 3D scene"
		>
			<div
				class="scene__canvas"
				id="scene"
			></div>
			<p
				class="scene__status"
				id="scene-status"
				aria-live="polite"
			>
				Drag to orbit · scroll to zoom
			</p>
		</section>
		<footer class="experience__footer">
			<span>Built with Three.js</span>
			<span class="experience__hint">Move your pointer to explore</span>
		</footer>
	</main>
`;

const sceneContainer = document.querySelector<HTMLDivElement>('#scene');
const sceneStatus =
	document.querySelector<HTMLParagraphElement>('#scene-status');

if (!sceneContainer || !sceneStatus) {
	throw new Error('Failed to find the 3D scene elements');
}

try {
	createScene(sceneContainer);
}
catch (error) {
	const details = error instanceof Error ? error.message : String(error);
	sceneStatus.setAttribute('role', 'alert');
	sceneStatus.textContent = [
		'Unable to start the 3D scene. Check that WebGL is enabled.',
		details,
	].join(' ');
}
