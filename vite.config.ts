import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // ← adicionar esta linha

export default defineConfig({
  plugins: [react()],
  resolve: {
    // ← adicionar este bloco
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
