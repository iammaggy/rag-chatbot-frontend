import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/rag-chatbot-frontend/',
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000', // Your FastAPI backend
        changeOrigin: true,
        secure: false,
        // Optional rewrite if your backend expects no /api prefix
        rewrite: (path) => path.replace(/^\/api/, '')
      },
    },
  },
})
