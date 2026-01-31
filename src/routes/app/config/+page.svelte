<script lang="ts">
	import Icon from '@iconify/svelte';
	import ContentPage from '$lib/components/layout/ContentPage.svelte';

	// Definimos los slots del layout masonry (spans y posiciones)
	const layoutSlots = [
		"col-span-2 row-span-3",                         // Slot 1
		"row-span-4 col-start-1 row-start-4",            // Slot 2
		"col-span-2 row-span-2 col-start-3 row-start-1", // Slot 3
		"row-span-2 col-start-2 row-start-4",            // Slot 4
		"row-span-2 col-start-2 row-start-6",            // Slot 5
		"col-start-4 row-start-3",                       // Slot 6
		"col-start-4 row-start-4",                       // Slot 7
		"row-span-5 col-start-3 row-start-3",            // Slot 8
		"col-start-4 row-start-5",                       // Slot 10
		"row-span-2 col-start-4 row-start-6",            // Slot 11
	];

	// Estados reactivos para las gamas
	let primary = $state([
		{ name: '50', value: 'bg-primary-50' },
		{ name: '100', value: 'bg-primary-100' },
		{ name: '200', value: 'bg-primary-200' },
		{ name: '300', value: 'bg-primary-300' },
		{ name: '400', value: 'bg-primary-400' },
		{ name: '500', value: 'bg-primary-500' },
		{ name: '600', value: 'bg-primary-600' },
		{ name: '700', value: 'bg-primary-700' },
		{ name: '800', value: 'bg-primary-800' },
		{ name: '900', value: 'bg-primary-900' }
	]);

	let accent = $state([
		{ name: '50', value: 'bg-accent-50' },
		{ name: '100', value: 'bg-accent-100' },
		{ name: '200', value: 'bg-accent-200' },
		{ name: '300', value: 'bg-accent-300' },
		{ name: '400', value: 'bg-accent-400' },
		{ name: '500', value: 'bg-accent-500' },
		{ name: '600', value: 'bg-accent-600' },
		{ name: '700', value: 'bg-accent-700' },
		{ name: '800', value: 'bg-accent-800' },
		{ name: '900', value: 'bg-accent-900' }
	]);

	let neutral = $state([
		{ name: '50', value: 'bg-neutral-50' },
		{ name: '100', value: 'bg-neutral-100' },
		{ name: '200', value: 'bg-neutral-200' },
		{ name: '300', value: 'bg-neutral-300' },
		{ name: '400', value: 'bg-neutral-400' },
		{ name: '500', value: 'bg-neutral-500' },
		{ name: '600', value: 'bg-neutral-600' },
		{ name: '700', value: 'bg-neutral-700' },
		{ name: '800', value: 'bg-neutral-800' },
		{ name: '900', value: 'bg-neutral-900' }
	]);

	// Función para reordenar aleatoriamente
	function reorder(type: 'primary' | 'accent' | 'neutral') {
		const shuffle = (arr: any[]) => [...arr].sort(() => Math.random() - 0.5);
		
		if (type === 'primary') primary = shuffle(primary);
		if (type === 'accent') accent = shuffle(accent);
		if (type === 'neutral') neutral = shuffle(neutral);
	}

	import { uiConfig, type SidebarTheme } from '$lib/config/ui.svelte';

	const themes: { id: SidebarTheme; label: string; class: string }[] = [
		{ id: 'default', label: 'Claro', class: 'bg-white border border-neutral-200 text-neutral-800' },
		{ id: 'neutral-800', label: 'Dark', class: 'bg-neutral-800 text-white' },
		{ id: 'primary', label: 'Primary', class: 'bg-primary-600 text-white' },
		{ id: 'accent-600', label: 'Accent', class: 'bg-accent-600 text-white' }
	];

	function setTheme(theme: SidebarTheme) {
		uiConfig.setSidebarTheme(theme);
	}
</script>

