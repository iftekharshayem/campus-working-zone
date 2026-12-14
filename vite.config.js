import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/campus-working-zone/',
  plugins: [react()],
})
