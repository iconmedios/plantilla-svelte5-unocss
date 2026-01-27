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
        sans: "Inter:400,500,600,700,800",
      },
    }),
  ],
  theme: {
    colors: {
      primary: "#FF0000",
    },
  
  },
  shortcuts: [
    {
      "btn": "px-4 py-1 gap-2 ",
      "btn-normal": "px-4 py-1",
      
    },
  ],
   transformers: [
    transformerDirectives({ applyVariable: ["--at-apply", "@apply"] }),
  ],
});
