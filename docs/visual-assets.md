# 內容圖片與圖解

圖片以說明文章、辨認主題為用途。原本的暖光餐桌、盆栽與空白筆記情境圖不作為網站入口。封面欄位、替代文字與署名統一保留在文章 frontmatter。

## 不用文字圖解

業主 2026-12-05 決定：網站不放文字卡、表格卡、標註圖這類圖解（原本的 `label-reading`、`probiotic-label`、`consultation-notes`、`sleep-diary` 已撤下）。文章封面一律用台灣在地情境照片，畫面內不放文字、數字、Logo 或可讀標籤；包裝一律空白示意。條列資訊寫在內文，不做成圖片。

## 食物配圖

`fiber-foods.webp` 與 `calcium-foods.webp` 由內建 `image_gen` 生成，前者用於辨識全穀、豆類與蔬果，後者說明植物飲、豆腐及鈣質判讀的文章。完整生成提示與工具模式保留在 `docs/editorial-image-prompts.json`。

食物圖不是產品實拍、檢測報告或固定菜單；圖說標註 AI 生成，也說明無法從照片判斷營養含量。不可把影像當成數值或功效證據。

## 專題情境圖與品牌圖示

`public/images/topics/reading-labels.webp`、`everyday-table.webp` 由內建 `image_gen` 製作，完整提示見 `docs/design-image-prompts.json`。前者為虛構補充品包裝，不能作為實際商品圖或可辨讀標示的示範；後者為飲食情境，不能視為營養配餐或份量建議。這兩張圖用於專題、首頁入口，圖說標註 AI 生成。現有文章封面與內文不在本輪改寫範圍。

功能圖示使用本地固定版本 Lucide SVG，來源 revision 見 `docs/lucide-revision.txt`，完整授權置於 `public/licenses/lucide.txt`。`Icon.astro` 統一 24 格線與線寬，圖示作裝飾，由周圍控制項文字提供無障礙名稱；不使用遠端字型圖示或載入整包 JavaScript。

業主已選擇沿用原有 3J 圖形，核准使用的副本放在 `src/assets/published-site/brand-mark.png`。標頭、頁尾與網站圖示使用此識別；白底、墨藍字標與小比例圖形保持一致，不增加卡片底、外框、陰影或裝飾。`design/logo-proposal/` 的候選稿只保留為過程參考，不採用。

舊 `src/assets/site/`、`src/assets/products/` 素材保留於本機來源供追溯，不再由 `images.ts` 匯入或產生公開頁面。正式核准素材改放 `src/assets/published-site/`、`src/assets/published-products/`。不要將舊示範圖片重新接回公開建置。

## 講座照片

首頁主視覺、品牌理念頁與講座活動頁都用真實講座照片（`src/assets/published-site/events/<活動 id>/`，說明文字在 `src/data/event-photos.ts`）。照片只做裁切、亮度與色偏調整，不修改畫面內容；存檔前移除 EXIF。挑來賓背影或側面為主的構圖，圖說只寫日期、活動與地點，不寫人名。第一張會放大當主圖。

`src/assets/published-site/photos/` 是生成的情境照，已從版面撤下，不要再用來代表團隊或活動。

## 上稿流程

分享圖是 1200×1200 正方形（LINE 預覽用正方形；Facebook 從中間裁 1.91:1，所以標誌、品牌名與 3J 放在中段）。在有中文字型的 Windows 上執行 `node design/brand-sharing/make-share-card.mjs` 產生 `src/assets/brand/share-card.png`，目視確認後提交。換圖後把 `Base.astro` 預設分享圖網址的 `?v=` 改成新日期，LINE 與 Facebook 才會重抓。建置只複製這份核准的 PNG，不在 CI 重新排中文字，避免 Linux 字型不足而變成方框。favicon 與 apple-touch-icon 也是固定圖片，不在建置時重新繪字。

封面填 `coverImage`、`coverAlt`、`coverCredit`；先執行 `pnpm content:check` 及 `pnpm media:prepare`。渲染一律使用 `ContentImage.astro`，支援子路徑與響應式圖片。圖解 PNG 使用 `data-editorial-graphic` 區分，保持完整構圖；一般攝影縮圖可裁切，但不能改變文章原意。沒有合適圖片時可以使用純文字列表，不強迫每則內容都放裝飾圖片。

首頁主圖用 `src/assets/published-site/home/poster.jpg`：從 12/5 活動照片 01 製作，右下角（寬 29.6%、高 58.8%）直接塗成品牌金，蓋住一位來賓與桌上商品，「下一場講座」的文字疊在這一塊。換主圖時，色塊範圍與 `home.css` 的 `.poster-next` 要一起調。
