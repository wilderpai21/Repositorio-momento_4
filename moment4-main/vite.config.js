import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        detalleCurso: fileURLToPath(new URL('./detalle-curso.html', import.meta.url)),
        disponibilidad: fileURLToPath(new URL('./disponibilidad.html', import.meta.url)),
        municipios: fileURLToPath(new URL('./municipios.html', import.meta.url)),
      },
    },
  },
})
