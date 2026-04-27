import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@components': '/src/components',
      '@utils': '/src/utils',
      '@pages': '/src/pages',
      '@context': '/src/context',
      '@appTypes': '/src/types',
      '@routes': '/src/routes',
      '@assets': '/src/assets',
    }
  }
})
