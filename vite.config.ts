import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'

const BASEPATH = '/scar-javier-l-pez'

export default defineConfig({
  base: `${BASEPATH}/`,
  define: {
    BASEPATH: JSON.stringify(BASEPATH),
  },
  build: {
    cssMinify: 'esbuild',
  },
  plugins: [
    tsConfigPaths({ projects: ['./tsconfig.json'] }),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: false,
        failOnError: false,  // ← evita que el bug de prerender rompa el build
      },
    }),
    viteReact(),
    tailwindcss(),
  ],
})   
