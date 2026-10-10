import { expect, test } from '@playwright/test';

test('renders the starter scene or an accessible WebGL fallback', async ({
	page,
}) => {
	await page.goto('/');

	await expect(page).toHaveTitle(/{{ remrg:var project-name }}/);
	await expect(
		page.getByRole('heading', { name: 'A tiny universe' })
	).toBeVisible();
	await expect(
		page.getByRole('region', { name: 'Interactive 3D scene' })
	).toBeVisible();

	const canvas = page.getByLabel(
		'Interactive 3D scene. Drag to orbit and scroll to zoom.'
	);
	const fallback = page.getByRole('alert');

	await expect
		.poll(async () => (await canvas.count()) + (await fallback.count()))
		.toBe(1);

	if (await canvas.count()) {
		await expect(canvas).toBeVisible();
	}
	else {
		await expect(fallback).toContainText('Check that WebGL is enabled.');
	}
});
