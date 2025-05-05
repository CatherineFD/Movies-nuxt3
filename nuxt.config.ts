// https://nuxt.com/docs/api/configuration/nuxt-config
import yaml from '@rollup/plugin-yaml'
import {fileURLToPath, URL} from "node:url";

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/ui',
    [
      'nuxt-svgo',
      {
        componentPrefix: 'icon',
        customComponent: 'BaseSvgInline',
        global: false,
      },
    ],
  ],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? '/api',
      apiKey: process.env.NUXT_API_KEY ?? '',
    }
  },
  css: [
      '@/assets/styles/main.scss',
  ],
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Open Sans Condensed:300' },
      ],
    },
  },
  typescript: {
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
  }
})
