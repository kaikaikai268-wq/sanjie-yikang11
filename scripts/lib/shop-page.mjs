// 把樂地滋商店頁（LiteShop 版面 HTML）轉成本站可渲染的段落資料。
// 商店頁的 HTML 由我們自己產生、結構固定：section 內是標題、段落、<picture>（桌機 img＋手機 source）、卡片 div。
// 這裡只取內容，丟掉商店的 inline style，版面交給本站樣式。

const VOID = new Set(['img', 'source', 'br', 'hr', 'meta', 'input', 'wbr']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  return ENTITIES[e.toLowerCase()] ?? m;
});

/** 最小 HTML 解析：回傳 { tag:'#root', children }。 */
export function parseHtml(html) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9]+)\s*>|<([a-zA-Z0-9]+)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/g;
  for (const m of html.matchAll(re)) {
    const top = stack.at(-1);
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      const i = stack.findLastIndex((n) => n.tag === tag);
      if (i > 0) stack.length = i;
    } else if (m[2]) {
      const tag = m[2].toLowerCase();
      const attrs = {};
      for (const a of (m[3] ?? '').matchAll(/([^\s=>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? '');
      const node = { tag, attrs, children: [] };
      top.children.push(node);
      if (!VOID.has(tag) && !m[4]) stack.push(node);
    } else if (m[5]) {
      top.children.push({ text: decode(m[5]) });
    }
  }
  return root;
}

const elements = (node) => node.children.filter((c) => c.tag);
export const textOf = (node) => (node.text ?? node.children.map(textOf).join('')).replace(/\s+/g, ' ').trim();
const find = (node, pred) => {
  for (const c of node.children ?? []) {
    if (c.tag && pred(c)) return c;
    const hit = c.tag && find(c, pred);
    if (hit) return hit;
  }
  return undefined;
};

function image(node) {
  const img = node.tag === 'img' ? node : find(node, (c) => c.tag === 'img');
  if (!img?.attrs.src) return undefined;
  const source = node.tag === 'picture' ? elements(node).find((c) => c.tag === 'source' && /max-width/.test(c.attrs.media ?? '')) : undefined;
  const mobile = source?.attrs.srcset?.split(/\s+/)[0];
  return { t: 'img', desktop: img.attrs.src, ...(mobile ? { mobile } : {}), alt: (img.attrs.alt ?? '').trim() };
}

const isCard = (n) => n.tag === 'div' && elements(n).some((c) => c.tag === 'h3');

function collect(node, out) {
  const kids = elements(node);
  kids.forEach((c, i) => {
    const next = kids[i + 1];
    switch (c.tag) {
      case 'h1': case 'h2': out.push({ t: 'h2', text: textOf(c) }); break;
      case 'h3': case 'h4': out.push({ t: 'h3', text: textOf(c) }); break;
      case 'p': {
        const text = textOf(c);
        if (text) out.push({ t: next?.tag === 'h2' || next?.tag === 'h1' ? 'eyebrow' : 'p', text });
        break;
      }
      case 'picture': case 'img': { const im = image(c); if (im) out.push(im); break; }
      case 'figure': {
        const im = image(c);
        if (im) out.push(im);
        const cap = find(c, (x) => x.tag === 'figcaption');
        if (cap && textOf(cap)) out.push({ t: 'p', text: textOf(cap) });
        break;
      }
      case 'a': break; // 「回到購買區」之類的商店內部錨點，由本站購買按鈕取代
      case 'div': case 'section': {
        const inner = elements(c);
        if (inner.length >= 2 && inner.every(isCard)) {
          out.push({ t: 'cards', items: inner.map((card) => ({ title: textOf(elements(card).find((x) => x.tag === 'h3')), body: elements(card).filter((x) => x.tag === 'p').map(textOf).filter(Boolean) })) });
        } else collect(c, out);
        break;
      }
      default: { const text = textOf(c); if (text) out.push({ t: 'p', text }); }
    }
  });
  return out;
}

const toneOf = (attrs) => {
  if (attrs['data-sales-stage'] === 'intro') return 'intro';
  if ('data-usage-note' in attrs || 'data-singles-caution' in attrs || 'data-singles-ingredients' in attrs) return 'note';
  return 'default';
};

/** 商店版面 HTML → 段落陣列 [{ tone, label, items }]。 */
export function pageBlocks(root) {
  let top = elements(root);
  while (top.length === 1 && top[0].tag === 'div' && elements(top[0]).some((c) => c.tag === 'section')) top = elements(top[0]);
  const blocks = [];
  for (const node of top) {
    const items = node.tag === 'section' || node.tag === 'div' ? collect(node, []) : collect({ children: [node] }, []);
    if (items.length) blocks.push({ tone: toneOf(node.attrs ?? {}), label: node.attrs?.['aria-label'] ?? '', items });
  }
  return blocks;
}

/** 只有圖片的商店頁（版面元素是 image）→ 單一段落。 */
export function imageOnlyBlocks(layout, name) {
  const items = layout.filter((el) => el.photo_url?.desktop).map((el, i) => ({
    t: 'img', desktop: el.photo_url.desktop, ...(el.photo_url.mobile ? { mobile: el.photo_url.mobile } : {}), alt: `${name}商品介紹圖 ${i + 1}`,
  }));
  return items.length ? [{ tone: 'default', label: '', items }] : [];
}
