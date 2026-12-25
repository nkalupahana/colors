<script lang="ts">
	const { name, hex }: { name: string; hex: string } = $props();
</script>

<div class="card" style:--color={hex}>
	<div class="color-box">
		<div class="description">
			<span>{name}</span>
			<span class="hex">{hex}</span>
		</div>
	</div>
</div>

<style>
	.card {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 40dvh;
		gap: 8px;
	}

	.color-box {
		width: 100%;
		height: 100%;
		background-color: var(--color);
		border-radius: 16px;
		display: flex;
		align-items: flex-end;

		.description {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			width: 100%;
			padding: 8px 12px;
			color: contrast-color(var(--color));

			.hex {
				font-family: monospace;
			}
		}
	}
</style>
