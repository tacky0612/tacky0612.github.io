/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  // マルチページ構成: トップ（/）とキャリア（/career/）をそれぞれ静的な HTML として出力する
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        career: page('./career/index.html'),
      },
    },
  },
  server: {
    proxy: {
      '/storybook': {
        target: 'http://localhost:6006',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/storybook/, ''),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.stories.tsx', 'src/stories/**', 'src/main.tsx', 'src/career.tsx', 'src/vite-env.d.ts'],
    },
  },
})
