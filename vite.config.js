import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Enable Brotli/Gzip compression natively at the hosting/CDN layer
// (e.g., Netlify, Cloudflare Pages, or Vercel serve pre-negotiated br/gzip
// automatically without extra build-time npm packages).
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssMinify: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (
            id.includes('/node_modules/motion/') ||
            id.includes('/node_modules/framer-motion/')
          ) {
            return 'vendor-motion';
          }
          if (id.includes('/node_modules/gsap/')) {
            return 'vendor-gsap';
          }
          if (id.includes('/node_modules/ogl/')) {
            return 'vendor-ogl';
          }
          if (
            id.includes('/node_modules/three/') ||
            id.includes('/node_modules/@react-three/')
          ) {
            return 'vendor-three';
          }
        },
      },
    },
  },
});
