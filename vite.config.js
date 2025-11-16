import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/Weather-Check/",   // your repo name
  plugins: [react()],
})
