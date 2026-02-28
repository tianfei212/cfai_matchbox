import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const isLib = mode === 'lib';
  return {
    plugins: [react(), tailwindcss()],
    define: isLib ? {} : {'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)},
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: isLib
      ? {
          outDir: 'dist-lib',
          lib: {
            entry: path.resolve(__dirname, 'src/plugin/index.ts'),
            name: 'Matchbox',
            formats: ['es', 'cjs'],
            fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
          },
          rollupOptions: {
            external: ['react', 'react-dom', 'react-dom/client'],
            output: {
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
              },
              assetFileNames: (assetInfo) => {
                if ((assetInfo.name ?? '').endsWith('.css')) return 'style.css';
                return 'assets/[name][extname]';
              },
            },
          },
        }
      : undefined,
  };
});
