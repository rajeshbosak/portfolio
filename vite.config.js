import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import process from "node:process"
import path from "path"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves the site from /portfolio/. Vercel serves it from the
  // root, so vercel.json sets BASE_PATH=/ for its build.
  base: process.env.BASE_PATH || '/portfolio/',
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    // Bundle packages into the prerender build. Node cannot import some of the
    // CommonJS ones (react-tsparticles) the way the browser build does.
    noExternal: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  }
})
