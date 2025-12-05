import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Split node_modules into separate chunks
          if (id.includes('node_modules')) {
            if (id.includes('react-dom')) {
              return 'react-dom';
            }
            if (id.includes('react-router-dom')) {
              return 'react-router';
            }
            if (id.includes('react')) {
              return 'react';
            }
            if (id.includes('axios')) {
              return 'axios';
            }
            // Other vendor libraries
            return 'vendor';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    minify: 'esbuild',
    target: 'es2015',
    cssCodeSplit: true,
    sourcemap: false, // Disable sourcemaps in production for smaller bundles
    // Enable compression and optimization
    reportCompressedSize: true,
    // Optimize chunk loading
    assetsInlineLimit: 4096, // Inline small assets (< 4kb) as base64
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug']
      }
    }
  },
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
