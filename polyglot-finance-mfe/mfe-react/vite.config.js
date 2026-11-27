import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        // 1. Точка входа для бандла (нужен Host-приложению)
        bundle: resolve(__dirname, 'src/main.jsx'),
        // 2. Точка входа для песочницы
        main: resolve(__dirname, 'index.html')
      },
      output: {
        // Задаем фиксированное имя для файла скрипта
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === 'bundle') {
            return 'react-bundle.js';
          }
          return 'assets/[name]-[hash].js';
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  }
});