import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base:'/http://localhost:5173/imdb-clone//',
  plugins: [
    tailwindcss(),
  ],
})