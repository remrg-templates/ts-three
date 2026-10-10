import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createScene(container: HTMLElement): () => void {
	const scene = new THREE.Scene();
	scene.background = new THREE.Color('#090b16');

	const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
	camera.position.set(3.8, 2.8, 5.4);

	const renderer = new THREE.WebGLRenderer({ antialias: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.outputColorSpace = THREE.SRGBColorSpace;
	renderer.toneMapping = THREE.ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.15;
	renderer.domElement.setAttribute(
		'aria-label',
		'Interactive 3D scene. Drag to orbit and scroll to zoom.'
	);
	renderer.domElement.tabIndex = 0;
	container.append(renderer.domElement);

	const controls = new OrbitControls(camera, renderer.domElement);
	controls.enableDamping = true;
	controls.dampingFactor = 0.06;
	controls.minDistance = 3;
	controls.maxDistance = 9;
	controls.target.set(0, 0.15, 0);

	const ambientLight = new THREE.HemisphereLight('#dce6ff', '#27213e', 2);
	scene.add(ambientLight);

	const keyLight = new THREE.DirectionalLight('#fff1d6', 3.5);
	keyLight.position.set(3, 5, 4);
	scene.add(keyLight);

	const fillLight = new THREE.PointLight('#708bff', 16, 12);
	fillLight.position.set(-3, 1, -2);
	scene.add(fillLight);

	const object = new THREE.Mesh(
		new THREE.TorusKnotGeometry(0.9, 0.28, 180, 24),
		new THREE.MeshStandardMaterial({
			color: '#a9a3ff',
			metalness: 0.45,
			roughness: 0.27,
		})
	);
	object.position.y = 0.15;
	object.castShadow = true;
	scene.add(object);

	const orbit = new THREE.Mesh(
		new THREE.TorusGeometry(1.75, 0.012, 8, 160),
		new THREE.MeshBasicMaterial({
			color: '#77dbd0',
			transparent: true,
			opacity: 0.65,
		})
	);
	orbit.rotation.x = Math.PI / 2.7;
	orbit.position.y = 0.15;
	scene.add(orbit);

	const grid = new THREE.GridHelper(14, 28, '#555d87', '#242943');
	grid.position.y = -1.5;
	const gridMaterial = grid.material;

	if (Array.isArray(gridMaterial)) {
		for (const material of gridMaterial) {
			material.transparent = true;
			material.opacity = 0.35;
		}
	}
	else {
		gridMaterial.transparent = true;
		gridMaterial.opacity = 0.35;
	}

	scene.add(grid);

	const resize = (): void => {
		const { width, height } = container.getBoundingClientRect();
		const sceneWidth = Math.max(width, 1);
		const sceneHeight = Math.max(height, 1);

		camera.aspect = sceneWidth / sceneHeight;
		camera.updateProjectionMatrix();
		renderer.setSize(sceneWidth, sceneHeight, false);
	};

	resize();
	window.addEventListener('resize', resize);

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	let elapsed = 0;
	let previousTime = 0;

	renderer.setAnimationLoop((time) => {
		const delta = Math.min((time - previousTime) / 1000, 0.05);
		previousTime = time;

		if (!reducedMotion.matches) {
			elapsed += delta;
			object.rotation.y = elapsed * 0.24;
			object.rotation.x = Math.sin(elapsed * 0.2) * 0.12;
			orbit.rotation.z = elapsed * 0.08;
		}

		controls.update();
		renderer.render(scene, camera);
	});

	const dispose = (): void => {
		renderer.setAnimationLoop(null);
		window.removeEventListener('resize', resize);
		window.removeEventListener('pagehide', handlePageHide);
		controls.dispose();

		scene.traverse((child) => {
			if (child instanceof THREE.Mesh) {
				child.geometry.dispose();

				if (Array.isArray(child.material)) {
					for (const material of child.material) {
						material.dispose();
					}
				}
				else {
					child.material.dispose();
				}
			}
			else if (child instanceof THREE.LineSegments) {
				child.geometry.dispose();

				if (Array.isArray(child.material)) {
					for (const material of child.material) {
						material.dispose();
					}
				}
				else {
					child.material.dispose();
				}
			}
		});

		renderer.dispose();
		renderer.domElement.remove();
	};

	const handlePageHide = (): void => dispose();
	window.addEventListener('pagehide', handlePageHide, { once: true });

	return dispose;
}
