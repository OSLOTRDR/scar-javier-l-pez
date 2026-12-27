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
      spa: {
        enabled: true,
        prerender: {
          enabled: true,
          outputPath: '/index.html',
          crawlLinks: false,
        },
      },
      prerender: {
        enabled: false,
      },
    }),
    viteReact(),
    tailwindcss(),
  ],
})   
