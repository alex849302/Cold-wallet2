import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the domain root in production, so assets are referenced from '/'.
// (If you ever deploy under a subpath, set base to that path or drive it from an
// env var, e.g. process.env.VITE_BASE.)
export default defineConfig(() => ({
  base: '/',
  plugins: [react()],
  server: {
    host: true, // listen on all interfaces so tunnels can reach it
    // Honor a PORT env var when provided (e.g. preview tooling), else default 5173.
    ...(process.env.PORT ? { port: Number(process.env.PORT), strictPort: true } : {}),
    // Allow ANY host through Vite's host check so tunnel domains (localtunnel
    // .loca.lt, ngrok, etc.) work without per-provider config. Dev-only sharing;
    // fine here. Tighten to a specific list if you ever need to.
    allowedHosts: true,
    // Forward /api/* to the Express backend during local dev so the browser
    // never talks to the DB directly and there are no CORS hoops.
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
}))
