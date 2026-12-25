<script lang="ts">
	import Card from '#lib/card.svelte';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';
	import { shuffle } from 'lodash-es';

	let { data }: PageProps = $props();
	let colors = $state<typeof data.colors>([]);

	onMount(() => {
		colors = shuffle(data.colors);

		document.addEventListener('visibilitychange', () => {
			colors = shuffle(colors);
			window.scrollTo(0, 0);
		});
	});
</script>

<div class="container">
	<h1 class="title">colors</h1>
	{#each colors as color (color.hex)}
		<Card name={color.name} hex={color.hex} />
	{/each}
</div>

<style>
	.container {
		padding: 16px;
		display: flex;
		flex-direction: column;
		gap: 16px;
		max-width: 800px;
		margin: 0 auto;
	}

	.title {
		margin-left: 4px;
	}
</style>
