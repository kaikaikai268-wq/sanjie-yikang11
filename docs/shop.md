# 購物導流與成效

本站不經手交易。選購由樂地滋 Lodes 官方商店（LiteShop，`lodes.com.tw`）承接，本站只提供選購說明頁 `/shop/` 和導流連結。

## 改哪裡

| 要改 | 位置 |
|---|---|
| 三傑益康專區網址、分享碼 | `src/data/shop.ts` 的 `SHOP_DEFAULT_URL`、`SHOP_SHARE_CODE`；repository variable `PUBLIC_SHOP_URL` 有值時以它為準 |
| 組合與單品（品名、內容、贈品、商店商品代碼） | `src/data/shop.ts` 的 `SHOP_BUNDLES`、`SHOP_SINGLES` |
| 選購頁版面與須知 | `src/pages/shop.astro` |
| 導覽列、手機版上方「選購」、頁尾結帳連結 | `src/layouts/Base.astro` |

規則：
- 不寫價格：價格、庫存、優惠以商店頁為準。
- 不寫功效：只寫品名、份量、組合內容與贈品。
- 商品的 `id` 會進 GA4 報表，建立後不要改。
- 商店下架或換商品代碼時，要同步改 `shop.ts`。可以用 `curl -sI https://lodes.com.tw/products/<代碼>` 確認網址還能開。

## 連結帶了什麼

每個導流連結都有：
- 分享碼 `share=3j-20261202`，讓樂地滋後台辨識訂單來自三傑。
- `utm_source=3jwellness`、`utm_medium=content`、`utm_campaign=content-library`。
- `utm_content`：選購頁是 `shop-<商品 id>` 或 `shop-page`，文章是文章 slug；頁尾沒有這個參數。

點擊時送 GA4 事件 `shop_click`，參數有：
- `product_id`
- `placement`：`shop-hero`、`shop-bundle`、`shop-single`、`footer`、`article-products`、`product-detail`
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
