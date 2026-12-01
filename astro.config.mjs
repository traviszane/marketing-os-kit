import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://kit.traviszane.com",
  output: "static",
  build: { inlineStylesheets: "auto" },
  vite: { plugins: [tailwindcss()] },
});
