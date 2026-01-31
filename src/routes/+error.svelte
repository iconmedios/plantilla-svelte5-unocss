<script lang="ts">
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';
</script>

<div class="layout-container min-h-screen w-full flex flex-col items-center justify-center p-4">
	<div class="max-w-xl w-full flex flex-col items-center text-center">
		<!-- Icono / Logo -->
		<div class="mb-12 flex items-center gap-3">
			
			<span class="text-6xl font-bold tracking-tight">Erpro 8</span>
		</div>

		<!-- Ilustración / Icono de Error -->
		<div class="relative mb-10">
			<div class="absolute inset-0 bg-primary-200 dark:bg-primary-900/40 blur-3xl rounded-full scale-150 opacity-30"></div>
			<Icon 
				icon={page.status === 404 ? 'lucide:file-question' : 'lucide:shield-alert'} 
				class="relative text-9xl text-neutral-200 dark:text-neutral-800" 
			/>
			<div class="absolute bottom-0 right-0 translate-y-1/4 translate-x-1/4 bg-white dark:bg-neutral-900 p-4 rounded-2xl shadow-2xl border border-neutral-100 dark:border-neutral-800">
				<span class="text-4xl font-black text-primary-500">{page.status}</span>
			</div>
		</div>

		<!-- Mensajes -->
		<h1 class="text-3xl font-bold mb-4 tracking-tight">
			{#if page.status === 404}
				Página no encontrada
			{:else}
				Error del sistema
			{/if}
		</h1>
		<p class="text-lg text-neutral-500 dark:text-neutral-400 mb-10 max-w-sm">
			{#if page.status === 404}
				Lo sentimos, la página que estás buscando no existe en nuestro sistema.
			{:else}
				Ha ocurrido un problema técnico. Nuestro equipo ha sido notificado.
			{/if}
		</p>

		<!-- Botones -->
		<div class="flex flex-col sm:flex-row gap-4 w-full justify-center">
			<a href="/" class="btn btn-lg btn-solid btn-pill shadow-xl shadow-primary-500/20 px-12">
				<Icon icon="lucide:home" />
				Inicio
			</a>
			<a href="/app" class="btn btn-lg btn-outline btn-pill px-12">
				<Icon icon="lucide:layout-dashboard" />
				Ir a la App
			</a>
		</div>

		<!-- Footer Meta -->
		<footer class="mt-20 opacity-40 text-xs font-medium uppercase tracking-widest leading-loose">
			Error ID: {Math.random().toString(36).substring(7).toUpperCase()} • Cactus System Framework
		</footer>
	</div>
</div>

<style>
	:global(body) {
		background-color: var(--layout-bg);
		color: var(--layout-text);
	}
</style>