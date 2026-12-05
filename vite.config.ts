import react from '@vitejs/plugin-react'
import { configDefaults, defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/ (decision 0006).
  base: '/harbor-lights-course/',
  plugins: [react()],
  // ae201/ holds separate practice projects with their own tests.
  test: { exclude: [...configDefaults.exclude, 'ae201/**'] },
})
