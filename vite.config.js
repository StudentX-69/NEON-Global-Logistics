import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/Neon-Corporate-Export-Import-Website/',
  plugins: [react(), tailwindcss()],
});
