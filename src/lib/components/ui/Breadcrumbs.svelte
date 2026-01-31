<script lang="ts">
	// src/lib/components/ui/Breadcrumbs.svelte
	import { page } from '$app/state';
	import { navSidebar } from '$lib/config/sidebar';
	import type { MenuItem } from '$lib/types';

	// Función para buscar el nombre del segmento en la configuración del sidebar
	function findLabel(path: string, items: MenuItem[]): string | null {
		for (const item of items) {
			if (item.href === path) return item.label || null;
			if (item.items) {
				const found = findLabel(path, item.items);
				if (found) return found;
			}
		}
		return null;
	}

	// Breadcrumbs derivados de la ruta actual
	const breadcrumbs = $derived.by(() => {
		const pathSegments = page.url.pathname.split('/').filter(Boolean);
		const crumbs: { name: string; link: string }[] = [];
		let currentPath = '';

		for (const segment of pathSegments) {
			currentPath += `/${segment}`;
			// Buscamos en el sidebar, si no, capitalizamos el segmento
			const name = findLabel(currentPath, navSidebar as MenuItem[]) ?? 
						 segment.charAt(0).toUpperCase() + segment.slice(1);

			crumbs.push({
				name,
				link: currentPath
			});
		}
		return crumbs;
	});
</script>

<nav class="flex items-center gap-2 flex-wrap text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
	<a href="/" class="hover:text-primary-500 transition-colors">Home</a>
	{#each breadcrumbs as crumb, i (crumb.link)}
		<span class="opacity-30">/</span>
		{#if i === breadcrumbs.length - 1}
			<span class="text-neutral-900 dark:text-neutral-50">{crumb.name}</span>
		{:else}
			<a href={crumb.link} class="hover:text-primary-500 transition-colors">{crumb.name}</a>
		{/if}
	{/each}
</nav>
