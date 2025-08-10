import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'


 defineConfig({
  plugins: [react()],
})
export default {
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
};
