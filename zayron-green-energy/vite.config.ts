import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath } from "node:url";
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { port: 8080, proxy: { "/api": "http://127.0.0.1:4179" } },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
