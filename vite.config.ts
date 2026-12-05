import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/ (decision 0006).
  base: '/harbor-lights-course/',
  plugins: [react()],
})
