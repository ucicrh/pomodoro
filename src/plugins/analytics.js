/**
 * plugins/analytics.js
 *
 * Google Analytics 4，只在正式版 (npm run build) 載入
 * 第一次的 page_view 由 gtag('config') 自動送出
 * 之後換頁要自己送：GA4「加強型評估」會忽略網址 # 後面的部分，
 * hash router 換頁在它看來網址沒變，不會計算
 */

export function startAnalytics (router) {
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

  // 在第一次導覽完成後才註冊，所以首頁不會多送一次
  router.afterEach((to, from, failure) => {
    if (failure) {
      return
    }

    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
    })
  })
}
