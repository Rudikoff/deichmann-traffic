import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import seoPrerender from 'vite-plugin-seo-prerender'

export default defineConfig({
  plugins: [
    vue(),
    seoPrerender({
      routes: ['/'],
      network: false, 
      delay: 3000,
    }),
  ],  
  server: {
    host: '0.0.0.0', 
    port: 5173,  
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@views': fileURLToPath(new URL('./src/views', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url))
    }
  }
})