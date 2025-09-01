import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import * as path from 'path';
import electron from 'vite-plugin-electron';

export default defineConfig({
  plugins: [
    vue(),
    electron([
      {
        entry: 'electron-main/index.ts',
      },
      {
        entry: 'electron-preload/index.ts',
        onstart: ({ reload }) => {
          reload();
        },
      },
    ]),
  ],
  build: {
    emptyOutDir: false,
  }
});
