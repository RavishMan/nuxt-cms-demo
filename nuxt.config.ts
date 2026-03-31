// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },

  nitro: {
    preset: 'node-server',
  },

  runtimeConfig: {
    // Private (server-only)
    strapiUrl: 'http://127.0.0.1:1337',
    directusUrl: 'http://127.0.0.1:8055',
    directusToken: '',
    // Public (client-accessible)
    public: {
      strapiPublicUrl: 'https://strapi.claus.nightly-proxy.work',
      directusPublicUrl: 'https://directus.claus.nightly-proxy.work',
    },
  },
})
