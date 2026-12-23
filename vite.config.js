import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `outDir: "build"` keeps the Vercel project working whether it is still on the
// old "Create React App" preset (which serves /build) or auto-detects Vite.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "build", chunkSizeWarningLimit: 1200 },
  server: { port: 5173 },
});
