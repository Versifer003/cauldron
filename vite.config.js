import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // relative base: the built site works at https://versifer003.github.io/cauldron/ and on any other host or folder
  base: './',
  plugins: [react(), tailwindcss()],
})
