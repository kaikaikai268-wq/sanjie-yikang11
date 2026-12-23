// 檢查建置產出（先跑 pnpm build；pnpm verify 會照順序跑）。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE_LINKS } from '../src/data/shop.ts';

const DIST = path.resolve(fileURLToPath(import.meta.url), '..', '..', 'dist');
const PRODUCTION = process.env.PUBLIC_SITE_STAGE === 'production';
const BASE = (process.env.PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p); else if (e.name.endsWith('.html')) yield p;
  }
}
async function* walkAll(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walkAll(p); else if (/\.(html|xml|txt|json|js)$/.test(e.name)) yield p;
  }
}
const pages = async () => { const out = []; for await (const f of walk(DIST)) out.push(f); return out; };
const exists = (p) => stat(p).then(() => true, () => false);

test('站內連結都指到存在的檔案', async () => {
  const bad = [];
  for (const f of await pages()) {
    const html = await readFile(f, 'utf-8');
    for (const m of html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)) {
      if (BASE && !m[1].startsWith(`${BASE}/`)) { bad.push(`${path.relative(DIST, f)} → ${m[1]}（沒帶子路徑 ${BASE}）`); continue; }
      const u = decodeURI(m[1]).slice(BASE.length);
      const target = path.join(DIST, u.endsWith('/') ? `${u}index.html` : u);
      if (!(await exists(target))) bad.push(`${path.relative(DIST, f)} → ${u}`);
    }
  }
  assert.deepEqual([...new Set(bad)], []);
});

test('每頁剛好一個 h1、有 title、有 description、img 都有 alt', async () => {
  const bad = [];
  for (const f of await pages()) {
    const html = await readFile(f, 'utf-8');
    const name = path.relative(DIST, f);
    if (/<meta\s+http-equiv="refresh"/i.test(html)) continue; // astro.config.mjs redirects 產生的轉址頁
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) bad.push(`${name}：h1 數量不是 1`);
    if (!/<title>[^<]+<\/title>/.test(html)) bad.push(`${name}：缺 title`);
    if (!/<meta name="description" content="[^"]+"/.test(html)) bad.push(`${name}：缺 description`);
    for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt(=|[\s>])/.test(m[0])) bad.push(`${name}：img 缺 alt`);
  }
  assert.deepEqual(bad, []);
});

test('頁面文字沒有露出 Markdown 粗體符號', async () => {
  const bad = [];
  for (const f of await pages()) {
    const text = (await readFile(f, 'utf-8')).replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '');
    if (text.includes('**')) bad.push(path.relative(DIST, f));
  }
  assert.deepEqual(bad, [], '粗體內的中文標點要移到 ** 外面');
});

test('收錄設定跟建置階段一致', async () => {
  const home = await readFile(path.join(DIST, 'index.html'), 'utf-8');
  const robots = await readFile(path.join(DIST, 'robots.txt'), 'utf-8');
  if (PRODUCTION) {
    assert.ok(!home.includes('noindex'), '正式建置不該有 noindex');
    assert.match(robots, /Allow: \//);
  } else {
    assert.ok(home.includes('noindex'), '非正式建置要 noindex');
    assert.match(robots, /Disallow: \//);
    assert.ok(!home.includes('googletagmanager'), '非正式建置不載 GA');
  }
});

test('公開頁面不再帶出示範場地、場地報價與商品頁', async () => {
  // 電話、Email、Instagram 與特約健康顧問羅揚，業主 2026-12-04 確認為正式資料（src/data/site.ts），不再列為示範資料。
  const retired = ['030hzbid', '知域國際', '42,500', '/products/probiotic/'];
  for (const file of await pages()) {
    const html = await readFile(file, 'utf8');
    for (const value of retired) assert.ok(!html.includes(value), `${path.relative(DIST, file)} 洩出示範資訊：${value}`);
  }
  // 初版的空頁已撤下，舊網址只剩轉址頁。
  for (const [route, target] of [['products', 'shop'], ['partners', 'about'], ['resources', 'events']]) {
    const html = await readFile(path.join(DIST, route, 'index.html'), 'utf8');
    assert.match(html, /http-equiv="refresh"/, `${route} 要轉址`);
    assert.ok(html.includes(`/${target}/`), `${route} 要轉到 /${target}/`);
    assert.doesNotMatch(html, /暫未公開/, `${route} 不再顯示空頁`);
  }
  assert.equal(await exists(path.join(DIST, 'products/probiotic/index.html')), false);
  assert.doesNotMatch(await readFile(path.join(DIST, 'contact/index.html'), 'utf8'), /noindex/, '聯絡資料已正式，聯絡頁要收錄');
});

test('商店連結關閉時（STORE_LINKS = false），產物沒有任何連往樂地滋的網址', { skip: STORE_LINKS && '商店連結目前開啟' }, async () => {
  const bad = [];
  for await (const e of walkAll(DIST)) if (/lodes\.com\.tw|data-ga-shop=/i.test(await readFile(e, 'utf-8'))) bad.push(path.relative(DIST, e));
  assert.deepEqual(bad, []);
});
