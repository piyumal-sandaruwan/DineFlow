
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ['dineflow-client-configuration-793ebfb5e4d3f051.v0.build', 'sb-6ndjv040uj33.vercel.run'],
  },
})
