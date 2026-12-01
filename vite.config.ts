import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Password-protected case studies are built into /cs/, which the server only serves after the password is entered (see middleware.ts).
// Only Deputy is protected; the other case studies are public.
const CASE_STUDIES = ['Deputy']

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        chunkFileNames: (chunk) => (CASE_STUDIES.includes(chunk.name) ? 'cs/[name]-[hash].js' : 'assets/[name]-[hash].js'),
      },
    },
  },
})
