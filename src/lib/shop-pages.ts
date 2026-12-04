// 商品銷售頁資料（`pnpm shop:import` 從樂地滋商店匯入，存在 src/data/shop-pages.json）。
import data from '../data/shop-pages.json';
import { SHOP_BUNDLES, SHOP_SINGLES, type ShopItem } from '../data/shop';

export interface ShopImage { src: string; width: number; height: number }
export type ShopNode =
  | { t: 'img'; desktop: ShopImage; mobile?: ShopImage; alt: string }
  | { t: 'eyebrow' | 'h2' | 'h3' | 'p'; text: string }
  | { t: 'cards'; items: { title: string; body: string[] }[] };
export interface ShopBlock { tone: 'intro' | 'note' | 'default'; label: string; items: ShopNode[] }
export interface ShopPage { source: string; cover?: ShopImage & { alt: string }; blocks: ShopBlock[] }

const pages = data as unknown as Record<string, ShopPage>;

export type ShopKind = 'bundle' | 'single';
export interface ShopEntry { item: ShopItem; kind: ShopKind; page?: ShopPage }

// 商店主圖不能用（detail: 'none'）時，用 shop.ts 的替代主圖（由本站自製的合規圖裁切）。
const withCover = (item: ShopItem): ShopPage | undefined => {
  const page = pages[item.id];
  if (page?.cover || !item.cover) return page;
  return { source: page?.source ?? '', blocks: page?.blocks ?? [], cover: item.cover };
};

export const SHOP_ENTRIES: ShopEntry[] = [
  ...SHOP_BUNDLES.map((item) => ({ item, kind: 'bundle' as const, page: withCover(item) })),
  ...SHOP_SINGLES.map((item) => ({ item, kind: 'single' as const, page: withCover(item) })),
];

export const shopPage = (id: string): ShopPage | undefined => pages[id];
