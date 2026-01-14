// https://v3.nuxtjs.org/api/configuration/nuxt.config
const ONE_DAY = 60 * 60 * 24 * 1000;
const ONE_WEEK = ONE_DAY * 7;

export default defineNuxtConfig({
  app: {
    head: {
      bodyAttrs: {
        class: " antialiased text-white",
      },
      htmlAttrs: {
        lang: "cn",
      },
      meta: [
        {
          name: "description",
          content: "大觉者",
        },
        // 优化SEO和首屏加载
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'renderer', content: 'webkit' }
      ],
      title: "大觉者",
      // 启用预加载
      link: [
        { rel: 'preconnect', href: process.env.NUXT_PUBLIC_BASE_URL || 'http://localhost:3000' }
      ]
    },
  },
  compatibilityDate: "2025-05-20",
  future: {
    compatibilityVersion: 4,
  },
  modules: ["@nuxt/eslint", "@element-plus/nuxt"],
  elementPlus: {
    // 按需导入Element Plus组件
    importStyle: 'scss',
    components: ['ElCarousel', 'ElCarouselItem', 'ElIcon'],
  },
  plugins: [
    { src: '@/plugins/component.js', ssr: false },
  ],
  runtimeConfig: {
    cookieName: "__session",
    cookieSecret: process.env.COOKIE_SECRET || "default-complex-secret", // 从环境变量获取
    cookieExpires: ONE_DAY.toString(),
    cookieRememberMeExpires: ONE_WEEK.toString(),
    // 新增：声明 public 配置，将环境变量映射到此处
    public: {
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL || "http://localhost:3000" // 兜底默认值
    }
  },
  css: [
    "./assets/css/main.scss",
  ]
});