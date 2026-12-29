/**
 * plugins/analytics.js
 *
 * Google Analytics 4，只在正式版 (npm run build) 載入
 * 換頁的 page_view 由 GA4「加強型評估」依瀏覽記錄事件自動送出
 * 不要在 router 裡再手動送一次，否則會重複計算
 */

export function startAnalytics () {
  const id = import.meta.env.VITE_GA_ID

  if (!import.meta.env.PROD || !id) {
    return
  }

  window.dataLayer = window.dataLayer || []
  // gtag.js 只認 arguments 物件，不能改成 rest 參數
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.append(script)
}
