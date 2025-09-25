import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(() => {
  const base = process.env.VITE_PUBLIC_BASE || '/bobinage-platform/'
  return {
    plugins: [react()],
    base,
  }
})
