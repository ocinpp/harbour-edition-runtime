import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: {
    allowedHosts: [
      'tnl-7l3bmfen4u4ga-vite.augmentusercontent.com',
      'tnl-v6ba74lvgxciu-vite.augmentusercontent.com',
      'tnl-2lbyfd67nuc64-vite.augmentusercontent.com',
      'tnl-lgo3qlktwqfou-harbour-landscape.augmentusercontent.com',
    ],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.ts'],
  },
})
