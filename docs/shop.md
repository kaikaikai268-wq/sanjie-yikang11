# 購物導流與成效

本站不經手交易。選購由樂地滋 Lodes 官方商店（LiteShop，`lodes.com.tw`）承接。本站有選購總覽 `/shop/` 和每個組合、單品的商品頁 `/shop/<id>/`，內容照商店的銷售頁，購買按鈕連到商店結帳。

## 改哪裡

| 要改 | 位置 |
|---|---|
| 三傑益康專區網址、分享碼 | `src/data/shop.ts` 的 `SHOP_DEFAULT_URL`、`SHOP_SHARE_CODE`；repository variable `PUBLIC_SHOP_URL` 有值時以它為準 |
| 組合與單品（品名、內容、贈品、商店商品代碼） | `src/data/shop.ts` 的 `SHOP_BUNDLES`、`SHOP_SINGLES` |
| 商品列表 | `src/pages/shop/index.astro`；商品卡是 `src/components/ShopCard.astro`，圖用去背包裝，見 `docs/home-photos.md` |
| 商品頁版面 | `src/pages/shop/[id].astro`、`src/components/ShopBlocks.astro` |
| 商品頁內容（文字、桌機圖、手機圖） | 跑 `pnpm shop:import` 從商店重新匯入，產生 `src/data/shop-pages.json` 與 `public/media/shop/<id>/`；不要手改 |
| 導覽列、頁首「線上購物」按鈕、頁尾結帳連結 | `src/layouts/Base.astro` |

## 商店連結開關

`src/data/shop.ts` 的 `STORE_LINKS`：`false` 時全站不放連往樂地滋的連結（購買按鈕、頁首與頁尾「線上購物」、專區入口、常見問題與合作夥伴的商店連結），文字仍寫明由樂地滋官方商店販售。`test/dist.test.mjs` 會檢查產物沒有漏掉的連結。要恢復改成 `true`。

## 商品頁內容從商店匯入

商店改了銷售頁（換圖、改文字、加段落）後：

1. 執行 `pnpm shop:import`（全部）或 `pnpm shop:import bundle-c1`（指定 id）。
2. 執行 `pnpm verify`，確認後推上 main。

匯入的作法：
- 讀商店公開的商品資料與版面（`lodes.com.tw/go-api/products/<代碼>` 與 `/layout`），照原本順序取出標題、段落、卡片和圖片。
- 商店的 inline style 不帶過來，版面用本站樣式。
- 圖片下載到本站：桌機圖 `NN-d.webp`、手機圖 `NN-m.webp`，手機寬度（767px 以下）自動換圖。
- 商店品名不帶過來，本站一律用 `shop.ts` 的 `name`。
- `shop.ts` 的 `detail` 控制匯入範圍：`full` 全部（預設）、`cover` 只用主圖、`none` 不放商店圖。商店頁含功效宣稱、還沒改版的商品不要設 `full`。目前極醇魚油是 `cover`（商店品名「護循環」），夜間好眠 Night 是 `none`（主圖與內頁有「幫助入睡」）。
- 商店主圖不能用時，`shop.ts` 的 `cover` 指定替代主圖，檔案放 `public/media/shop-manual/`（匯入不會覆蓋）。夜間好眠的替代主圖是從本站 B4 組合圖裁出的包裝。

## 規則

- 不寫價格：價格、庫存、優惠以商店頁為準。
- 不寫功效：本站自己寫的文字只寫品名、份量、組合內容與贈品。匯入的商店文字照原文，所以商店銷售頁改版時，要先確認沒有功效宣稱再匯入。
- 商品的 `id` 會進 GA4 報表，建立後不要改。
- 商店下架或換商品代碼時，要同步改 `shop.ts`。可以用 `curl -sI https://lodes.com.tw/products/<代碼>` 確認網址還能開。

## 連結帶了什麼

每個導流連結都有：
- 分享碼 `share=3j-20261202`，讓樂地滋後台辨識訂單來自三傑。
- `utm_source=3jwellness`、`utm_medium=content`、`utm_campaign=content-library`。
- `utm_content`：產品頁、首頁商品卡與商品頁是 `shop-<商品 id>`，產品頁的專區入口是 `shop-page`，首頁專區按鈕是 `home`，文章是文章 slug；頁首與頁尾沒有這個參數。

點擊時送 GA4 事件 `shop_click`，參數有：
- `product_id`
- `placement`：`header`（頁首「線上購物」）、`home`（首頁專區按鈕）、`home-bundle`（首頁組合卡）、`shop-hero`、`shop-bundle`、`shop-single`、`shop-detail`（商品頁上方）、`shop-detail-bottom`（商品頁下方）、`shop-detail-bar`（手機版商品頁底部固定購買列）、`shop-detail-more`（沒有匯入內容時的商店連結）、`footer`、`article-products`、`product-detail`
- `link_domain`
- `link_url`（2026-12-03 起）
- `article_slug`

## 每月看成效

1. **三傑官網的點擊數**：執行 `pnpm seo shop --days 30`，列出依商品、依來源頁的導流點擊。
   - 只依 GA4 內建維度 `linkUrl`、`pagePath`，不需要先註冊自訂維度。
   - 要用 `placement` 細分，需先在 GA4「管理 → 自訂定義」把 `placement`、`product_id` 註冊為事件範圍維度（要 GA4 管理權限）。
2. **實際訂單**：到樂地滋 LiteShop 後台查。
   - 用分享碼 `3j-20261202` 或來源 `utm_source=3jwellness` 篩選訂單。
   - 或在樂地滋自己的 GA4 看來源／媒介 `3jwellness / content` 的轉換。
3. **兩邊分開記錄**：點擊數和訂單數的分母不同，不能直接相除當成轉換率。

訂單、營收屬於樂地滋商店的資料，本站的報表只代表「前往購物的點擊」。
