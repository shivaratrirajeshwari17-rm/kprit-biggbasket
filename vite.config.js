import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Enable Vite's React transform and development support.
  plugins: [react()],
})
