import {
  defineConfig,
  presetTypography,
  presetWebFonts,
  transformerDirectives,
  presetWind4,
} from "unocss";

export default defineConfig({
  presets: [
    presetWind4(),
    presetTypography(),
    presetWebFonts({
      provider: "google",
      fonts: {
        sans: "Montserrat:300,400,500,600,700,800,900",
        inter: "Inter:400,500,600,700,800",
      },
    }),
  ],
  theme: {


    colors: {
      primary: {
				DEFAULT: 'var(--color-primary)',
				50: 'var(--color-primary-50)',
				100: 'var(--color-primary-100)',
				200: 'var(--color-primary-200)',
				300: 'var(--color-primary-300)',
				400: 'var(--color-primary-400)',
				500: 'var(--color-primary-500)',
				600: 'var(--color-primary-600)',
				700: 'var(--color-primary-700)',
				800: 'var(--color-primary-800)',
				900: 'var(--color-primary-900)'
			},
			accent: {
				DEFAULT: 'var(--color-accent)',
				50: 'var(--color-accent-50)',
				100: 'var(--color-accent-100)',
				200: 'var(--color-accent-200)',
				300: 'var(--color-accent-300)',
				400: 'var(--color-accent-400)',
				500: 'var(--color-accent-500)',
				600: 'var(--color-accent-600)',
				700: 'var(--color-accent-700)',
				800: 'var(--color-accent-800)',
				900: 'var(--color-accent-900)'
			},
			neutral: {
				DEFAULT: 'var(--color-neutral)',
				50: 'var(--color-neutral-50)',
				100: 'var(--color-neutral-100)',
				200: 'var(--color-neutral-200)',
				300: 'var(--color-neutral-300)',
				400: 'var(--color-neutral-400)',
				500: 'var(--color-neutral-500)',
				600: 'var(--color-neutral-600)',
				700: 'var(--color-neutral-700)',
				800: 'var(--color-neutral-800)',
				900: 'var(--color-neutral-900)'
			},

			success: {
				DEFAULT: 'var(--color-success)',
				50: 'var(--color-success-50)',
				500: 'var(--color-success-500)',
				600: 'var(--color-success-600)'
			},
			error: {
				DEFAULT: 'var(--color-error)',
				50: 'var(--color-error-50)',
				500: 'var(--color-error-500)',
				600: 'var(--color-error-600)'
			},
			warning: {
				DEFAULT: 'var(--color-warning)',
				50: 'var(--color-warning-50)',
				500: 'var(--color-warning-500)',
				600: 'var(--color-warning-600)'
			},
			info: {
				DEFAULT: 'var(--color-info)',
				50: 'var(--color-info-50)',
				500: 'var(--color-info-500)',
				600: 'var(--color-info-600)'
			},
    },
  
  },
  shortcuts: [
    {
      // Layout & Containers
      "container": "p-xl lg:w-92% mx-auto ",
      "panel": "bg-white/80 p-8 dark:bg-neutral-900 dark:border-neutral-800",
      "primary": "bg-primary text-primary-50",
      "ic": "items-center",
      "icc": "items-center justify-center",
      "icb": "items-center justify-between",

      // Base Button
      "btn": "inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-medium",
      
      // Tamaños
      "btn-xs": "px-2 py-1 text-xs",
      "btn-sm": "px-3 py-1.5 text-sm",
      "btn-md": "px-5 py-2.5 text-base",
      "btn-lg": "px-8 py-3.5 text-lg",
      
      // Estilos (Por defecto Primary)
      "btn-solid": "bg-primary-500 text-white hover:bg-primary-600 border border-transparent",
      "btn-outline": "bg-transparent border border-primary-500 text-primary-500 hover:bg-primary-50",
      
      // Formas
      "btn-rounded": "rounded-full",
      "btn-square": "rounded-none",
      "btn-pill": "rounded-xl",
      "btn-circle": "w-10 h-10 rounded-full p-0 flex items-center justify-center",

      // Tipografía
      "fs-h1": "text-3xl   lg:text-4xl font-600 tracking-tighter",
      "fs-h2": "text-2xl   lg:text-3xl font-500 tracking-tight",
      "fs-h3": "text-xl    lg:text-2xl font-500 tracking-tight",
      "fs-h4": "text-lg    lg:text-xl  font-500",
      "fs-h5": "text-base  lg:text-lg  font-500",
      "fs-section": "text-12px font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 leading-none",
      "fs-label": "text-xs font-medium text-neutral-500 dark:text-neutral-400",
      
      // Bloques y Separadores
      "divider": "h-px w-full bg-neutral-200 dark:bg-neutral-800 my-6",
      "section-header": "flex flex-col gap-1 mb-6",
    },
    // Dinámicos para otros colores (Ej: btn-solid-accent, btn-solid-error)
    [/^btn-solid-(.*)$/, ([, c]) => `bg-${c}-500 text-white hover:bg-${c}-600 border border-transparent`],
    [/^btn-outline-(.*)$/, ([, c]) => `bg-transparent border border-${c}-500 text-${c}-500 hover:bg-${c}-50`],
    [/^btn-soft-(.*)$/, ([, c]) => `bg-${c}-500/10 text-${c}-600 hover:bg-${c}-500/20 border border-transparent`],
  ],
   transformers: [
    transformerDirectives({ applyVariable: ["--at-apply", "@apply"] }),
  ],
});
