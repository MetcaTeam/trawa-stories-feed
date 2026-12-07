import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['PORT', 'PUBLIC_URL', 'GENERATE_SOURCEMAP']);

  return {
    plugins: [react()],
    base: env.PUBLIC_URL || '/',
    server: {
      port: Number(env.PORT) || 3000,
    },
    build: {
      outDir: 'build',
      assetsDir: 'static',
      target: 'es2017',
      sourcemap: env.GENERATE_SOURCEMAP !== 'false',
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/setupTests.ts'],
    },
  };
});
