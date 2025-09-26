// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [react(), 
    dts({ entryRoot: 'src' })
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main.tsx'),
      name: 'LoginRegisterLib',
      fileName: (format) => `login-register-lib.${format}.tsx`,
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      // ... output configuration
    },
  },
});