import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    // only used on your laptop: forwards /api to the backend
    server: env.DEV_BACKEND_URL ? { proxy: { '/api': env.DEV_BACKEND_URL } } : {}
  };
});
