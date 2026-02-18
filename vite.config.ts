import path from 'path';
import fs from 'fs';
import dns from 'dns';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

dns.setDefaultResultOrder('verbatim');

const htmlEntries = fs
  .readdirSync('.')
  .filter(f => path.extname(f) === '.html')
  .reduce((acc: Record<string, string>, f) => {
    acc[path.basename(f, '.html')] = path.resolve(__dirname, f);
    return acc;
  }, {});

export default defineConfig({
  plugins: [react({ jsxRuntime: 'automatic' })],
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js'],
  },
  server: {
    port: 3000,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: htmlEntries,
    },
  },
});
