import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative paths: the built site works from any folder or sub-path (GitHub Pages, a Claude link, a USB stick).
  base: './',
  build: {
    // Most of the bundle is bilingual text (story, library, God section,
    // challenges): ~810 kB raw, ~270 kB gzipped. The challenge flow and the
    // reasoning lessons are separate chunks, loaded when first opened.
    chunkSizeWarningLimit: 900,
  },
})
