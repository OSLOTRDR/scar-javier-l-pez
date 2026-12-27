import { defineConfig } from '@lovable.dev/vite-tanstack-config'
import tsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  nitro: {
    preset: 'vercel',
  },
  vite: {
    build: {
      cssMinify: 'esbuild',
    },
  },
  tanstackStart: {
    prerender: {
      enabled: true,
      crawlLinks: false,
    },
  },
  plugins: [
    tsConfigPaths({ projects: ['./tsconfig.json'] }),
    tailwindcss(),
  ],
})
