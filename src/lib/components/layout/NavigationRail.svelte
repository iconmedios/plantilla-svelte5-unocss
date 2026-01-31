<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';
	import { uiConfig } from '$lib/config/ui.svelte';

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

	// Obtener el tema del config global
	const themeClass = $derived(uiConfig.sidebarTheme === 'default' ? '' : `sidebar-theme-${uiConfig.sidebarTheme}`);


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
		<div class="layout-rail-divider w-full h-px my-2"></div>
	{:else if item.type === 'section'}
		<!-- Indicador visual de sección en rail -->
		<div class="w-8 h-0.5 bg-neutral-300 dark:bg-neutral-700 rounded-full my-3"></div>
	{:else}
		<button
			type="button"
			onmouseenter={() => handleRailItemEnter(item)}
			onmouseleave={handleRailItemLeave}
			class="layout-rail-item w-14 h-14 flex items-center justify-center rounded-xl relative group"
			class:layout-rail-item-active={isActive(item.href) || hasActiveChild(item)}
			title={item.label}
			onclick={() => !item.items && item.href && (window.location.href = item.href)}
		>
			<Icon 
				icon={item.icon || 'lucide:circle'} 
				class="text-2xl"
			/>
			
			<!-- Indicador de activo -->
			{#if isActive(item.href) || hasActiveChild(item)}
				<div class="layout-rail-indicator absolute left-0 w-1 h-8 rounded-r-full"></div>
			{/if}

			<!-- Indicador de submenú -->
			{#if item.items && item.items.length > 0}
				<div class="absolute top-1 right-1 w-1.5 h-1.5 bg-neutral-400 dark:bg-neutral-600 rounded-full"></div>
			{/if}
		</button>
	{/if}
{/snippet}

<div class="hidden lg:flex sticky top-0 z-40 h-screen">
	<!-- Rail Principal -->
	<aside class="layout-rail w-20 h-screen flex flex-col {themeClass}">
		<!-- Header / Logo -->
		<div class="layout-rail-header h-16 flex items-center justify-center">
			{#if logo}
				{@render logo()}
			{:else}
				<div class="w-10 h-10 bg-neutral-900 dark:bg-neutral-50 rounded-xl flex items-center justify-center">
					<Icon icon="lucide:layout-dashboard" class="text-xl text-neutral-50 dark:text-neutral-900" />
				</div>
			{/if}
		</div>

		<!-- Navigation -->
		<nav class="layout-scrollbar flex-1 flex flex-col items-center py-4 space-y-1 overflow-y-auto">
			{#each menuItems as item}
				{@render RailItem(item)}
			{/each}
		</nav>

		<!-- Bottom Items -->
		{#if bottomItems.length > 0}
			<nav class="layout-rail-footer flex flex-col items-center py-4 space-y-1">
				{#each bottomItems as item}
					{@render RailItem(item)}
				{/each}
			</nav>
		{/if}

		<!-- User Profile -->
		<div class="layout-rail-footer p-3 flex flex-col items-center">
			{#if userProfile}
				{@render userProfile()}
			{:else}
				<button class="layout-profile-avatar w-11 h-11 rounded-full overflow-hidden">
					<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="avatar" />
				</button>
			{/if}
		</div>
	</aside>

	<!-- Drawer Panel para Submenús -->
	{#if isDrawerOpen && activeDrawer && activeDrawer.items}
		<div 
			role="navigation"
			onmouseenter={handleDrawerEnter}
			onmouseleave={handleDrawerLeave}
			class="layout-drawer fixed left-20 top-0 h-screen w-64 z-30 layout-animate-in {themeClass}"
		>
			<!-- Header del Drawer -->
			<div class="layout-drawer-header h-16 flex items-center px-6">
				<div class="flex items-center gap-3">
					{#if activeDrawer.icon}
						<Icon icon={activeDrawer.icon} class="layout-icon text-xl" />
					{/if}
					<h3 class="layout-drawer-title text-sm font-semibold">{activeDrawer.label}</h3>
				</div>
			</div>

			<!-- Contenido del Drawer -->
			<nav class="p-3 space-y-0.5">
				{#each activeDrawer.items as subItem}
					{#if subItem.type === 'divider'}
						<div class="layout-divider h-px my-2"></div>
					{:else if subItem.type === 'section'}
						<p class="layout-nav-section text-xs font-semibold uppercase tracking-wide px-3 mt-3 mb-1">
							{subItem.label}
						</p>
					{:else}
						<a 
							href={subItem.href}
							class="layout-drawer-item flex items-center gap-3 px-3 py-2 rounded-lg"
							class:layout-drawer-item-active={isActive(subItem.href)}
						>
							{#if subItem.icon}
								<Icon icon={subItem.icon} class="layout-nav-icon text-lg" />
							{/if}
							<span class="layout-nav-text text-sm">{subItem.label}</span>
						</a>
					{/if}
				{/each}
			</nav>
		</div>
	{/if}
</div>

<style>
</style>