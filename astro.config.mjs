// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeContent from './scripts/lib/rehype-content.mjs';
import { unified } from '@astrojs/markdown-remark';

// 正式網域。canonical、sitemap、OG 都跟著它；www 也掛同一份內容，canonical 一律指向根網域。
const SITE = process.env.PUBLIC_SITE_URL || 'https://3jwellness.com';

// 子路徑：GitHub Pages 專案站用 /sanjie-yikang11，正式網域不設。站內連結一律經過 src/lib/url.ts 的 u()。
const BASE = process.env.PUBLIC_BASE_PATH || undefined;

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // 下架商品的舊網址轉到產品總覽，避免搜尋結果點進來 404。
  // 目的地不會自動加 base，子路徑部署時要自己補。
  // 初版網站的「商品資訊」「合作資訊」「活動與資源」頁已撤下，舊網址轉到現在對應的頁面。
  redirects: {
    ...Object.fromEntries(['lodes-night-30', 'bundle-a1', 'bundle-b4', 'yangming-probiotic-ex-30', 'yangming-kids-probiotic-30', 'yangming-night-30', 'yangming-beauty-drink-10', 'yangming-collagen-jelly-14'].map((id) => [`/shop/${id}/`, `${BASE || ''}/shop/`])),
    '/products/': `${BASE || ''}/shop/`,
    '/partners/': `${BASE || ''}/about/`,
    '/resources/': `${BASE || ''}/events/`,
  },
  markdown: { processor: unified({ rehypePlugins: [[rehypeContent, { base: BASE || '' }]] }) },
  integrations: [sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/404') })],
});
