<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';
	import { getContext } from 'svelte';

	interface Props {
		onToggleSidebar: () => void;
		onToggleSidebarType?: () => void;
		sidebarType?: 'full' | 'rail';
		title?: string;
		actions?: Snippet;
		userMenu?: Snippet;
	}

	let { 
		onToggleSidebar, 
		onToggleSidebarType,
		sidebarType = 'full',
		title = '', 
		actions, 
		userMenu 
	}: Props = $props();

	// Obtener gestión de tema del layout raíz
	const theme = getContext<{ isDark: boolean; toggleTheme: () => void }>('theme');
</script>

<header class="layout-header h-16 sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6">
	<div class="flex items-center gap-4">
		<!-- Toggle Mobile Sidebar -->
		<button 
			onclick={onToggleSidebar}
			class="layout-header-button w-10 h-10 flex items-center justify-center rounded-lg lg:hidden"
			aria-label="Toggle menu"
		>
			<Icon icon="lucide:menu" class="text-xl" />
		</button>
		
		<!-- Title -->
		{#if title}
			<h1 class="text-sm font-600 tracking-tight hidden sm:block opacity-70">
				{title}
			</h1>
		{/if}
	</div>

	<!-- Actions -->
	<div class="flex items-center gap-2">
		<!-- Theme Toggle -->
		<button 
			onclick={theme?.toggleTheme}
			class="btn btn-circle"
			aria-label="Cambiar tema"
			title={theme?.isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
		>
			<Icon icon={theme?.isDark ? 'lucide:sun' : 'lucide:moon'} class="text-lg" />
		</button>

		<div class="w-px h-6 bg-border mx-1 my-0"></div>

		{#if actions}
			{@render actions()}
		{/if}

		<!-- Toggle Sidebar Type (Desktop) -->
		{#if onToggleSidebarType}
			<button 
				onclick={onToggleSidebarType}
				class="btn btn-circle hidden lg:flex"
				aria-label="Toggle sidebar style"
				title="Cambiar estilo de barra lateral"
			>
				<Icon 
					icon={sidebarType === 'full' ? 'lucide:panel-left-close' : 'lucide:panel-left-open'} 
					class="text-lg" 
				/>
			</button>
			<div class="w-px h-6 bg-border mx-1 my-0 hidden lg:block"></div>
		{/if}

		<!-- User Menu -->
		{#if userMenu}
			{@render userMenu()}
		{:else}
			<button class="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-[var(--layout-nav-item-hover)] transition-colors" aria-label="User menu">
				<span class="text-sm font-medium hidden sm:block">Usuario</span>
				<div class="layout-profile-avatar w-8 h-8 rounded-full overflow-hidden">
					<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="user" />
				</div>
			</button>
		{/if}
	</div>
</header>