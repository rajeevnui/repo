
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js'
  },
  build: {
    sourcemap: false, // minification by default (esbuild/terser) through Vite
    target: 'es2018'
  }
})
