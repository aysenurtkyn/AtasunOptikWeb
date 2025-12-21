export default defineNuxtConfig({
  compatibilityDate: '2025-12-21',
  future: { compatibilityVersion: 4 },
  
  css: [
    '~/assets/style.css',
    'bootstrap/dist/css/bootstrap.min.css' // Artık bu dosya bulunabilecek
  ],

  app: {
    head: {
      script: [
        {
          src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js',
          tagPosition: 'bodyClose'
        }
      ]
    }
  },

  modules: ['@pinia/nuxt'],
})