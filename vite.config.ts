import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Frontend dev server, proxying /api to the Express backend.
export default defineConfig({
  root: "src/frontend",
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Trailing slash + regex avoids also matching the frontend's own /api.ts module.
      "^/api/": "http://localhost:3001",
    },
  },
  build: {
    outDir: "../../dist/frontend",
    emptyOutDir: true,
  },
});
