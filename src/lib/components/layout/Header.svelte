<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '@iconify/svelte';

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
</script>

<header class="h-16 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6">
	<div class="flex items-center gap-4">
		<!-- Toggle Mobile Sidebar -->
		<button 
			onclick={onToggleSidebar}
			class="w-10 h-10 flex items-center justify-center rounded-lg lg:hidden"
			aria-label="Toggle menu"
		>
			<Icon icon="lucide:menu" class="text-xl" />
		</button>
		
		<!-- Title -->
		{#if title}
			<h1 class="text-sm font-semibold uppercase tracking-wide hidden sm:block">
				{title}
			</h1>
		{/if}
	</div>

	<!-- Actions -->
	<div class="flex items-center gap-2">
		{#if actions}
			{@render actions()}
		{/if}

		<!-- Toggle Sidebar Type (Desktop) -->
		{#if onToggleSidebarType}
			<button 
				onclick={onToggleSidebarType}
				class="w-10 h-10 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 hidden lg:flex"
				aria-label="Toggle sidebar style"
				title="Cambiar estilo de barra lateral"
			>
				<Icon 
					icon={sidebarType === 'full' ? 'lucide:panel-left-close' : 'lucide:panel-left-open'} 
					class="text-lg" 
				/>
			</button>
			<div class="w-px h-6 bg-gray-200 dark:bg-gray-800 hidden lg:block"></div>
		{/if}

		<!-- User Menu -->
		{#if userMenu}
			{@render userMenu()}
		{:else}
			<button class="flex items-center gap-2 px-2 py-1 rounded-lg" aria-label="User menu">
				<span class="text-sm font-medium hidden sm:block">Usuario</span>
				<div class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
					<img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="user" />
				</div>
			</button>
		{/if}
	</div>
</header>