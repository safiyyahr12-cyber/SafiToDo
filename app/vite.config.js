import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // On GitHub Pages the site lives at /REPO-NAME/ (set by the deploy workflow).
  base: process.env.BASE_PATH || '/',
  server: { host: true, port: 5173, allowedHosts: true },
})
