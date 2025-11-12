import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    port: process.env.PORT || 5173,
    host: true,
    allowedHosts: [
      'retail-store-frontend-production.up.railway.app',
      '.railway.app',
      '.up.railway.app',
      'irvaretail.it.com',      
      'www.irvaretail.it.com'
    ]
  },
  server: {
    port: 5173,
    host: true
  }
})
