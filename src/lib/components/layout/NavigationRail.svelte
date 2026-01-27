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
		menuItems: MenuItem[];
		bottomItems?: MenuItem[];
		logo?: Snippet;
		userProfile?: Snippet;
		activePath: string;
	}

	let { menuItems, bottomItems = [], logo, userProfile, activePath }: Props = $props();

	// Estado para el panel de submenús
	let activeDrawer = $state<MenuItem | null>(null);
	let isDrawerOpen = $state(false);
	let closeTimeout: any;

	function isActive(href?: string): boolean {
		return href === activePath;
	}

	function hasActiveChild(item: MenuItem): boolean {
		return item.items?.some(sub => sub.href === activePath) ?? false;
	}

	function handleRailItemEnter(item: MenuItem) {
		clearTimeout(closeTimeout);
		if (item.items && item.items.length > 0) {
			activeDrawer = item;
			isDrawerOpen = true;
		}
	}

	function handleRailItemLeave() {
		closeTimeout = setTimeout(() => {
			isDrawerOpen = false;
		}, 150);
	}

	function handleDrawerEnter() {
		clearTimeout(closeTimeout);
	}

	function handleDrawerLeave() {
		closeTimeout = setTimeout(() => {
			isDrawerOpen = false;
		}, 150);
	}
</script>

{#snippet RailItem(item: MenuItem)}
	{#if item.type === 'divider'}
		<div class="w-full h-px bg-gray-200 dark:bg-gray-800 my-2"></div>
	{:else if item.type === 'section'}
		<!-- Indicador visual de sección en rail -->
		<div class="w-8 h-0.5 bg-gray-300 dark:bg-gray-700 rounded-full my-3"></div>
	{:else}
		<button
			type="button"
			onmouseenter={() => handleRailItemEnter(item)}
			onmouseleave={handleRailItemLeave}
			class="w-14 h-14 flex items-center justify-center rounded-xl transition-all relative group"
			class:bg-gray-100={isActive(item.href) || hasActiveChild(item)}
			class:dark:bg-gray-800={isActive(item.href) || hasActiveChild(item)}
			title={item.label}
			onclick={() => !item.items && item.href && (window.location.href = item.href)}
		>
			<Icon 
				icon={item.icon || 'lucide:circle'} 
				class="text-2xl"
			/>
			
			<!-- Indicador de activo -->
			{#if isActive(item.href) || hasActiveChild(item)}
				<div class="absolute left-0 w-1 h-8 bg-gray-900 dark:bg-white rounded-r-full"></div>
			{/if}

			<!-- Indicador de submenú -->
			{#if item.items && item.items.length > 0}
				<div class="absolute top-1 right-1 w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full"></div>
			{/if}
		</button>
	{/if}
{/snippet}

<div class="hidden lg:flex sticky top-0 z-40 h-screen">
	<!-- Rail Principal -->
	<aside class="w-20 flex flex-col bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800">
		<!-- Logo -->
		<div class="h-16 flex items-center justify-center border-b border-gray-200 dark:border-gray-800">
			{#if logo}
				{@render logo()}
			{:else}
				<div class="w-10 h-10 bg-gray-900 dark:bg-white rounded-xl flex items-center justify-center">
					<Icon icon="lucide:layout-dashboard" class="text-xl text-white dark:text-gray-900" />
				</div>
			{/if}
		</div>

		<!-- Navigation -->
		<nav class="flex-1 flex flex-col items-center py-4 space-y-1 overflow-y-auto">
			{#each menuItems as item}
				{@render RailItem(item)}
			{/each}
		</nav>

		<!-- Bottom Items -->
		{#if bottomItems.length > 0}
			<nav class="flex flex-col items-center py-4 space-y-1 border-t border-gray-200 dark:border-gray-800">
				{#each bottomItems as item}
					{@render RailItem(item)}
				{/each}
			</nav>
		{/if}

		<!-- User Profile -->
		<div class="p-3 border-t border-gray-200 dark:border-gray-800 flex flex-col items-center">
			{#if userProfile}
				{@render userProfile()}
			{:else}
				<button class="w-11 h-11 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
					<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="avatar" />
				</button>
			{/if}
		</div>
	</aside>

	<!-- Drawer Panel para Submenús -->
	{#if isDrawerOpen && activeDrawer && activeDrawer.items}
		<div 
			onmouseenter={handleDrawerEnter}
			onmouseleave={handleDrawerLeave}
			class="fixed left-20 top-0 h-screen w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 shadow-xl z-30 animate-slide-in"
		>
			<!-- Header del Drawer -->
			<div class="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
				<div class="flex items-center gap-3">
					{#if activeDrawer.icon}
						<Icon icon={activeDrawer.icon} class="text-xl" />
					{/if}
					<h3 class="text-sm font-semibold">{activeDrawer.label}</h3>
				</div>
			</div>

			<!-- Contenido del Drawer -->
			<nav class="p-3 space-y-0.5">
				{#each activeDrawer.items as subItem}
					{#if subItem.type === 'divider'}
						<div class="h-px bg-gray-200 dark:bg-gray-800 my-2"></div>
					{:else if subItem.type === 'section'}
						<p class="text-xs font-semibold uppercase tracking-wide px-3 mt-3 mb-1 opacity-60">
							{subItem.label}
						</p>
					{:else}
						<a 
							href={subItem.href}
							class="flex items-center gap-3 px-3 py-2 rounded-lg transition-all"
							class:bg-gray-100={isActive(subItem.href)}
							class:dark:bg-gray-800={isActive(subItem.href)}
							class:font-semibold={isActive(subItem.href)}
						>
							{#if subItem.icon}
								<Icon icon={subItem.icon} class="text-lg" />
							{/if}
							<span class="text-sm">{subItem.label}</span>
						</a>
					{/if}
				{/each}
			</nav>
		</div>
	{/if}
</div>

<style>
	@keyframes slide-in {
		from {
			opacity: 0;
			transform: translateX(-10px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	.animate-slide-in {
		animation: slide-in 0.15s ease-out;
	}

	/* Scrollbar */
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