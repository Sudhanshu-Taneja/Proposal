import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // ignore Visual Studio metadata, git and node_modules to avoid locked-file watch errors
      ignored: ['**/.vs/**', '**/.git/**', '**/node_modules/**']
    }
  }
})
