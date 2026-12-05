import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the site works both at
  // bladecake.github.io/ChaplinTutoring/ and on a custom domain.
  base: './',
})
