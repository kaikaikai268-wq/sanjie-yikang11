// 去背包裝圖：首頁旋轉台、首頁組合、商品列表共用。圖檔做法見 docs/home-photos.md。
// 每個商品的底色在 src/styles/site.css 的 [data-tint='<商品 id>']。
import type { ImageMetadata } from 'astro';
import { SHOP_SINGLES, type ShopItem } from '../data/shop';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/published-site/home/packs/*.webp', { eager: true });
export const packOf = (id: string): ImageMetadata => {
  const found = files[`../assets/published-site/home/packs/${id}.webp`];
  if (!found) throw new Error(`缺去背包裝圖：packs/${id}.webp（做法見 docs/home-photos.md）`);
  return found.default;
};

/** 品名裡的品牌名拿掉（陽明生醫維生素 D3 噴劑 → 維生素 D3 噴劑）。 */
export const shortName = (item: ShopItem) => (item.brand && item.name.startsWith(item.brand) ? item.name.slice(item.brand.length) : item.name);

export interface Pack { id: string; label: string; gift: boolean; image: ImageMetadata }
/** 一個商品要擺出的包裝：單品一個；多件的照內容與贈品（「好關犀 30 包」）逐一對到單品。 */
export function packsOf(item: ShopItem): Pack[] {
  if (SHOP_SINGLES.some(({ id }) => id === item.id)) return [{ id: item.id, label: item.name, gift: false, image: packOf(item.id) }];
  const lines = [...item.contents.map((label) => ({ label, gift: false })), ...(item.gift ? [{ label: item.gift, gift: true }] : [])];
  return lines.map(({ label, gift }) => {
    const single = SHOP_SINGLES.find(({ name }) => label.startsWith(name));
    if (!single) throw new Error(`「${item.name}」的內容對不到單品：${label}`);
    return { id: single.id, label, gift, image: packOf(single.id) };
  });
}
