import { defineConfig } from "vite"
import react from "@vitejs/plugin-react-swc"
import path from "path"
import { componentTagger } from "lovable-tagger"

export default defineConfig(({ mode }) => ({
  // ✅ Fix: Use './' base path for Vercel to avoid 404 on JS/CSS
  base: "./",

  server: {
    host: "0.0.0.0",
    port: 8081,
    strictPort: true,
  },

  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    outDir: "dist",
    sourcemap: mode === "production",
    emptyOutDir: true,
  },
}))
