import test from 'node:test';
import assert from 'node:assert/strict';
import { shopItemFromUrl, summarizeShopClicks } from '../scripts/lib/shop-report.mjs';

const link = (content) => `https://lodes.com.tw/products/x?share=3j&utm_source=3jwellness${content ? `&utm_content=${content}` : ''}`;

test('導流網址的 utm_content 推回商品或入口', () => {
  assert.equal(shopItemFromUrl(link('shop-bundle-c1')), 'bundle-c1');
  assert.equal(shopItemFromUrl(link('shop-page')), '(選購頁：三傑益康專區)');
  assert.equal(shopItemFromUrl(link('')), '(全站入口)');
  assert.equal(shopItemFromUrl(link('probiotic-guide')), 'probiotic-guide');
  assert.equal(shopItemFromUrl('not a url'), '(無法解析的網址)');
});

test('依商品與來源頁加總並由多到少排序，忽略零筆', () => {
  const report = summarizeShopClicks([
    { linkUrl: link('shop-bundle-c1'), pagePath: '/shop/', count: '3' },
    { linkUrl: link('shop-bundle-c1'), pagePath: '/articles/a/', count: '2' },
    { linkUrl: link('shop-yangming-joint-30'), pagePath: '/shop/', count: '4' },
    { linkUrl: link(''), pagePath: '/', count: '0' },
  ]);
  assert.equal(report.total, 9);
  assert.deepEqual(report.byItem, [['bundle-c1', 5], ['yangming-joint-30', 4]]);
  assert.deepEqual(report.byPage, [['/shop/', 7], ['/articles/a/', 2]]);
});
