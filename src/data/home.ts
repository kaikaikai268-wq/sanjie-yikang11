// 首頁商品旋轉台的順序與背後大字。商品名稱讀 shop.ts，包裝圖與底色見 docs/home-photos.md。
import type { ImageMetadata } from 'astro';
import { SHOP_SINGLES } from './shop';
import { packOf, shortName } from '../lib/packs';

/** 大字是品名的簡稱，超過 4 個字會太小。 */
const STAGE: { id: string; word: string }[] = [
  { id: 'yangming-probiotic-30', word: '益生菌' },
  { id: 'yangming-joint-30', word: '好關犀' },
  { id: 'yangming-calcium-probiotic-30', word: '鈣肽高' },
  { id: 'yangming-enzyme-60', word: '暢快有酵' },
  { id: 'yangming-vision-30', word: '視倍修' },
  { id: 'yangming-d3-20ml', word: 'D3' },
  { id: 'yangming-toothpaste-120g', word: '益口樂' },
  { id: 'lodes-fish-oil-60', word: '極醇魚油' },
];

export interface StageProduct { id: string; name: string; word: string; pack: ImageMetadata }
export const STAGE_PRODUCTS: StageProduct[] = STAGE.map(({ id, word }) => {
  const item = SHOP_SINGLES.find((single) => single.id === id);
  if (!item) throw new Error(`首頁旋轉台的商品不在 shop.ts：${id}`);
  return { id, name: shortName(item), word, pack: packOf(id) };
});
/** 只放在商品列表、不上首頁旋轉台的單品。 */
const LIST_ONLY = ['yangming-probiotic-ex-30', 'yangming-kids-probiotic-30', 'yangming-night-30', 'yangming-beauty-drink-10', 'yangming-collagen-jelly-14'];
const missing = SHOP_SINGLES.filter((single) => !LIST_ONLY.includes(single.id) && !STAGE.some(({ id }) => id === single.id));
if (missing.length) throw new Error(`首頁旋轉台少了商品：${missing.map(({ id }) => id).join('、')}（加到 src/data/home.ts 的 STAGE，或只放列表的 LIST_ONLY）`);
