import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/7cc2482e-68ff-47ef-9a65-6740b087860e/preview/',
  plugins: [react()],
  server: {
    port: 5127,
    host: '0.0.0.0',
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5127,
    }
  }
})
