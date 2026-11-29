import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dynamically supports GitHub Pages project subpath (via VITE_BASE_PATH) and root hosting
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
});
