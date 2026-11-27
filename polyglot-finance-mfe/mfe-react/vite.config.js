import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig(({ command }) => {
  return {
    plugins: [react()],
    server: {
      port: 5002,
      cors: true
    },
    build: {
      lib: {
        entry: resolve(__dirname, 'src/main.jsx'),
        name: 'MfeReact',
        fileName: () => 'react-bundle.js',
        formats: ['es']
      },
      rollupOptions: {
        // Упаковываем React и React-DOM внутрь бандла
        external: []
      }
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify(command === 'build' ? 'production' : 'development')
    }
  };
});