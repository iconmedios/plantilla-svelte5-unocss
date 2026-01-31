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

	// Obtener el tema del config global
	const themeClass = $derived(uiConfig.sidebarTheme === 'default' ? '' : `sidebar-theme-${uiConfig.sidebarTheme}`);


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
		<div class="hr-divider my-2"></div>
	{:else if item.type === 'section'}
		<p class="layout-nav-section px-4 mt-6 mb-2 first:mt-2 text-[10px] uppercase font-bold tracking-widest">
			{item.label}
		</p>
	{:else if item.items}
		<!-- Item con submenú -->
		<div class="space-y-0.5">
			<button 
				onclick={() => toggleSubMenu(item.label || '')}
				class="layout-nav-item w-full flex items-center justify-between gap-2 px-4 py-2 rounded-lg group"
				class:pl-8={level > 0}
			>
				<div class="flex items-center gap-3 min-w-0">
					{#if item.icon}
						<Icon icon={item.icon} class="layout-nav-icon text-lg shrink-0" />
					{/if}
					<span class="layout-nav-text text-sm font-medium truncate">{item.label}</span>
				</div>
				<Icon 
					icon="lucide:chevron-down" 
					class="layout-nav-icon text-sm shrink-0 transition-transform duration-200 {openSubMenus[item.label || ''] ? 'rotate-180' : ''}" 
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
			class="layout-nav-item flex items-center gap-3 px-4 py-2 rounded-lg group"
			class:pl-8={level > 0}
			class:layout-nav-item-active={isActive(item.href)}
		>
			{#if item.icon}
				<Icon icon={item.icon} class="layout-nav-icon text-lg shrink-0" />
			{/if}
			<span class="layout-nav-text text-sm truncate">{item.label}</span>
		</a>
	{/if}
{/snippet}

<!-- Overlay (Mobile) -->
{#if isOpen}
	<button 
		onclick={onToggle}
		class="layout-overlay fixed inset-0 z-40 lg:hidden"
		aria-label="Cerrar menú"
	></button>
{/if}

<!-- Sidebar Container -->
<aside 
	class="layout-sidebar fixed inset-y-0 left-0 z-50 w-64 h-screen transform transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 flex flex-col {isOpen ? 'translate-x-0' : '-translate-x-full'} {className} {themeClass}"
>
	<!-- Logo (Fixed) -->
	<div class="layout-sidebar-header h-16 flex items-center px-6 shrink-0">
		{#if logo}
			{@render logo()}
		{:else}
			<div class="layout-sidebar-logo flex items-center gap-2">
				<div class="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
					<Icon icon="lucide:layout-dashboard" class="text-lg text-inherit" />
				</div>
				<span class="fs-h5 text-inherit font-600">Dashboard</span>
			</div>
		{/if}
	</div>

	<!-- Navigation (Scrollable) -->
	<nav class="layout-sidebar-nav layout-scrollbar flex-1 p-3 overflow-y-auto min-h-0">
		{#each menuItems as item}
			{@render NavItem(item)}
		{/each}
	</nav>

	<!-- Bottom Items (Fixed) -->
	{#if bottomItems.length > 0}
		<div class="shrink-0">
			<nav class="p-3 border-t border-white/5 space-y-0.5">
				{#each bottomItems as item}
					{@render NavItem(item)}
				{/each}
			</nav>
		</div>
	{/if}

	<!-- User Profile (Fixed) -->
	<div class="layout-sidebar-footer p-3 shrink-0">
		{#if userProfile}
			{@render userProfile()}
		{:else}
			<div class="layout-profile p-3 rounded-lg flex items-center gap-3">
				<div class="layout-profile-avatar w-10 h-10 rounded-full shrink-0 overflow-hidden">
					<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="avatar" />
				</div>
				<div class="flex-1 min-w-0">
					<p class="text-sm font-600 truncate">Usuario</p>
					<p class="text-[11px] opacity-60 truncate">usuario@email.com</p>
				</div>
				<button class="btn btn-circle w-8 h-8" aria-label="Opciones">
					<Icon icon="lucide:more-vertical" class="text-lg" />
				</button>
			</div>
		{/if}
	</div>
</aside>

<style>
</style>