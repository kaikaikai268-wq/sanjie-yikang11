// shop_click 報表的純計算：把 GA4 的 linkUrl／pagePath 列整理成「哪個商品」「從哪一頁」。
// 商品識別取自導流網址的 utm_content（shop-<id>／product-<id>／文章 slug）；沒有 utm_content 的是頁尾等全站入口。

/** 由導流網址推回本站的商品或入口識別。 */
export function shopItemFromUrl(linkUrl) {
  let url;
  try { url = new URL(linkUrl); } catch { return '(無法解析的網址)'; }
  const content = url.searchParams.get('utm_content');
  if (!content) return '(全站入口)';
  if (content === 'shop-page') return '(選購頁：三傑益康專區)';
  return content.replace(/^shop-/, '');
}

/** rows: [{ linkUrl, pagePath, count }] → 依商品、依來源頁加總，由多到少排序。 */
export function summarizeShopClicks(rows) {
  const byItem = new Map();
  const byPage = new Map();
  let total = 0;
  for (const { linkUrl, pagePath, count } of rows) {
    const n = Number(count) || 0;
    if (!n) continue;
    total += n;
    const item = shopItemFromUrl(linkUrl);
    byItem.set(item, (byItem.get(item) ?? 0) + n);
    byPage.set(pagePath || '(未知頁面)', (byPage.get(pagePath || '(未知頁面)') ?? 0) + n);
  }
  const sorted = (map) => [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return { total, byItem: sorted(byItem), byPage: sorted(byPage) };
}
