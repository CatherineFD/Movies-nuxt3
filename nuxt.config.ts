// https://nuxt.com/docs/api/configuration/nuxt-config
import yaml from '@rollup/plugin-yaml'
import {fileURLToPath, URL} from "node:url";

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/icon', '@nuxt/image', '@nuxt/ui', '@vueuse/nuxt', [
    'nuxt-svgo',
    {
      componentPrefix: 'icon',
      customComponent: 'BaseSvgInline',
      global: false,
    },
  ], '@pinia/nuxt'],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? '/api',
      apiKey: process.env.NUXT_API_KEY ?? '',
    }
  },
  css: [
    '@/assets/styles/main.scss',
    '@/assets/css/main.css',
  ],
  app: {
    head: {
      link: [],
    },
  },
  typescript: {
    strict: true,
    typeCheck: true
  },
  vite: {
    plugins: [
      yaml(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./', import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import '@/assets/styles/base/_includes.scss';`,
        },
      },
    },
  },
  image: {
    screens: {
      xs: 320,
      sm: 564,
      md: 768,
      lg: 992,
      xl: 1200,
      xxl: 1920,
    },
    densities: [1, 2],
  },
})
