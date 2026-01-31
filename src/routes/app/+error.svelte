<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
</script>

<div class="flex-1 w-full flex flex-col items-center justify-center text-center px-4">
	<!-- Icono de Estado -->
	<div class="relative mb-8">
		<div class="absolute inset-0 bg-primary-100 dark:bg-primary-900/30 blur-3xl  scale-150 opacity-50"></div>
		<div class="relative w-24 h-24 bg-white dark:bg-neutral-800 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 animate-bounce">
			<Icon 
				icon={page.status === 404 ? 'lucide:search-x' : 'lucide:alert-triangle'} 
				class="text-5xl {page.status === 404 ? 'text-primary-500' : 'text-error'}" 
			/>
		</div>
	</div>

	<!-- Código de Error -->
	<h1 class="text-8xl font-black text-neutral-900 dark:text-neutral-50 mb-2 opacity-10">
		{page.status}
	</h1>

	<!-- Mensaje -->
	<div class="max-w-md">
		<h2 class="text-2xl font-bold mb-3">
			{#if page.status === 404}
				Parece que te has perdido
			{:else}
				Algo no salió como esperábamos
			{/if}
		</h2>
		<p class="text-neutral-500 dark:text-neutral-400 mb-8 leading-relaxed">
			{#if page.error?.message && page.error.message !== 'Not Found'}
				{page.error.message}
			{:else if page.status === 404}
				La página que buscas no existe o ha sido movida a una nueva ubicación.
			{:else}
				Ha ocurrido un error inesperado. Por favor, intenta recargar la página o vuelve más tarde.
			{/if}
		</p>

		<!-- Acciones -->
		<div class="flex flex-col sm:flex-row items-center justify-center gap-4">
			<a href="/app" class="btn btn-lg btn-solid btn-pill w-full sm:w-auto shadow-lg shadow-primary-500/20">
				<Icon icon="lucide:layout-dashboard" />
				Ir al Dashboard
			</a>
			<button 
				onclick={() => history.back()}
				class="btn btn-lg btn-outline btn-pill w-full sm:w-auto"
			>
				<Icon icon="lucide:arrow-left" />
				Regresar
			</button>
		</div>
	</div>

	<!-- Ayuda Adicional -->
	<div class="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-700 w-full max-w-sm">
		<p class="text-xs text-neutral-400 flex items-center justify-center gap-2">
			<Icon icon="lucide:help-circle" class="text-sm" />
			Si crees que esto es un error del sistema, contacta a soporte.
		</p>
	</div>
</div>

<style>
	/* Animación sutil de entrada */
	:global(.layout-content) {
		animation: fade-in 0.5s ease-out;
	}

	@keyframes fade-in {
		from { opacity: 0; transform: translateY(10px); }
		to { opacity: 1; transform: translateY(0); }
	}
</style>