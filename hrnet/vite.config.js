import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Sépare les grosses librairies
          vendor: ['react', 'react-dom', 'react-router-dom'],
          datepicker: ['react-datepicker'],
          datatable: ['react-data-table-component']
        }
      }
    },
    // Minification optimale
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Retire les console.log en production
      }
    }
  }
})