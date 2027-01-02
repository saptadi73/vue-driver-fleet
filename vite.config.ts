import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

const odooUrl = process.env.VITE_ODOO_URL
const productionBackendUrl = 'https://siskab.kanjabung.com'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: odooUrl
      ? {
          '/api': {
            target: odooUrl,
            changeOrigin: true,
            secure: false,
          },
          '/change_password': {
            target: productionBackendUrl,
            changeOrigin: true,
            secure: true,
          },
        }
      : undefined,
  },
})
