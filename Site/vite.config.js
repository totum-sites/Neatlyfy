import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// The `@` alias mirrors the shadcn convention (`@/components/ui/...`) that
// shared/marketplace components are written against, so they can be dropped in
// without rewriting every import to a relative path. jsconfig.json carries the
// same mapping so editors resolve it too.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
