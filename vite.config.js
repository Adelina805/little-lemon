import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Custom domain (loudlime.adelinam.com) and local dev both serve from root.
// GitHub Pages redirects the project URL once the custom domain is configured.
export default defineConfig({
  plugins: [react()],
  base: '/',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/tests/setup.js',
    css: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/tests/**', 'src/assets/**'],
    },
  },
})
