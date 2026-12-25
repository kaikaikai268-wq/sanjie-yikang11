# 三傑益康品牌網站

三傑益康的品牌官網，品牌理念 3J＝專業、陪伴、享受（文案與英文字在 `src/data/site.ts` 的 `BRAND_VALUES`）。首頁依序是 3J 字母開頭、商品旋轉台、多件商品、下一場社區健康講座與回顧、品牌理念 3J、健康知識、官方 LINE，圖片與設定見 `docs/home-photos.md`；主選單放商品、品牌理念、講座活動、健康知識、聯絡我們、搜尋與「線上購物」，900px 以下收成漢堡選單。品牌故事、團隊、特約健康顧問、合作夥伴、講座場次與聯絡管道都在 `src/data/site.ts`。文章、專題與搜尋保留為「健康知識」。品牌故事、團隊、講座、聯絡與社群等資料由業主補交，沒有資料的區塊不顯示，不先寫假內容。舊商品、人物、聯絡資料、合作品牌及場地報價為示範或非本輪內容，不能直接恢復為正式資料；正式品牌與聯絡資訊由業主補交。場地服務退出主架構。選購由樂地滋 Lodes 官方商店承接，本站有選購總覽 `/shop/` 與照商店銷售頁製作的商品頁 `/shop/<id>/`，購買按鈕導向商店結帳，見 `docs/shop.md`。資料需求與設計計畫見 `docs/design-intake-and-plan.md`。Writer 接線及既有文章改寫由業主負責。
原始雛形（單檔 HTML，圖片 base64 內嵌）保留在 `docs/prototype/`，只當參考，不再修改。

Astro 7 純靜態輸出。部署在 GitHub Pages，正式網域 `https://3jwellness.com`，見「環境與上線」。無後端、無 UI 框架，互動是頁面內 `<script>`。

內容網站基礎建設維護入口：`docs/content-foundation.md`。內容資料與 Writer 接稿看 `docs/content-publishing.md`；編輯送審／發布看 `docs/editorial-workflow.md`；頁型看 `docs/content-pages.md`；搜尋、事件與成效回饋看 `docs/analytics-content.md`；產物與線上驗收看 `docs/release-runbook.md`；刊物版面、首頁編排與圖片使用規則見 `docs/visual-redesign.md`、`docs/visual-assets.md`，支援頁見 `docs/support-pages.md`。

## 收手前一定要跑

```
pnpm verify      # astro check → build → 測試（字級、配色、inline style、站內連結、h1/title/alt、收錄設定）
```

正式階段條件另驗：`PUBLIC_SITE_STAGE=production pnpm verify`。

## 指令

| 指令 | 做什麼 |
|---|---|
| `pnpm dev` | 開發伺服器 |
| `pnpm verify` | 收手前檢查（見上） |
| `pnpm catalog` | 商品目錄現況：數量、分類、品牌、圖片是否齊全 |
| `pnpm seo [index\|search\|ga\|submit] [--days N]` | GSC 收錄與搜尋成效、GA4 流量與轉換事件、提交 sitemap |
| `pnpm shop:import [id…]` | 從樂地滋商店匯入商品頁的文字與桌機／手機圖（見 `docs/shop.md`） |
| `pnpm seo shop [--days N]` | 購物導流點擊 `shop_click`，依商品與來源頁（不是訂單數，見 `docs/shop.md`） |
| `pnpm seo gsc '<json>'`／`pnpm seo ga4 '<json>'` | 自訂 GSC searchAnalytics／GA4 runReport 查詢，原樣輸出 JSON（臨時分析用） |
| `pnpm sync:tokens` | 從上游設計系統同步 `src/styles/tokens.css`（只在本機有上游 repo 時可用） |

## 數字與狀態：只留指令，不寫進文件

