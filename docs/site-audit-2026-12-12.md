# StudyGo 網站審查 · 2026-12-12

以主線 `fc1e4d1` 為基準。搜尋頁每頁 15 張卡片，改為首次開啟詳情時才載入面板程式並建立內容。搜尋結果的 HTML 減少 27.9%，本機完整回應中位數從 37 ms 降至 28 ms。

## 效能與傳輸

| 指標 | 修改前 | 修改後 |
| --- | ---: | ---: |
| 時段搜尋 HTML，含伺服器元件資料 | 288,649 B | 208,130 B |
| 同一份 HTML 用 gzip 壓縮 | 22,634 B | 19,971 B |
| 瀏覽全部館舍 HTML | 239,822 B | 175,633 B |
| 時段搜尋初載 JS，瀏覽器記錄的編碼大小 | 204,678 B | 205,696 B |
| 時段搜尋完整回應中位數 | 37 ms | 28 ms |
| 來源索引連續查詢 20 次，中位數 | 112.4 ms | 20.4 ms |
| 搜尋清單 axe 違規節點 | 16 | 0 |
| 後台逐欄頁連線失敗時的 axe 違規節點 | 1 | 0 |

首次打開詳情再下載 3,478 B 的程式，後續卡片共用。查詢照片只讀取館舍 ID，展開首頁授權清單才讀取作者和來源。首頁先送出主視覺與查詢入口，冷啟動時在 414 ms 收到主視覺標記，等待資料庫連線失敗後整份回應在 4,443 ms 完成。

測量使用 Node.js 24.22.0、Next.js 16.4.6 的正式建置與本機 Chrome。固定查詢為 `/search?search=1&availability=1&date=2026-12-12&start=14:00&duration=120&position=24.123,120.650`，使用模擬位置與全臺備援名錄。預熱一次後，連續讀完七次回應取中位數。gzip 採 Node.js 預設壓縮。瀏覽器測量開啟減少動態效果，沒有網路或 CPU 限速。手機檢視下搜尋頁首次繪製內容 44 ms、最大內容繪製 420 ms、累積版面位移 0。這些數字描述本機測試環境，線上訪客體驗需另外採樣。

fast-anything 1.6.0 顯示重複的來源索引工作佔混合測試約 30%。在解析網址前排除完全相同的字串，保留網址正規化、協定檢查和原有標籤順序。以相同名錄交替執行新舊版本七輪，每輪查詢 `www.nlpi.edu.tw` 20 次。逐項比對全部 190 個網域、2,010 筆連結與標籤，結果相同。

## 功能與資料

- 首頁、搜尋範例、後台和 CSV 統一辨識未核對的星期。逐欄清單保留已知時段，篩選「待確認」也能找到部分星期待查的紀錄。安靜閱覽區不再抵銷自修室規則缺口。
- 搜尋略過無效條件的候選計算。找備案時先排除未符合的館舍再算原定館距離，選滿三館即停止。詳情列出限定時段的適用日期，並區分照片缺漏與載入失敗。
- 調整搜尋結果的標題層級，詳情按鈕的朗讀名稱包含可見文字、館名和空間。後台兩頁有獨立頁名，連線失敗時仍保留標題。
- 合併公告後的備援名錄含 22 縣市、621 間館舍、591 個空間。館舍 ID 和館內空間名稱無重複，2,718 個每週時段皆在當日範圍內且沒有重疊。這項檢查驗證資料結構，開放規則以各館公告為準。
- 197 間館舍具備完整自修室時段及現場或持證入場資料，原統計 200 間包含部分星期待確認的館舍。145 間尚無空間紀錄。323 間有 2026 年館曆，159 間有 2027 年館曆。未收錄館曆的查詢保留待確認提示。

## 驗證與待處理項目

- `npm test` 通過 42 項。執行 `npm run check -- --noUnusedLocals --noUnusedParameters --allowUnreachableCode false`、`npm run build` 和 `git diff --check` 均通過。
- Playwright 測試 390 × 844 與 1440 × 920 視窗，涵蓋定位、地區、設備、無效時段、清單與網格、分頁、詳情重開、備案、來源索引與深色模式。axe 在所測首頁、詩作、搜尋、對話框及後台狀態未報違規。尚未進行真人讀屏測試。
- 現有 MongoDB 連線在 TLS 握手時失敗，照片與缺口 CSV 回傳 503。保留 TLS 驗證，以本機模擬快照驗證照片載入、授權清單、逐欄篩選與 CSV 內容。實際資料庫的成功讀取、線上部署與匯入寫入未驗證。
- 移除無呼叫點的 `csv-parse`。MongoDB 驅動從 7.8.0 更新至 7.10.0，涵蓋 [OIDC 修補](https://github.com/advisories/GHSA-c5cf-gf4q-92vj)。`npm audit --omit=dev` 從 5 項降至 4 項中度警示，均來自匯入程式使用的 Cheerio 依賴鏈。[css-what 公告](https://github.com/advisories/GHSA-4x64-245j-54h4) 列出修正版 8.1.0，目前上游依賴 6.x。npm 提議將 Cheerio 降至 0.22.0，保留現有 1.2.0，待上游相容版本發布後複查。

## 版本依據

Context7 的 Next.js 與 axe-core 查詢分別回傳 16.4.5 和 4.14.0，MongoDB 回傳主線文件。另以 [Next.js 16.4.6 元件邊界](https://github.com/vercel/next.js/blob/v16.4.6/docs/01-app/01-getting-started/05-server-and-client-components.mdx)、[延遲載入](https://github.com/vercel/next.js/blob/v16.4.6/docs/01-app/02-guides/lazy-loading.mdx)、[MongoDB 7.10.0 查詢投影](https://github.com/mongodb/node-mongodb-native/blob/v7.10.0/src/cursor/find_cursor.ts) 和 [axe-core 4.14.1](https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md) 核對。瀏覽器測試依據 [Playwright 1.62.1](https://github.com/microsoft/playwright/blob/v1.62.1/docs/src/emulation.md)。
