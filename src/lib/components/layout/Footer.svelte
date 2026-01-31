<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

<footer class="layout-footer py-6 px-6 text-center">
	{#if children}
		{@render children()}
	{:else}
		<p class="text-sm">
			© {new Date().getFullYear()} - Cactus System
		</p>
	{/if}
</footer>