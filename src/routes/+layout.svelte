<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import "@unocss/reset/tailwind.css";
	import "uno.css";
	import "../app.css";
	import { onMount, setContext } from 'svelte';

	let { children } = $props();

	// Estado del tema
	let isDark = $state(false);

	onMount(() => {
		// Detectar tema guardado o preferencia del sistema
		const theme = localStorage.getItem('theme') || 
			(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
		
		isDark = theme === 'dark';
		if (isDark) document.documentElement.classList.add('dark');
	});

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
	}

	// Compartir estado y función para componentes hijos
	setContext('theme', {
		get isDark() { return isDark },
		toggleTheme
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="layout-container min-h-screen font-sans">
	{@render children()}
</div>