<!-- Snippet para generar el grid masonry -->
{#snippet MasonryGrid(shades: any[], onReorder: () => void)}
	<div class="group w-full">
		<div class="flex items-center justify-between mb-4">
			<h3 class="text-xl font-bold capitalize text-neutral-800 dark:text-neutral-200 px-2">
				Gama {shades[0].value.split('-')[1]}
			</h3>
			<button 
				onclick={onReorder}
				class="btn btn-circle"
				title="Reordenar colores"
			>
				<Icon icon="carbon:audio-console" class="text-xl" />
			</button>
		</div>

		<div class="grid grid-cols-4 grid-rows-7 min-h-80 gap-2 overflow-hidden">
			{#each layoutSlots as slot, i}
				<div class="{slot} {shades[i].value} flex flex-col items-center justify-center p-4 transition-all duration-500 ease-in-out hover:z-10 hover:scale-[1.02]">
					<div class="bg-black/10 dark:bg-white/5 px-3 py-1.5  flex flex-col items-center border-white/10 dark:border-black/10">
						<span class="text-xs font-black text-white dark:text-white">
							{shades[i].value.split('-').pop()}
						</span>
					</div>
				</div>
			{/each}
		</div>
	</div>
{/snippet}

<ContentPage 
	title="Configuración de Sistema" 
	subtitle="Personaliza la visualización y componentes base de la plataforma."
>
	<div class="space-y-8">
		<!-- Selección de Tema Sidebar -->
		<div class="panel">
			<div class="section-header mb-6">
				<p class="fs-section text-lg">Tema de la Barra Lateral</p>
				<p class="fs-label">Selecciona el ambiente de color para la navegación principal.</p>
			</div>
			
			<div class="flex flex-wrap gap-6 items-center">
				{#each themes as theme}
					<div class="flex flex-col items-center gap-2">
						<button 
							onclick={() => setTheme(theme.id)}
							class="btn btn-circle w-14 h-14 {theme.class} shadow-lg transition-all hover:scale-110 active:scale-95"
							class:ring-4={uiConfig.sidebarTheme === theme.id}
							class:ring-primary-500={uiConfig.sidebarTheme === theme.id}
							title={theme.label}
						>
							{#if uiConfig.sidebarTheme === theme.id}
								<Icon icon="lucide:check" class="text-xl" />
							{/if}
						</button>
						<span class="fs-label font-bold uppercase text-[10px]">{theme.label}</span>
					</div>
				{/each}
			</div>
		</div>

		<!-- Colores -->
		<div class="panel space-y-12">
			<div class="section-header">
				<p class="fs-section">Diseño: Paletas de Colores</p>
				<p class="fs-label">Visualización dinámica de las gamas cromáticas del sistema.</p>
			</div>
			
			<div class="flex flex-col gap-12">
				{@render MasonryGrid(primary, () => reorder('primary'))}
				{@render MasonryGrid(accent, () => reorder('accent'))}
				{@render MasonryGrid(neutral, () => reorder('neutral'))}
			</div>
		</div>

		<!-- Botones -->
		<div class="panel space-y-12 ">
			<div class="section-header">
				<p class="fs-section">Componentes: Acciones (Botones)</p>
				<p class="fs-label">Guía de estilos para botones, tamaños y variantes de estado.</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 gap-12 ">
				<!-- Columna 1: Tamaños y Formas -->
				<div class="space-y-10">
					<div>
						<p class="fs-label mb-4">Tamaños (btn-xs a btn-lg)</p>
						<div class="flex flex-wrap items-end gap-4">
							<button class="btn btn-xs btn-solid btn-pill">Botón XS</button>
							<button class="btn btn-sm btn-solid btn-pill">Botón SM</button>
							<button class="btn btn-md btn-solid btn-pill">Botón MD</button>
							<button class="btn btn-lg btn-solid btn-pill">Botón LG</button>
						</div>
					</div>

					<div>
						<p class="fs-label mb-4">Formas Especiales</p>
						<div class="flex flex-wrap items-center gap-6">
							<div class="flex flex-col items-center gap-2">
								<button class="btn btn-md btn-solid btn-rounded">Rounded</button>
								<span class="text-[9px] text-neutral-400 font-bold uppercase">btn-rounded</span>
							</div>
							<div class="flex flex-col items-center gap-2">
								<button class="btn btn-circle btn-solid">
									<Icon icon="lucide:plus" class="text-xl" />
								</button>
								<span class="text-[9px] text-neutral-400 font-bold uppercase">btn-circle</span>
							</div>
							<div class="flex flex-col items-center gap-2">
								<button class="btn btn-circle btn-outline">
									<Icon icon="lucide:heart" class="text-xl" />
								</button>
								<span class="text-[9px] text-neutral-400 font-bold uppercase">Outline Circle</span>
							</div>
						</div>
					</div>

					<div>
						<p class="fs-label mb-4">Con Iconos</p>
						<div class="flex flex-wrap gap-4">
							<button class="btn btn-md btn-solid btn-pill">
								<Icon icon="lucide:send" />
								Enviar Mensaje
							</button>
							<button class="btn btn-md btn-outline btn-pill">
								Descargar
								<Icon icon="lucide:download" />
							</button>
							<button class="btn btn-sm btn-soft-primary btn-pill">
								<Icon icon="lucide:settings" />
								Ajustes
							</button>
						</div>
					</div>
				</div>

				<!-- Columna 2: Tipos y Colores -->
				<div class="space-y-10">
					<div>
						<p class="fs-label mb-4">Tipos (Solid, Outline, Soft)</p>
						<div class="flex flex-wrap gap-4">
							<button class="btn btn-md btn-solid btn-pill">Sólido</button>
							<button class="btn btn-md btn-outline btn-pill">Contorno</button>
							<button class="btn btn-md btn-soft-primary btn-pill">Soft Blur</button>
						</div>
					</div>

					<div>
						<p class="fs-label mb-6">Paleta de Estados (Solid & Soft)</p>
						
						<div class="space-y-6">
							{#each [
								{ id: 'accent', class: 'btn-solid-accent', soft: 'btn-soft-accent', outline: 'btn-outline-accent' },
								{ id: 'success', class: 'btn-solid-success', soft: 'btn-soft-success', outline: 'btn-outline-success' },
								{ id: 'error', class: 'btn-solid-error', soft: 'btn-soft-error', outline: 'btn-outline-error' },
								{ id: 'warning', class: 'btn-solid-warning', soft: 'btn-soft-warning', outline: 'btn-outline-warning' },
								{ id: 'info', class: 'btn-solid-info', soft: 'btn-soft-info', outline: 'btn-outline-info' }
							] as color}
								<div class="flex flex-wrap gap-4 items-center">
									<span class="w-16 fs-label font-bold text-neutral-400 uppercase">{color.id}</span>
									<button class="btn btn-sm {color.class} btn-pill">Solid</button>
									<button class="btn btn-sm {color.soft} btn-pill">Soft</button>
									<button class="btn btn-sm {color.outline} btn-pill">Outline</button>
								</div>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Tipografía y Separadores -->
		<div class="space-y-8">
			<div class="section-header panel">
				<p class="fs-section">Sistema: Tipografía y Estructura</p>
				<p class="fs-label">Definición de jerarquías visuales y elementos de separación.</p>
			</div>

			<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
				<!-- Columna 1: Títulos -->
				<div class="panel space-y-12">
					<div>
						<p class="fs-label mb-4 px-1">Jerarquía de Títulos (fs-h1 a fs-h5)</p>
						<div class="space-y-4">
							<h1 class="fs-h1">Título Principal H1</h1>
							<div class="divider"></div>
							<h2 class="fs-h2">Título de Sección H2</h2>
							<div class="divider"></div>
							<h3 class="fs-h3">Subtítulo Destacado H3</h3>
							<div class="divider"></div>
							<h4 class="fs-h4">Encabezado de Bloque H4</h4>
							<div class="divider"></div>
							<h5 class="fs-h5">Etiqueta de Componente H5</h5>
						</div>
					</div>

					<div class="panel">
						<p class="fs-label mb-4 px-1">Estructura de Secciones (section-header)</p>
						<div class="space-y-8">
							<div class="section-header">
								<p class="fs-section">Principal</p>
								<div class="h-1 bg-primary-500/20 w-8 rounded-full"></div>
							</div>

							<div class="section-header">
								<p class="fs-section">Configuración</p>
								<p class="fs-label">Subtexto descriptivo para la sección.</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Columna 2: Separadores -->
				<div class="space-y-2 panel">
					<div>
						<p class="fs-label mb-4 px-1">Líneas Divisorias (divider)</p>
						<div class="space-y-6">
							<div>
								<span class="fs-label font-bold text-neutral-400">Divider Simple</span>
								<div class="hr-divider"></div>
							</div>
							
							<div>
								<span class="fs-label font-bold text-neutral-400">Divider con Texto</span>
								<div class="flex items-center gap-4 my-4">
									<div class="hr-divider my-0"></div>
									<span class="fs-label font-black uppercase tracking-widest text-neutral-300 shrink-0">O continuar con</span>
									<div class="hr-divider my-0"></div>
								</div>
							</div>

							<div>
								<span class="fs-label font-bold text-neutral-400">Divider Glass (Erpro 8)</span>
								<div class="h-px w-full bg-neutral-200 dark:bg-white/5 border-b border-white/5 dark:border-black/5 my-4"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<!-- Formularios e Inputs -->
		<div class="panel space-y-12">
			<div class="section-header">
				<p class="fs-section">Sistema: Formularios e Inputs</p>
				<p class="fs-label">Estilos base para campos de entrada de datos y áreas de texto.</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				<div class="space-y-4">
					<p class="fs-label font-bold text-neutral-400">Campos de Texto</p>
					<div class="space-y-1">
						<label class="f-label">
							Texto
							<input type="text" placeholder="Escribe algo aquí..." class="mt-1" />
						</label>
					</div>
					<div class="space-y-1">
						<label class="f-label">
							Email
							<input type="email" placeholder="correo@ejemplo.com" class="mt-1" />
						</label>
					</div>
					<div class="space-y-1">
						<label class="f-label">
							Password
							<input type="password" value="password123" class="mt-1" />
						</label>
					</div>
				</div>

				<div class="space-y-4">
					<p class="fs-label font-bold text-neutral-400">Especializados</p>
					<div class="space-y-1">
						<label class="f-label">
							Número
							<input type="number" placeholder="123456" class="mt-1" />
						</label>
					</div>
					<div class="space-y-1">
						<label class="f-label">
							Teléfono
							<input type="tel" placeholder="+52 123 456 7890" class="mt-1" />
						</label>
					</div>
					<div class="space-y-1">
						<label class="f-label">
							Select
							<select class="mt-1">
								<option value="">Selecciona una opción</option>
								<option value="1">Opción 1</option>
								<option value="2">Opción 2</option>
								<option value="3">Opción 3</option>
							</select>
						</label>
					</div>
				</div>

				<div class="space-y-4">
					<p class="fs-label font-bold text-neutral-400">Otros y Controles Avanzados</p>
					<div class="space-y-2">
						<label class="f-label">
							Slider (Range)
							<div class="px-1 mt-1">
								<input type="range" min="0" max="100" value="75" />
								<div class="flex justify-between text-[10px] font-bold text-neutral-400 uppercase">
									<span>Volumen</span>
									<span>75%</span>
								</div>
							</div>
						</label>
					</div>
					<div class="space-y-1">
						<label class="f-label">
							Deshabilitado
							<input type="text" placeholder="No puedes escribir aquí" disabled class="mt-1" />
						</label>
					</div>
					<div class="space-y-1">
						<label class="f-label">
							Textarea
							<textarea placeholder="Mensaje largo o comentarios..." rows="4" class="mt-1"></textarea>
						</label>
					</div>
				</div>
			</div>
		</div>

		<!-- Tablas y Datos -->
		<div class="panel space-y-8">
			<div class="section-header">
				<p class="fs-section">Sistema: Tablas y Datos</p>
				<p class="fs-label">Estilos base para visualización de información estructurada.</p>
			</div>
			
			<div class="overflow-x-auto">
				<table class="w-full">
					<thead>
						<tr>
							<th class="text-left">Usuario</th>
							<th class="text-left">Correo Electrónico</th>
							<th class="text-center">Rol</th>
							<th class="text-center">Estado</th>
							<th class="text-right">Acciones</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td class="font-medium text-text">Jean Reynoso</td>
							<td class="text-text-subtle">jean@cactus.com</td>
							<td class="text-center"><span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Administrador</span></td>
							<td class="text-center">
								<span class="btn btn-xs btn-soft-success btn-pill">Activo</span>
							</td>
							<td class="text-right flex">
								<button class="btn btn-xs btn-ghost btn-circle" title="Editar">
									<Icon icon="lucide:edit-2" class="text-sm" />
								</button>
								<button class="btn btn-xs btn-ghost btn-circle text-error-500" title="Eliminar">
									<Icon icon="lucide:trash-2" class="text-sm" />
								</button>
							</td>
						</tr>
						<tr>
							<td class="font-medium">Ana García</td>
							<td class="text-text-subtle">ana.g@cactus.com</td>
							<td class="text-center"><span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Editor</span></td>
							<td class="text-center">
								<span class="btn btn-xs btn-soft-warning btn-pill">Revisión</span>
							</td>
							<td class="text-right flex">
								<button class="btn btn-xs btn-ghost btn-circle" title="Editar">
									<Icon icon="lucide:edit-2" class="text-sm" />
								</button>
								<button class="btn btn-xs btn-ghost btn-circle text-error-500" title="Eliminar">
									<Icon icon="lucide:trash-2" class="text-sm" />
								</button>
							</td>
						</tr>
						<tr>
							<td class="font-medium text-text">Carlos Pérez</td>
							<td class="text-text-subtle">c.perez@cactus.com</td>
							<td class="text-center"><span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Visor</span></td>
							<td class="text-center">
								<span class="btn btn-xs btn-soft-error btn-pill">Inactivo</span>
							</td>
							<td class="text-right flex">
								<button class="btn btn-xs btn-ghost btn-circle" title="Editar">
									<Icon icon="lucide:edit-2" class="text-sm" />
								</button>
								<button class="btn btn-xs btn-ghost btn-circle text-error-500" title="Eliminar">
									<Icon icon="lucide:trash-2" class="text-sm" />
								</button>
							</td>
						</tr>
						<tr>
							<td class="font-medium text-text">Lucía Torres</td>
							<td class="text-text-subtle">l.torres@cactus.com</td>
							<td class="text-center"><span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Editor</span></td>
							<td class="text-center">
								<span class="btn btn-xs btn-soft-success btn-pill">Activo</span>
							</td>
							<td class="text-right flex ">
								<button class="btn btn-xs btn-ghost btn-circle" title="Editar">
									<Icon icon="lucide:edit-2" class="text-sm" />
								</button>
								<button class="btn btn-xs btn-ghost btn-circle text-error-500" title="Eliminar">
									<Icon icon="lucide:trash-2" class="text-sm" />
								</button>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
	</div>
</ContentPage>

<style>
	:global(.grid > div) {
		cursor: crosshair;
	}
</style>