這份文件、README、commit message 都**不寫**商品數量、頁數、流量、收錄數、排名、部署狀態等會變的值。要知道就跑指令，輸出即事實：
商品現況 `pnpm catalog`；收錄與搜尋 `pnpm seo index`／`pnpm seo search`；流量與轉換 `pnpm seo ga`；建置頁數看 `pnpm build` 輸出；部署狀態 `gh run list -w deploy`。
網頁上的數字（分類件數、「顯示 N 款商品」）一律由資料計算，不寫死。

## 改版：改哪裡

| 要改 | 位置 |
|---|---|
| 正式商品資料（取得核准後） | `src/data/products.ts`；圖片放 `src/assets/published-products/<id>.(jpg\|png)`，檔名＝id |
| 品牌、原廠連結 | `src/data/products.ts` 的 `BRANDS` |
| 全站文案、品牌理念 3J 與正式聯絡方式 | `src/data/site.ts`；未經業主確認的示範資料不補回 |
| 核准的品牌與人物圖片 | `src/assets/published-site/`；舊 `site/`、`products/` 是停用的示範素材，不匯入建置 |
| 版面 | `src/layouts/Base.astro`（header／footer／GA／SEO meta）、`src/pages/*.astro`、`src/components/` |
| 選購頁、商品頁、商店網址與商品對應 | `src/data/shop.ts`、`src/pages/shop/`；商品頁內容用 `pnpm shop:import` 匯入（見 `docs/shop.md`） |
| 樣式與品牌色 | `src/styles/site.css`（`tokens.css` 是上游副本，不要直接改） |

頁面：`/`（品牌首頁）、`/articles/`（分類與分頁）、`/topics/`、`/authors/`、`/search/`、`/shop/`（商品）、`/shop/<id>/`（商品頁）、`/about/`（品牌理念）、`/events/`（講座活動）、`/faq/`（常見問題）、`/contact/`、編輯／關係／隱私說明與 `/404`。初版的 `/products/`、`/partners/`、`/resources/` 已撤下，在 `astro.config.mjs` 轉到 `/shop/`、`/about/`、`/events/`。公開輸出另有 RSS、LLM 純文字與 reader-index，維護方式見內容文件。

- 商品 `id` 就是網址，建立後不要改：改了會讓 GSC／GA 的歷史資料斷掉。真要改，在 `astro.config.mjs` 加 `redirects`（舊網址 → 新網址）再改。
- 商品文案只寫原廠公開的成分與規格，**不寫功效宣稱**（食品廣告法規）；完整資訊導回原廠。
- 場地套餐的價格是對外報價，改之前跟窗口確認。

## 設計規範（必守，測試會擋）

- 配色一律 `oklch()`；hex 只能出現在 `@supports not (color: oklch(0 0 0))` 的 fallback 區塊。新增色先在 `site.css` 的 `:root` 加 token，並同步補 fallback
- 品牌：森林綠 `--brand`（hue 160）為主色、金 `--gold`（hue 80）點綴、深藍 `--navy`（hue 260，來自 3J 標誌）；底色暖白 `--bg-page`、鼠尾草綠 `--bg-sage`
- 文字色 L 0.20–0.60（`--text-primary`／`--text-secondary` 或品牌色）
- 字級只用 `--text-xs`(18px) ～ `--text-3xl`(56px)，或 `clamp()` 下限用 token；**最小 18px 無例外**；正文 `--text-base` 24px、行高 1.6
- 標題字體 Noto Serif TC（Google Fonts），內文系統字體；首頁（`Base` 的 `look="home"`）全頁用 Noto Sans TC
- 不寫 inline `style=`

## 環境與上線

