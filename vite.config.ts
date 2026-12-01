import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Netlify serves the site from its domain root. The old /Title/ base was
  // only suitable for GitHub Pages and made production asset URLs invalid.
  base: '/',
  server: {
    port: 3000,
    open: true
  }
})
