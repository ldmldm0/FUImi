import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base './' ensures assets resolve cleanly on both GitHub Pages subpaths
// and root-domain cPanel public_html deployments without broken image paths.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
