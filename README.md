# 2026 春水堂班級點餐

依照春水堂菜單製作的班級點餐網站，包含點餐頁、即時計價與訂單狀況頁，資料儲存於 Google Sheet。

## 網站

GitHub Pages：https://daiyi-wang.github.io/2026teashop_demo/

## Google Apps Script

1. 建立試算表「2026春水堂」。
2. 在「擴充功能 → Apps Script」貼上 `Code.gs`。
3. 部署為網頁應用程式，執行身分選「我」，存取權選「任何人」。程式使用 `@OnlyCurrentDoc`，僅能操作此試算表。
4. 將部署網址貼至 `app.js` 的 `API_URL`。
