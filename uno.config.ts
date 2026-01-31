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
      // Mapping semantic colors to UnoCSS
      bg: {
        base: 'var(--color-bg-base)',
        surface: 'var(--color-bg-surface)',
        hover: 'var(--color-bg-hover)',
        active: 'var(--color-bg-active)',
      },
      text: {
        DEFAULT: 'var(--color-text)',
        subtle: 'var(--color-text-subtle)',
        muted: 'var(--color-text-muted)',
        contrast: 'var(--color-text-contrast)',
      },
      border: {
        DEFAULT: 'var(--color-border)',
        subtle: 'var(--color-border-subtle)',
      },
      // Raw Palettes
      primary: {
        50: 'var(--color-primary-50)',
        100: 'var(--color-primary-100)',
        200: 'var(--color-primary-200)',
        300: 'var(--color-primary-300)',
        400: 'var(--color-primary-400)',
        500: 'var(--color-primary-500)',
        DEFAULT: 'var(--color-primary-500)',
        600: 'var(--color-primary-600)',
        700: 'var(--color-primary-700)',
        800: 'var(--color-primary-800)',
        900: 'var(--color-primary-900)'
      },
      accent: {
        50: 'var(--color-accent-50)',
        100: 'var(--color-accent-100)',
        200: 'var(--color-accent-200)',
        300: 'var(--color-accent-300)',
        400: 'var(--color-accent-400)',
        500: 'var(--color-accent-500)',
        DEFAULT: 'var(--color-accent-500)',
        600: 'var(--color-accent-600)',
        700: 'var(--color-accent-700)',
        800: 'var(--color-accent-800)',
        900: 'var(--color-accent-900)'
      },
      neutral: {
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
      success: { 50: 'var(--color-success-50)', DEFAULT: 'var(--color-success-500)', 600: 'var(--color-success-600)' },
      error: { 50: 'var(--color-error-50)', DEFAULT: 'var(--color-error-500)', 600: 'var(--color-error-600)' },
      warning: { 50: 'var(--color-warning-50)', DEFAULT: 'var(--color-warning-500)', 600: 'var(--color-warning-600)' },
      info: { 50: 'var(--color-info-50)', DEFAULT: 'var(--color-info-500)', 600: 'var(--color-info-600)' },
    },
  },
  shortcuts: [
    {
      // Layouts
      "container": "w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10",
      "panel": "bg-bg-surface border border-border p-6 rounded-2xl",
      "flex-ic": "flex items-center",
      "flex-icc": "flex items-center justify-center",
      "flex-icb": "flex items-center justify-between",

      // Buttons
      "btn": "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
      "btn-solid": "bg-primary text-white hover:bg-primary-600",
      "btn-outline": "bg-transparent border border-primary text-primary hover:bg-primary/5",
      "btn-ghost": "bg-transparent hover:bg-primary/5 text-primary",

      // Shapes
      "btn-pill": "rounded-xl",
      "btn-rounded": "rounded-full",
      "btn-circle": "w-10 h-10 rounded-full p-0 flex items-center justify-center shrink-0",
      "btn-square": "rounded-none",

      // Sizes
      "btn-xs": "px-2 py-1 text-xs",
      "btn-sm": "px-3 py-1.5 text-sm",
      "btn-lg": "px-8 py-3.5 text-lg",

      // Form Elements
      "f-input": "w-full px-4 py-2.5 bg-bg-surface border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-text-muted disabled:bg-bg-base",
      "f-label": "text-xs font-bold uppercase tracking-wider text-text-subtle mb-1.5 block px-1",

      // Typography
      "fs-h1": "text-4xl lg:text-5xl font-500 tracking-tight",
      "fs-h2": "text-3xl lg:text-4xl font-500 tracking-tight",
      "fs-h3": "text-2xl lg:text-3xl font-500 tracking-tight",
      "fs-h4": "text-xl  lg:text-2xl font-600 tracking-tight",
      "fs-h5": "text-lg  lg:text-xl  font-600 tracking-tight",
      "fs-h6": "text-base lg:text-lg font-600 tracking-tight",
      "fs-section": "text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted",
      "hr-divider": "h-px w-full bg-border my-6",
    },
    // Dynamic Button Variants
    [/^btn-solid-(.*)$/, ([, c]) => `bg-${c}-500 text-white hover:bg-${c}-600`],
    [/^btn-soft-(.*)$/, ([, c]) => `bg-${c}-500/10 text-${c}-600 hover:bg-${c}-500/20 px-4`],
    [/^btn-outline-(.*)$/, ([, c]) => `bg-transparent border border-${c}-500 text-${c}-500 hover:bg-${c}-500/5`],
  ],
  transformers: [
    transformerDirectives({ applyVariable: ["--at-apply", "@apply"] }),
  ],
  safelist: [
    ...['accent', 'success', 'error', 'warning', 'info', 'primary'].flatMap(c => [
      `btn-solid-${c}`, `btn-soft-${c}`, `btn-outline-${c}`,
      `bg-${c}-500`, `text-${c}-500`, `border-${c}-500`
    ])
  ]
});
