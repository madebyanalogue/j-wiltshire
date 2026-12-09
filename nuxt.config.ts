const siteUrl = process.env.NUXT_SITE_URL || 'https://jwiltshiretreecare.co.uk'
const siteEnv = process.env.NUXT_SITE_ENV || process.env.VERCEL_ENV || process.env.NODE_ENV || 'development'

export default defineNuxtConfig({
  compatibilityDate: '2026-08-19',
  devtools: { enabled: false },
  modules: ['@nuxt/image', '@nuxtjs/sitemap'],
  site: {
    url: siteUrl,
    name: 'J Wiltshire Tree Care',
    env: siteEnv,
    indexable: siteEnv === 'production',
  },
  sitemap: {
    excludeAppSources: ['nuxt:pages'],
    exclude: ['/api/**'],
    sources: ['/api/__sitemap__/urls'],
  },
  css: ['~/assets/styles/main.css', 'leaflet/dist/leaflet.css'],
  app: {
    head: {
      title: 'J Wiltshire Tree Care',
      htmlAttrs: {
        style: 'background:#ffffff;--background-color:#ffffff',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap',
        },
      ],
    },
  },
  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || '',
    contactFormFromEmail: process.env.CONTACT_FORM_FROM_EMAIL || 'J Wiltshire Tree Care <onboarding@resend.dev>',
    // Destination is hard-locked in server/api/contact.post.js to J-wiltshire@hotmail.co.uk
    contactFormToEmail: 'J-wiltshire@hotmail.co.uk',
    sanityUseCdn: process.env.SANITY_USE_CDN === 'true',
    // Server-only Places lookup for the live Google Reviews badge
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '',
    googlePlaceId: process.env.GOOGLE_PLACE_ID || '',
    public: {
      siteUrl,
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '',
      sanity: {
        projectId: process.env.SANITY_PROJECT_ID || '',
        dataset: process.env.SANITY_DATASET || 'production',
        apiVersion: '2024-03-19',
        useCdn: process.env.SANITY_USE_CDN === 'true',
      },
    },
  },
  nitro: {
    preset: process.env.VERCEL ? 'vercel' : 'node-server',
    compressPublicAssets: true,
    routeRules: {
      // /home → / is handled in server/middleware/redirects.js.
      // Do not put it here: Nitro's Vercel preset creates home.func for the
      // redirect, then fails with EEXIST when symlinking __fallback.func → home.func.
      '/ui-kit': {
        headers: {
          'X-Robots-Tag': 'noindex, nofollow',
        },
      },
      '/api/**': {
        headers: {
          'Cache-Control': 'no-store',
        },
      },
    },
  },
  image: {
    sanity: {
      projectId: process.env.SANITY_PROJECT_ID || '',
      dataset: process.env.SANITY_DATASET || 'production',
    },
  },
})
