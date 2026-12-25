<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div>
	<h1>Colors</h1>
	{#each data.colors as color (color.hex)}
		<div>{color.hex}</div>
	{/each}
</div>
