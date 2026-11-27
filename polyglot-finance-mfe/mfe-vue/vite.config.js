import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig(({ command }) => {
  return {
    plugins: [
      vue({
        // Указываем, что файлы с суффиксом .ce.vue — это веб-компоненты
        customElement: true
      })
    ],
    server: {
      port: 5001,
      cors: true // Разрешает Host подтягивать скрипт по сети во время dev
    },
    build: {
      // Режим библиотеки: собирает только компонент без index.html
      lib: {
        entry: resolve(__dirname, 'src/main.js'),
        name: 'MfeVue',
        fileName: () => 'vue-bundle.js',
        formats: ['es'] // ESM формат бандла
      },
      rollupOptions: {
        // Vue вшиваем внутрь бандла (self-contained), 
        // чтобы Host'у не требовалось устанавливать Vue отдельно
        external: []
      }
    },
    // Решаем конфликт production/dev флагов при бандлинге в ES модуль
    define: {
      'process.env.NODE_ENV': JSON.stringify(command === 'build' ? 'production' : 'development')
    }
  };
});