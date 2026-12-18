import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

const dariAkar = path => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  // Halaman HTML ada di src/pages; hasil build tetap dist/index.html dan dist/demo.html.
  root: dariAkar('./src/pages'),
  publicDir: dariAkar('./public'),
  // Path relatif: hasil build bisa ditaruh di akar domain maupun subfolder tanpa konfigurasi tambahan.
  base: './',
  plugins: [vue()],
  // HTML di src/pages memuat skrip lewat /entries/...; alias ini menunjuknya ke src/entries (berlaku di dev dan build).
  resolve: { alias: [{ find: /^\/entries\//, replacement: dariAkar('./src/entries/') }] },
  build: {
    outDir: dariAkar('./dist'),
    emptyOutDir: true,
    rollupOptions: { input: { index: dariAkar('./src/pages/index.html'), demo: dariAkar('./src/pages/demo.html') } }
  },
  test: {
    root: dariAkar('./'),
    include: ['tests/unit/**/*.test.js'],
    environment: 'node',
    pool: 'forks',
    passWithNoTests: true
  }
})
