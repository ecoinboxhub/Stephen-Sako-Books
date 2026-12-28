import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 2020, host: true },
  preview: { port: 2020, host: true },
})
