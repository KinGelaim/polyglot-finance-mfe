import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      customElement: true // Включает режим сборки Custom Elements
    })
  ],
  server: {
    port: 5001,
    cors: true // Разрешаем хосту на :3000 подключать этот скрипт
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'vue-bundle.js'
      }
    }
  }
});