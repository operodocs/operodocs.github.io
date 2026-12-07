import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Sitio estático: se puede hospedar gratis (GitHub Pages, Cloudflare Pages).
export default defineConfig({
  site: "https://operodocs.github.io", // cambiar si se compra dominio propio
  build: { assets: "assets" }, // GitHub Pages ignora carpetas que empiezan con "_"
  vite: { plugins: [tailwindcss()] },
});
