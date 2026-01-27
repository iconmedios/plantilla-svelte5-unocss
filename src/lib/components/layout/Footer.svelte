<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

<footer class="py-6 px-6 border-t border-gray-200 dark:border-gray-800 text-center">
	{#if children}
		{@render children()}
	{:else}
		<p class="text-sm opacity-60">
			© {new Date().getFullYear()} - Dashboard
		</p>
	{/if}
</footer>