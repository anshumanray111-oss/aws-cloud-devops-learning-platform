import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  // Vite is retained for the legacy React reader, not the static Study Hub.
  build: { rollupOptions: { input: path.resolve(__dirname, "legacy-react.html") } },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
