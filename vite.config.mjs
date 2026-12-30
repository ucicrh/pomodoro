import { fileURLToPath, URL } from 'node:url'
import Vue from '@vitejs/plugin-vue'
import Fonts from 'unplugin-fonts/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import VueRouter from 'vue-router/vite'

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages 部署在 /pomodoro/ 子路徑
  base: '/pomodoro/',
  plugins: [
    VueRouter({ dts: false }),
    Vue({
      template: { transformAssetUrls },
    }), // https://github.com/vuetifyjs/vuetify-loader/tree/master/packages/vite-plugin#readme
    Vuetify({
      autoImport: true,
      styles: {
        configFile: 'src/styles/settings.scss',
      },
    }),
    Fonts({
      fontsource: {
        families: [
          {
            name: 'Roboto',
            weights: [100, 300, 400, 500, 700, 900],
            styles: ['normal', 'italic'],
          },
        ],
      },
    }),
    VitePWA({
      // 設定 npm run dev 也能測試 PWA
      devOptions: {
        enabled: true,
      },
      // 設定自動更新快取
      registerType: 'autoUpdate',
      // 使用 workbox 套件產生網站檔案快取的 service worker
      // 調整 workbox 的設定
      workbox: {
        // 清除過期的快取
        cleanupOutdatedCaches: true,
        // 要快取哪些檔案
        // 設定成所有資料夾的所有檔案
        globPatterns: ['**/*'],
        // 不預先快取的檔案
        // 啟動畫面只有 iOS 安裝時用得到；支援 PWA 的瀏覽器只會下載 woff2 字型
        globIgnores: ['**/splash_screens/**', '**/*.{eot,ttf,woff}'],
        // 是否要忽略網址參數，這兩個路徑網址參數不同，會被當成是不同檔案
        // a.jpg?fbclid=123
        // a.jpg?fbclid=456
        // 修改設定成忽略所有網址參數，當成相同檔案
        ignoreURLParametersMatching: [/.*/],
      },
      // Android 的 PWA 設定
      // 自動產生 manifest.webmanifest 檔
      manifest: {
        name: '番茄鐘',
        short_name: '番茄鐘',
        icons: [
          {
            src: './web-app-manifest-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: './web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
        theme_color: '#F44336',
        background_color: '#F44336',
        // 顯示模式
        // https://web.dev/articles/add-manifest?hl=zh-tw#display
        display: 'standalone',
        // 開始網址
        start_url: './',
        // 應用程式範圍
        scope: './',
      },
    }),
  ],
  define: { 'process.env': {} },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('src', import.meta.url)),
    },
    extensions: ['.js', '.json', '.jsx', '.mjs', '.vue'],
  },
  server: {
    port: 3000,
  },
})
