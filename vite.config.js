import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base:"/https://github.com/rraju606089/Movie-Explorer-Web-Application-Front_End.git/",
  plugins: [
    tailwindcss(),
  ],
})