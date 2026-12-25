import adapter from '@sveltejs/adapter-static';
import { withPwa } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		withPwa(
			// SvelteKit options
			{
				compilerOptions: {
					// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},
				adapter: adapter()
			},
			// PWA options
			{
				registerType: 'autoUpdate',
				manifest: {
					name: 'colors',
					short_name: 'colors',
					start_url: '/',
					display: 'standalone',
					background_color: '#ffffff',
					theme_color: '#ffffff',
					icons: [
						{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
						{ src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
					]
				}
			}
		)
	]
});
