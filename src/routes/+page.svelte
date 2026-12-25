<script lang="ts">
	import Card from '#lib/card.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="container">
	<h1 class="title">colors</h1>
	{#each data.colors as color (color.hex)}
		<Card name={color.name} hex={color.hex} />
	{/each}
</div>

<style>
	.container {
		padding: 16px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.title {
		padding-top: 8px;
		padding-bottom: 8px;
	}
</style>
