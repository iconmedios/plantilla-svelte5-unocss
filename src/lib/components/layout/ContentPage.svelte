<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { navSidebar } from '$lib/config/sidebar';
	import type { MenuItem } from '$lib/types';

	// --- Props ---
	let {
		title: customTitle,
		subtitle = '',
		actions,
		children
	}: {
		title?: string;
		subtitle?: string;
		actions?: Snippet;
		children?: Snippet;
	} = $props();

	// --- Lógica para encontrar el título automáticamente ---
	function findTitleForPath(path: string, items: MenuItem[]): string | null {
		for (const item of items) {
			if (item.href === path) {
				return item.label || null;
			}
			if (item.items) {
				const found = findTitleForPath(path, item.items);
				if (found) return found;
			}
		}
		return null;
	}

	// --- Estado Derivado ---
	const title = $derived(customTitle || findTitleForPath(page.url.pathname, (navSidebar as MenuItem[])) || 'Dashboard');
</script>


<div class="content-page">
	<!-- Cabecera de Página -->
	<section class="content-page-header">
		<div class="container">
			<div class="grid gap-1">
				<h1 class="text-4xl font-800 tracking-tight">{title}</h1>
				{#if subtitle}
					<p class="content-page-subtitle">{subtitle}</p>
				{/if}
			</div>

			{#if actions}
				<div class="content-page-actions">
					{@render actions()}
				</div>
			{/if}
		</div>
	</section>

	<!-- Contenido principal -->
	<div class="container py-8">
		{#if children}
			{@render children()}
		{/if}
	</div>
</div>
