import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` → production build for normal hosting (clean URLs, BrowserRouter).
// Set VITE_BASE=/repo-name/ to build for a sub-folder, e.g. GitHub Pages
// (the GitHub workflow in .github/workflows does this automatically).
// `npm run build:preview` → self-contained build with relative paths + hash routing,
// handy for static previews or hosts without SPA rewrites.
// A public/CNAME file means the site runs on its own domain (www.swarnyx.com), so it
// always builds for the root "/", whatever VITE_BASE the GitHub workflow passes.
const ownDomain = existsSync(new URL('./public/CNAME', import.meta.url))

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'preview' ? './' : ownDomain ? '/' : process.env.VITE_BASE || '/',
  build: { outDir: mode === 'preview' ? 'dist-preview' : 'dist' },
}))
