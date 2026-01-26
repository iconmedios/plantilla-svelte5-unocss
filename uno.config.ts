import {
  defineConfig,
  presetMini,
  presetTypography,
  presetWebFonts,
  transformerDirectives,
} from "unocss";

export default defineConfig({
  presets: [
    presetMini(),
    presetTypography(),
    presetWebFonts({
      provider: "google",
      fonts: {
        sans: "Inter:400,500,600,700,800",
      },
    }),
  ],
   transformers: [
    transformerDirectives({ applyVariable: ["--at-apply", "@apply"] }),
  ],
});
