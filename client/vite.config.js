import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), '@apollo/client()'],
  optimizeDeps: {
    include: ['@apollo/client/core', '@apollo/client/react'],
  },
})