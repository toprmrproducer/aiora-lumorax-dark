import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "/aiora-lumorax-dark/" : "/",
  plugins: [react()],
  build: {
    outDir: "dist.nosync",
    sourcemap: false,
  },
}));
