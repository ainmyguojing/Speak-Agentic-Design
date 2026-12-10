import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: 'app',
  base: './', // relative paths so the build works on GitHub Pages
  plugins: [react()],
  resolve: { alias: { '@design': r('./design') } },
  server: { fs: { allow: [r('.')] }, open: true },
  build: { outDir: r('./dist'), emptyOutDir: true },
})
