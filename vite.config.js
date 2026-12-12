
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-vendor';
          if (
            id.includes('/node_modules/@react-three/') ||
            id.includes('/node_modules/three-stdlib/')
          ) {
            return 'r3f-vendor';
          }
        }
      }
    }
  },
  server: {
    port: 3000,
    open: false,
    allowedHosts: [
      'shut-society-screensaver-unlock.trycloudflare.com'
    ]
  }
});
