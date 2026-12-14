import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project sites are served below /<repository>/.
  base: '/TMS-webpage-Khelo-tech/',
  plugins: [react(), tailwindcss()],
  build: { rollupOptions: { input: { index: 'index.source.html' } } },
})
