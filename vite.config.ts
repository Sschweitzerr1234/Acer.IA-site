import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 3000,
      host: true,
      // Em desenvolvimento, /api é encaminhado para o backend local
      // (https://github.com/Dkzp/Aceler → backend/server.cjs, porta 3001).
      proxy: {
        '/api': { target: env.VITE_DEV_API_PROXY || 'http://127.0.0.1:3001', changeOrigin: true },
      },
    },
    preview: {
      port: 4173,
    },
  };
});
