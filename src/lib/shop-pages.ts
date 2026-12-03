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

export const SHOP_ENTRIES: ShopEntry[] = [
  ...SHOP_BUNDLES.map((item) => ({ item, kind: 'bundle' as const, page: pages[item.id] })),
  ...SHOP_SINGLES.map((item) => ({ item, kind: 'single' as const, page: pages[item.id] })),
];

export const shopPage = (id: string): ShopPage | undefined => pages[id];
