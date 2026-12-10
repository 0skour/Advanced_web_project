import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  // Send every /api request to the Node.js server
  server: { proxy: { '/api': 'http://localhost:3000' } }
});
