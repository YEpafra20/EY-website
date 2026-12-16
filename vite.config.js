import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => ({
  base: command === 'serve' && mode === 'development' ? '/' : '/EY-website/',
  plugins: [react()],
}))