- 建置階段：預設全站 `noindex`＋robots 全擋、不載 GA；`PUBLIC_SITE_STAGE=production` 才開放收錄並載 GA。
- 站內連結一律用 `src/lib/url.ts` 的 `u('/path/')`，不要寫死 `href="/..."`（子路徑部署會斷，`pnpm verify` 的連結測試會擋）。
- **部署：GitHub Pages，正式網域 `https://3jwellness.com`**（canonical 指向根網域，`astro.config.mjs` 預設值；www 由 GitHub 轉到根網域）。`.github/workflows/deploy.yml` 在 push main 時以 `PUBLIC_SITE_STAGE=production` 跑 `pnpm verify` 再部署；檢查沒過就不部署。部署狀態：`gh run list -R kaikaikai268-wq/sanjie-yikang11 -w deploy`。
- Pages 設定（Source＝GitHub Actions、Custom domain＝`3jwellness.com`、Enforce HTTPS）在 repo 的 Settings → Pages，需 owner 權限。
- DNS 在 Porkbun（網域也在那註冊）：根網域 A 記錄指向 GitHub Pages 的 185.199.108–111.153、www CNAME 指向 `kaikaikai268-wq.github.io`；另有 email 轉寄（MX）與 GSC 驗證 TXT，改 DNS 時不要動到。現況：`dig +short A 3jwellness.com`、`dig +short TXT 3jwellness.com`。
- 上線或網址結構大改後跑 `pnpm seo submit` 提交 sitemap。GSC 驗證用 DNS TXT，不需要 `PUBLIC_GSC_TOKEN`。GA4 評估 ID 是 `src/lib/env.ts` 的預設值。
- GA4 事件（Base.astro）：`contact_click`（參數 `channel`：phone／email／facebook／instagram／line_venue／facebook_package）、`official_click`（參數 `product_id`）。改事件名或參數值會讓報表前後不連續。要在 GA4 報表用參數，先到 GA4「自訂定義」把 `channel`、`product_id` 註冊為事件範圍維度。

## 流量資料（GSC／GA4）

`pnpm seo` 需要的設定（本機放 `.env`，範本 `.env.example`；雲端 session 放環境變數）：

| 變數 | 說明 |
|---|---|
| `GSC_SITE` | Search Console 資源，預設 `sc-domain:3jwellness.com` |
| `GA_PROPERTY` | GA4 資源 ID，預設 `565563726`（純數字；評估 ID 是 `G-K1GS5Q1QEN`） |
| `PUBLIC_SITE_URL` | 預設 `https://3jwellness.com`，`pnpm seo index`／`submit` 讀線上 sitemap 用 |
| `GOOGLE_SA_EMAIL` | 本機：以 `gcloud auth login` 的使用者模擬此服務帳號，不下載金鑰 |
| `GOOGLE_SA_KEY_JSON` | 雲端 session：服務帳號 JSON 金鑰全文。只放在 claude.ai/code 的環境設定，不進版控 |

本站專用服務帳號：`analytics-reader@sanjie-3jwellness.iam.gserviceaccount.com`（GCP 專案 `sanjie-3jwellness`，已開 Search Console／Analytics Data／Analytics Admin／IAM Credentials API）。
- 本機：`.env` 設 `GOOGLE_SA_EMAIL` 為上述帳號，`gcloud auth login`（lightman.chang@gmail.com，已有 Token Creator）後即可，不用金鑰。
- 雲端 session：金鑰檔在建立者本機 `~/.config/sanjie-yikang11/sa-key.json`，全文貼到 claude.ai/code 環境變數 `GOOGLE_SA_KEY_JSON`。金鑰不進版控；換金鑰用 `gcloud iam service-accounts keys create/delete --iam-account <上述帳號>`。
- 權限：服務帳號在 GSC「設定 → 使用者和權限」加為「完整」使用者；GA4「管理 → 資源存取管理」加為檢視者。少了哪個，`pnpm seo` 會直接講。

雲端 Claude session（claude.ai/code）：`.claude/settings.json` 的 SessionStart hook 會跑 `scripts/cloud-setup.sh` 裝依賴。環境的網路設定要允許 `oauth2.googleapis.com`、`searchconsole.googleapis.com`、`analyticsdata.googleapis.com`，`pnpm seo` 才連得到。

分析流程：先 `pnpm seo search` 與 `pnpm seo ga` 看全貌，需要細切時用 `pnpm seo gsc '{"dimensions":["page","query"],"rowLimit":100}'` 這類自訂查詢。回報時貼原始輸出，結論另外寫。
