# 番茄鐘

用番茄工作法管理待辦事項的 PWA 網頁應用程式。

線上使用：https://ucicrh.github.io/pomodoro/

## 功能

- 新增、編輯、刪除待辦事項，並記錄已完成事項
- 專注 25 分鐘、休息 5 分鐘自動輪替，可暫停或跳過
- 時間到時播放鈴聲並發出通知，鈴聲可自行選擇
- 資料儲存在瀏覽器中，重新整理後仍會保留
- 可安裝到手機或電腦，支援離線使用

## 使用技術

- Vue 3、Vite、JavaScript
- Vuetify
- Pinia、pinia-plugin-persistedstate
- Vue Router（檔案路由）
- VueUse
- vite-plugin-pwa

## 開發

```bash
npm install
npm run dev
```

開發伺服器網址為 http://localhost:3000/pomodoro/

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 建置正式版到 `dist` |
| `npm run preview` | 預覽建置結果 |
| `npm run lint` | 檢查程式碼 |
| `npm run lint:fix` | 檢查並自動修正 |

## 環境變數

| 變數 | 說明 |
| --- | --- |
| `VITE_TIME` | 專注秒數（開發版 5、正式版 1500） |
| `VITE_TIME_BREAK` | 休息秒數（開發版 3、正式版 300） |
| `VITE_GA_ID` | Google Analytics 4 評估 ID，只在正式版載入 |

## 部署

推送到 `main` 分支後，GitHub Actions 會自動建置並部署到 GitHub Pages。

## 圖示來源

[Pomodoro technique icons created by Magnific - Flaticon](https://www.flaticon.com/free-icons/pomodoro-technique)
