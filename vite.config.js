import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      // Tudo que o front chamar começando com "/steam" é encaminhado pelo Vite
      // para a Steam. Como a requisição sai do servidor (Vite), e não do
      // navegador, o CORS deixa de ser um problema.
      //
      // Exemplo de uso no front (com axios baseURL = "/steam"):
      //   GET /steam/api/featuredcategories
      //   GET /steam/api/storesearch/?term=portal
      //   GET /steam/api/appdetails?appids=440
      '/steam': {
        target: 'https://store.steampowered.com',
        changeOrigin: true, // ajusta o header Host para o destino
        secure: true,
        // Remove o prefixo "/steam" antes de bater na Steam:
        //   /steam/api/featuredcategories  ->  /api/featuredcategories
        rewrite: (path) => path.replace(/^\/steam/, ''),
      },
    },
  },
})
