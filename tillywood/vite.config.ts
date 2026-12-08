import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Standalone (Cloudflare): base "/". Op de site: VITE_BASE_PATH=/tillywood/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
})