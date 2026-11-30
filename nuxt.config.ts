// File: nuxt.config.ts
export default defineNuxtConfig({
  ssr: true,
  modules: ['@nuxtjs/tailwindcss'],
  nitro: {
    prerender: {
      routes: ['/'],
    },
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Rahmat Ullah | Senior Laravel & Nuxt.js Developer | Custom ERP, Inventory & POS Software',
      meta: [
        {
          name: 'description',
          content:
            'Senior Full-Stack Laravel & Nuxt.js Developer (7+ Years, with Inertia.js & Vue 3) backed by nearly 20 years of cross-industry IT & Enterprise Management experience. Creator of Enterprise IMS & Barcode POS ERP.',
        },
        { name: 'theme-color', content: '#0b0f19' },
      ],
      link: [
        { rel: 'canonical', href: 'https://rullah.com/' },
        // Google Fonts
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Poppins:wght@300;400;500;600;700&display=swap',
        },
        // Bootstrap Icons (CDN)
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css',
        },
      ],
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-PZ3G91RR09',
          async: true,
        },
        {
          innerHTML: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PZ3G91RR09');
          `,
        },
      ],
    },
  },
  compatibilityDate: '2024-10-08',
})