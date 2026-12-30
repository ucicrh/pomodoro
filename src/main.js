/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Composables
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'
import { startAnalytics } from '@/plugins/analytics'
import router from '@/router'

// Components
import App from './App.vue'

// Styles
import 'unfonts.css'
import '@/styles/wasteland.css'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')

// 等第一次導覽完成 (網址補上 #/ 之後) 才載入，避免首頁被算兩次
router.isReady().then(() => startAnalytics(router))
