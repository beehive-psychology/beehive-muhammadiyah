import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

const page = name => fileURLToPath(new URL(`./${name}.html`, import.meta.url))

export default defineConfig({
  // Path relatif: hasil build bisa ditaruh di akar domain maupun subfolder tanpa konfigurasi tambahan.
  base: './',
  plugins: [vue()],
  build: {
    rollupOptions: { input: { index: page('index'), demo: page('demo') } }
  },
  test: {
    include: ['tests/unit/**/*.test.js'],
    environment: 'node',
    pool: 'forks',
    passWithNoTests: true
  }
})
