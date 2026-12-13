import { cloudflare } from "@cloudflare/vite-plugin";
import { fresh } from "@fresh/plugin-vite";
import autoprefixer from "autoprefixer";
import tailwindcss from "tailwindcss";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  plugins: [
    fresh(),
    ...(mode === "fresh"
      ? []
      : [cloudflare({ viteEnvironment: { name: "ssr" } })]),
  ],
  build: { manifest: true },
  css: {
    postcss: {
      plugins: [tailwindcss("./tailwind.config.ts"), autoprefixer()],
    },
  },
}));
