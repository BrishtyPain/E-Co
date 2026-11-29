import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// localhost:5173 ar /ecommerce-store duto-i public/ecommerce-store/index.html dekhabe
const ecommerceStore = () => ({
  name: 'ecommerce-store-rewrite',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0]
      if (path === '/' || path === '/ecommerce-store' || path === '/ecommerce-store/') {
        req.url = '/ecommerce-store/index.html'
      }
      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), ecommerceStore()],
})