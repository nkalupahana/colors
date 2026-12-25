<script lang="ts">
	import Card from '#lib/card.svelte';
	import { onMount } from 'svelte';
	import type { PageProps } from './$types';
	import { shuffle } from 'lodash-es';
	import ArrowClockwiseIcon from 'phosphor-svelte/lib/ArrowClockwiseIcon';

	let { data }: PageProps = $props();
	let colors = $state<typeof data.colors>([]);
	let spinning = $state(false);

	onMount(() => {
		colors = shuffle(data.colors);
	});
</script>

<svelte:document
	onvisibilitychange={() => {
		colors = shuffle(colors);
		window.scrollTo(0, 0);
	}}
/>

<div class="container">
	<div class="title">
		<h1>colors</h1>
		<button
			class="refresh"
			class:spinning
			aria-label="Shuffle colors"
			onclick={() => {
				colors = shuffle(colors);
				spinning = true;
			}}
			onanimationend={() => {
				spinning = false;
			}}
		>
			<ArrowClockwiseIcon size={20} />
		</button>
	</div>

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
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 12px;
	}

	.refresh {
		all: unset;
		cursor: pointer;
		margin-top: 2px;
	}

	.spinning {
		animation: spin 0.5s linear;
	}

	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}
</style>
