import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  assetsInclude: ['**/*.glb'],
  build:{chunkSizeWarningLimit:8000},
  preview:{allowedHosts:true},
  server:{allowedHosts:true},
});
