<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';

	interface MenuItem {
		type?: 'link' | 'section' | 'divider';
		label?: string;
		href?: string;
		icon?: string;
		items?: MenuItem[];
	}

	interface Props {
		isOpen: boolean;
		onToggle: () => void;
		menuItems: MenuItem[];
		bottomItems?: MenuItem[];
		logo?: Snippet;
		userProfile?: Snippet;
		activePath: string;
		class?: string;
	}

	let { 
		isOpen, 
		onToggle, 
		menuItems, 
		bottomItems = [], 
		logo, 
		userProfile, 
		activePath,
		class: className = ''
	}: Props = $props();

	// Estado para submenús abiertos
	let openSubMenus = $state<Record<string, boolean>>({});

	function toggleSubMenu(label: string) {
		openSubMenus[label] = !openSubMenus[label];
	}

	// Auto-expandir submenús que contienen la ruta activa
	$effect(() => {
		menuItems.forEach(item => {
			if (item.items?.some(sub => sub.href === activePath)) {
				openSubMenus[item.label || ''] = true;
			}
		});
	});

	function isActive(href?: string): boolean {
		return href === activePath;
	}
</script>

{#snippet NavItem(item: MenuItem, level = 0)}
	{#if item.type === 'divider'}
		<div class="h-px bg-gray-200 dark:bg-gray-800 my-2"></div>
	{:else if item.type === 'section'}
		<p class="text-xs font-semibold uppercase tracking-wide px-4 mt-4 mb-2 first:mt-2 opacity-60">
			{item.label}
		</p>
	{:else if item.items}
		<!-- Item con submenú -->
		<div class="space-y-0.5">
			<button 
				onclick={() => toggleSubMenu(item.label || '')}
				class="w-full flex items-center justify-between gap-2 px-4 py-2 rounded-lg transition-all group"
				class:pl-8={level > 0}
			>
				<div class="flex items-center gap-3 min-w-0">
					{#if item.icon}
						<Icon icon={item.icon} class="text-lg shrink-0" />
					{/if}
					<span class="text-sm font-medium truncate">{item.label}</span>
				</div>
				<Icon 
					icon="lucide:chevron-down" 
					class="text-sm shrink-0 transition-transform duration-200 {openSubMenus[item.label || ''] ? 'rotate-180' : ''}" 
				/>
			</button>
			{#if openSubMenus[item.label || '']}
				<div class="space-y-0.5" class:pl-4={level === 0}>
					{#each item.items as subItem}
						{@render NavItem(subItem, level + 1)}
					{/each}
				</div>
			{/if}
		</div>
	{:else}
		<!-- Link simple -->
		<a 
			href={item.href}
			class="flex items-center gap-3 px-4 py-2 rounded-lg transition-all group"
			class:pl-8={level > 0}
			class:bg-gray-100={isActive(item.href)}
			class:dark:bg-gray-800={isActive(item.href)}
			class:font-semibold={isActive(item.href)}
		>
			{#if item.icon}
				<Icon icon={item.icon} class="text-lg shrink-0" />
			{/if}
			<span class="text-sm truncate">{item.label}</span>
		</a>
	{/if}
{/snippet}

<!-- Overlay (Mobile) -->
{#if isOpen}
	<button 
		onclick={onToggle}
		class="fixed inset-0 bg-black/20 z-40 lg:hidden"
		aria-label="Cerrar menú"
	></button>
{/if}

<!-- Sidebar Container -->
<aside 
	class="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 flex flex-col {isOpen ? 'translate-x-0' : '-translate-x-full'} {className}"
>
	<!-- Logo (Fixed) -->
	<div class="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800 shrink-0">
		{#if logo}
			{@render logo()}
		{:else}
			<div class="flex items-center gap-2">
				<div class="w-8 h-8 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center">
					<Icon icon="lucide:layout-dashboard" class="text-lg text-white dark:text-gray-900" />
				</div>
				<span class="text-lg font-bold">Dashboard</span>
			</div>
		{/if}
	</div>

	<!-- Navigation (Scrollable) -->
	<nav class="flex-1 p-3 overflow-y-auto min-h-0">
		{#each menuItems as item}
			{@render NavItem(item)}
		{/each}
	</nav>

	<!-- Bottom Items (Fixed) -->
	{#if bottomItems.length > 0}
		<div class="shrink-0">
			<nav class="p-3 border-t border-gray-200 dark:border-gray-800 space-y-0.5">
				{#each bottomItems as item}
					{@render NavItem(item)}
				{/each}
			</nav>
		</div>
	{/if}

	<!-- User Profile (Fixed) -->
	<div class="p-3 border-t border-gray-200 dark:border-gray-800 shrink-0">
		{#if userProfile}
			{@render userProfile()}
		{:else}
			<div class="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg flex items-center gap-3 border border-gray-200 dark:border-gray-800">
				<div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0 overflow-hidden">
					<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="avatar" />
				</div>
				<div class="flex-1 min-w-0">
					<p class="text-sm font-semibold truncate">Usuario</p>
					<p class="text-xs opacity-60 truncate">usuario@email.com</p>
				</div>
				<button class="w-8 h-8 flex items-center justify-center" aria-label="Opciones">
					<Icon icon="lucide:more-vertical" class="text-lg" />
				</button>
			</div>
		{/if}
	</div>
</aside>

<style>
	/* Scrollbar personalizada */
	nav::-webkit-scrollbar {
		width: 4px;
	}
	nav::-webkit-scrollbar-track {
		background: transparent;
	}
	nav::-webkit-scrollbar-thumb {
		background: rgb(209 213 219);
		border-radius: 10px;
	}
	:global(.dark) nav::-webkit-scrollbar-thumb {
		background: rgb(55 65 81);
	}
</style>