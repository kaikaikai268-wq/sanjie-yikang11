#!/usr/bin/env node
// 從樂地滋 Lodes 商店（LiteShop）匯入商品銷售頁：文字、桌機圖、手機圖，照商店頁的順序。
//
//   pnpm shop:import            # 匯入 src/data/shop.ts 裡全部的組合與單品
//   pnpm shop:import bundle-c1  # 只匯入指定 id
//
// 輸出：
//   src/data/shop-pages.json        每頁的段落、圖片與替代文字
//   public/media/shop/<id>/*.webp   商店頁的圖片（桌機 -d、手機 -m）
// 商店頁改版後重跑這支，再 `pnpm verify`。文字照商店原文，不在這裡加寫功效。
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { SHOP_BUNDLES, SHOP_SINGLES } from '../src/data/shop.ts';
import { parseHtml, pageBlocks, imageOnlyBlocks } from './lib/shop-page.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_JSON = path.join(ROOT, 'src/data/shop-pages.json');
const MEDIA = path.join(ROOT, 'public/media/shop');
const API = 'https://lodes.com.tw/go-api/products';
const UA = { 'user-agent': 'Mozilla/5.0 (3jwellness shop import)' };

const only = new Set(process.argv.slice(2));
const items = [...SHOP_BUNDLES, ...SHOP_SINGLES].filter((item) => !only.size || only.has(item.id));
const slugOf = (url) => new URL(url).pathname.split('/').pop();

const getJson = async (url) => {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
};

async function saveImage(src, file) {
  const url = src.startsWith('//') ? `https:${src}` : src;
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const meta = await sharp(buf).metadata();
  // 商店原圖多為 webp；其他格式轉成 webp，寬度上限 1440。
  const out = meta.format === 'webp' && (meta.width ?? 0) <= 1440 ? buf : await sharp(buf).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  await writeFile(file, out);
  const m = await sharp(out).metadata();
  return { width: m.width, height: m.height };
}

const existing = existsSync(OUT_JSON) ? JSON.parse(await readFile(OUT_JSON, 'utf-8')) : {};
const pages = { ...existing };

for (const item of items) {
  if (!item.url) { console.log(`略過 ${item.id}：沒有商店網址`); continue; }
  const slug = slugOf(item.url);
  const [{ product }, layout] = await Promise.all([getJson(`${API}/${slug}`), getJson(`${API}/${slug}/layout`)]);
  const detail = item.detail ?? 'full';
  const html = layout.map((el) => el.content_html_safe ?? '').join('');
  const blocks = detail !== 'full' ? [] : html ? pageBlocks(parseHtml(html)) : imageOnlyBlocks(layout, item.name);

  const dir = path.join(MEDIA, item.id);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  let n = 0;
  for (const block of blocks) for (const node of block.items) {
    if (node.t !== 'img') continue;
    n += 1;
    const base = String(n).padStart(2, '0');
    node.desktop = { src: `/media/shop/${item.id}/${base}-d.webp`, ...(await saveImage(node.desktop, path.join(dir, `${base}-d.webp`))) };
    if (node.mobile) node.mobile = { src: `/media/shop/${item.id}/${base}-m.webp`, ...(await saveImage(node.mobile, path.join(dir, `${base}-m.webp`))) };
  }
  const photo = typeof product.photo === 'string' ? product.photo : product.photo?.url;
  const cover = photo && detail !== 'none' ? { src: `/media/shop/${item.id}/cover.webp`, ...(await saveImage(photo, path.join(dir, 'cover.webp'))), alt: (product.photo_alt || item.name).trim() } : undefined;
  // 商店品名不存：本站一律用 shop.ts 的 name（商店品名可能含不宜轉載的字樣）。
  pages[item.id] = { source: `https://lodes.com.tw/products/${slug}`, ...(cover ? { cover } : {}), blocks };
  console.log(`${item.id}：${blocks.length} 段、${n} 組圖　${product.title}`);
}

const ordered = Object.fromEntries([...SHOP_BUNDLES, ...SHOP_SINGLES].filter((item) => pages[item.id]).map((item) => [item.id, pages[item.id]]));
await writeFile(OUT_JSON, `${JSON.stringify(ordered, null, 2)}\n`);
console.log(`已寫入 ${path.relative(ROOT, OUT_JSON)}`);
