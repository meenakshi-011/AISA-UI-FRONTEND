import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  envPrefix: ["AISA_", "VITE_"],
  optimizeDeps: {
    include: ['@splinetool/react-spline', 'three', 'gsap', 'gsap/ScrollTrigger']
  },
  build: {
    outDir: "dist",
    reportCompressedSize: false,
    minify: false
  },
  server: {
    allowedHosts: true
  }
})
