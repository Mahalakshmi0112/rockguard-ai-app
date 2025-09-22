import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // The explicit css config is now gone.
  // Vite will automatically find your postcss.config.cjs file.
})