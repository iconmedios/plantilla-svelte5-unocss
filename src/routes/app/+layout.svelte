<script lang="ts">
	import { onMount } from 'svelte';
	import Header from '$lib/components/layout/Header.svelte';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import NavigationRail from '$lib/components/layout/NavigationRail.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import Icon from '@iconify/svelte';
	import { navSidebar, bottomItems } from '$lib/config/sidebar';


	// Props del layout
	let { children } = $props();

	// Estado
	let isSidebarOpen = $state(false);
	let sidebarType = $state<'full' | 'rail'>('full');
	let currentPath = $state('/dashboard');

	function toggleSidebar() {
		isSidebarOpen = !isSidebarOpen;
	}

	function toggleSidebarType() {
		sidebarType = sidebarType === 'full' ? 'rail' : 'full';
	}

	// Simular cambio de ruta
	onMount(() => {
		// Aquí integrarías tu router real (SvelteKit, etc)
		currentPath = window.location.pathname;
	});
</script>

<!-- Barra Lateral (Sidebar/Rail) -->
{#if sidebarType === 'full'}
	<Sidebar 
		isOpen={isSidebarOpen}
		onToggle={toggleSidebar}
		menuItems={navSidebar}
		{bottomItems}
		activePath={currentPath}
	/>
{/if}

{#if sidebarType === 'rail'}
	<Sidebar 
		isOpen={isSidebarOpen}
		onToggle={toggleSidebar}
		menuItems={navSidebar}
		{bottomItems}
		activePath={currentPath}
		class="lg:hidden"
	/>
	<NavigationRail 
		menuItems={navSidebar}
		{bottomItems}
		activePath={currentPath}
	/>
{/if}

<!-- Área Principal de Contenido -->
<div class="layout-main min-h-screen min-w-0">
	<Header 
		onToggleSidebar={toggleSidebar}
		onToggleSidebarType={toggleSidebarType}
		{sidebarType}
		title="Panel de Control"
	>
		{#snippet actions()}
			<button 
				class="btn btn-circle"
				aria-label="Notificaciones"
			>
				<Icon icon="lucide:bell" class="text-lg" />
			</button>
			<button 
				class="btn btn-circle"
				aria-label="Buscar"
			>
				<Icon icon="lucide:search" class="text-lg" />
			</button>
		{/snippet}
	</Header>

	<main class="layout-content flex flex-col">
		{@render children()}
	</main>

	<Footer />
</div>