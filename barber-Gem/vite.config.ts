import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0', // Permite conexiones desde cualquier IP de la red
    port: 5173,      // Puerto donde correrá el servidor (puedes cambiarlo)
    strictPort: true, // Si el puerto está ocupado, lanzará un error en vez de usar otro
  }
})
