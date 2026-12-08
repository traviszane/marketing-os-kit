import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://kit.traviszane.com",
  output: "static",
  build: { inlineStylesheets: "auto" },
  // assetsInlineLimit: 0 keeps every font a real file, so the strict CSP (font-src 'self') never blocks a data: URI.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
