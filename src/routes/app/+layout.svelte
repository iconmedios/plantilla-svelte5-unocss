<script lang="ts">
	import { onMount } from 'svelte';
	import Header from '../../lib/components/layout/Header.svelte';
	import Sidebar from '../../lib/components/layout/Sidebar.svelte';
	import NavigationRail from '../../lib/components/layout/NavigationRail.svelte';
	import Footer from '../../lib/components/layout/Footer.svelte';
	import Icon from '@iconify/svelte';
	import type { MenuItem } from '../../lib/types';

	// Ejemplo de estructura de menú
	const menuItems: MenuItem[] = [
		{
			type: 'section',
			label: 'Principal'
		},
		{
			type: 'link',
			label: 'Dashboard',
			href: '/dashboard',
			icon: 'lucide:layout-dashboard'
		},
		{
			type: 'link',
			label: 'Analytics',
			href: '/analytics',
			icon: 'lucide:bar-chart-3'
		},
		{
			type: 'divider'
		},
		{
			type: 'section',
			label: 'Gestión'
		},
		{
			type: 'link',
			label: 'Usuarios',
			icon: 'lucide:users',
			items: [
				{
					type: 'link',
					label: 'Lista de usuarios',
					href: '/users/list',
					icon: 'lucide:list'
				},
				{
					type: 'link',
					label: 'Crear usuario',
					href: '/users/create',
					icon: 'lucide:user-plus'
				},
				{
					type: 'divider'
				},
				{
					type: 'link',
					label: 'Roles y permisos',
					href: '/users/roles',
					icon: 'lucide:shield'
				}
			]
		},
		{
			type: 'link',
			label: 'Productos',
			icon: 'lucide:package',
			items: [
				{
					type: 'link',
					label: 'Catálogo',
					href: '/products/catalog',
					icon: 'lucide:grid-3x3'
				},
				{
					type: 'link',
					label: 'Inventario',
					href: '/products/inventory',
					icon: 'lucide:clipboard-list'
				},
				{
					type: 'link',
					label: 'Categorías',
					href: '/products/categories',
					icon: 'lucide:folder'
				}
			]
		},
		{
			type: 'link',
			label: 'Reportes',
			href: '/reports',
			icon: 'lucide:file-text'
		}
	];

	const bottomItems: MenuItem[] = [
		{
			type: 'divider'
		},
		{
			type: 'link',
			label: 'Configuración',
			href: '/settings',
			icon: 'lucide:settings'
		},
		{
			type: 'link',
			label: 'Ayuda',
			href: '/help',
			icon: 'lucide:help-circle'
		}
	];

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

<div class="min-h-screen bg-gray-50 dark:bg-gray-900 flex transition-colors duration-300">
	<!-- Sidebar Full -->
	{#if sidebarType === 'full'}
		<Sidebar 
			isOpen={isSidebarOpen}
			onToggle={toggleSidebar}
			{menuItems}
			{bottomItems}
			activePath={currentPath}
		/>
	{/if}

	<!-- Sidebar Rail -->
	{#if sidebarType === 'rail'}
		<!-- Mobile: mostrar sidebar full -->
		<Sidebar 
			isOpen={isSidebarOpen}
			onToggle={toggleSidebar}
			{menuItems}
			{bottomItems}
			activePath={currentPath}
			class="lg:hidden"
		/>
		<!-- Desktop: mostrar rail -->
		<NavigationRail 
			{menuItems}
			{bottomItems}
			activePath={currentPath}
		/>
	{/if}

	<!-- Main Content -->
	<div class="flex-1 flex flex-col min-w-0">
		<Header 
			onToggleSidebar={toggleSidebar}
			onToggleSidebarType={toggleSidebarType}
			{sidebarType}
			title="Panel de Control"
		>
			{#snippet actions()}
				<button 
					class="w-10 h-10 flex items-center justify-center rounded-lg"
					aria-label="Notificaciones"
				>
					<Icon icon="lucide:bell" class="text-lg" />
				</button>
				<button 
					class="w-10 h-10 flex items-center justify-center rounded-lg"
					aria-label="Buscar"
				>
					<Icon icon="lucide:search" class="text-lg" />
				</button>
				<div class="w-px h-6 bg-gray-200 dark:bg-gray-800"></div>
			{/snippet}
		</Header>

		<main class="flex-1 p-4 lg:p-8">
			<div class="max-w-6xl mx-auto">
				{@render children()}
			</div>
		</main>

		<Footer />
	</div>
</div>