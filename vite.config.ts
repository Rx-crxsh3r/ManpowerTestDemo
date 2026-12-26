import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // The API (manpowerserver) runs separately; proxying keeps it same-origin
    // so the login cookie just works in development.
    proxy: {
      '/api': process.env.API_URL ?? 'http://localhost:4000',
    },
  },
})
