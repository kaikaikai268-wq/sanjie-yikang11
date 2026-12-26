// 購物由樂地滋 Lodes 官方商店（LiteShop）承接：本站只負責選購說明與導流，不經手付款、出貨與發票。
// 網址與商品對應改這裡。價格、庫存、優惠以商店頁為準，不寫進本站。
// 商品說明只寫品名、份量、組合內容與贈品，不寫功效（食品廣告法規）。

/**
 * 本站是否連到樂地滋商店。false＝全站不放任何連往商店的連結（購買按鈕、線上購物、專區、合作夥伴官網），
 * 相關文字一併改用不需點擊的說法。2026-12-23 業主要求兩站先不互連；要恢復改成 true。
 */
export const STORE_LINKS: boolean = false;

/** 樂地滋分享碼：放進每個商店連結，讓商店後台辨識來自三傑益康的訂單。 */
export const SHOP_SHARE_CODE = '3j-20261202';

/** 三傑益康專區（樂地滋商店）。PUBLIC_SHOP_URL 有設定時以環境變數為準。 */
export const SHOP_DEFAULT_URL = `https://lodes.com.tw/collections/3j-wellness?menu_id=49770&share=${SHOP_SHARE_CODE}`;

export const SHOP_SELLER = { name: '樂地滋 Lodes', site: 'https://lodes.com.tw/' };

/** 商店單一商品頁（LiteShop 商品代碼），附分享碼。 */
const store = (slug: string) => `https://lodes.com.tw/products/${slug}?share=${SHOP_SHARE_CODE}`;

export interface ShopItem {
  id: string;           // 用於 GA4 shop_click 的 product_id 與 utm_content，建立後不要改
  name: string;
  contents: string[];   // 組合內容或規格
  gift?: string;
  brand?: string;
  url?: string;         // 商店的單一商品頁；未設定時導向三傑益康專區
  /**
   * 本站商品頁要從商店匯入多少（`pnpm shop:import`）：
   * full＝文字與全部圖片（預設）；cover＝只用主圖；none＝不放商店圖。
   * 商店頁含功效宣稱、還沒改版的商品設成 cover 或 none。
   */
  detail?: 'full' | 'cover' | 'none';
  /** 商店主圖不能用時的替代主圖（放在 public/media/shop-manual/，匯入不會覆蓋）。 */
  cover?: { src: string; width: number; height: number; alt: string };
}

export const SHOP_BUNDLES: ShopItem[] = [
  { id: 'bundle-c1', name: '好關犀＋鈣肽高', contents: ['好關犀 30 包', '一家人鈣肽高益生菌 30 包'], gift: '一家人鈣肽高益生菌 30 包', url: store('GjrkV27b2iTfSAE7S6VHBCiT') },
  { id: 'bundle-b2', name: '一家人益生菌＋極醇魚油', contents: ['一家人益生菌 30 包', '極醇魚油 60 粒'], gift: '陽明生醫維生素 D3 噴劑 20 mL', url: store('X7VxUqoDMr3FvHnxYq7NdKKH') },
  { id: 'bundle-b3', name: '視倍修＋極醇魚油', contents: ['視倍修 30 包', '極醇魚油 60 粒'], gift: '益口樂超益菌牙膏 120 g', url: store('oLycYQvn214cc5faoWUqSLTc') },
];

export const SHOP_SINGLES: ShopItem[] = [
  { id: 'yangming-probiotic-30', name: '一家人益生菌', contents: ['30 包'], brand: '陽明生醫', url: store('gfB5yL8fwpugdSGeNhTVhKAe') },
  { id: 'yangming-calcium-probiotic-30', name: '一家人鈣肽高益生菌', contents: ['30 包'], brand: '陽明生醫', url: store('VWRfWptaiquVAksAw6883Hbp') },
  { id: 'yangming-joint-30', name: '好關犀', contents: ['30 包'], brand: '陽明生醫', url: store('NjBDiGax5UhJdphsuWQ8yEBq') },
  { id: 'yangming-enzyme-60', name: '暢快有酵', contents: ['60 粒'], brand: '陽明生醫', url: store('31syQCTAR7WK4wbST4hbp4wD') },
  { id: 'yangming-vision-30', name: '視倍修', contents: ['30 包'], brand: '陽明生醫', url: store('J7aZjcYt7UFUV7n19SPKWzm3') },
  { id: 'yangming-d3-20ml', name: '陽明生醫維生素 D3 噴劑', contents: ['20 mL'], brand: '陽明生醫', url: store('XcGwsXzQzsHU1WV9F6Ntcw3g') },
  { id: 'yangming-toothpaste-120g', name: '益口樂超益菌牙膏', contents: ['120 g'], brand: '陽明生醫', url: store('pvvpWqsqHG9ZnXvhgxhcsuND') },
  { id: 'yangming-probiotic-ex-30', name: '一家人益生菌EX', contents: ['30 包'], brand: '陽明生醫', url: store('i7qhMdq2RQkGjMqs3wCmfPio') },
  { id: 'yangming-kids-probiotic-30', name: '一家人兒童益生菌', contents: ['30 包'], brand: '陽明生醫', url: store('6MAkUSti96SQJ4JTaZZwKbuq') },
  { id: 'yangming-night-30', name: '夜光孅子', contents: ['30 粒'], brand: '陽明生醫', url: store('tS2QEUtdgnDiWYCuo9bnyTaT') },
  { id: 'yangming-beauty-drink-10', name: '一家人玩美姬', contents: ['20 mL × 10 包'], brand: '陽明生醫', url: store('7TsfcjeLLkZp9UmK7V1Fs5mS') },
  { id: 'yangming-collagen-jelly-14', name: '極耀膠原凍', contents: ['14 包'], brand: '陽明生醫', url: store('HJYdsQkkPsN814MNxmKVyyUC') },
  // 樂地滋自家商品頁是舊版圖文（品名「護循環」等），商店改版前本站不轉載。
  // 明日益生菌－夜間好眠、還原 E 已下架（2026-12-07），含這兩款的 A1、B4 組合也一併下架；舊網址在 astro.config.mjs 轉到 /shop/。
  { id: 'lodes-fish-oil-60', name: '極醇魚油', contents: ['60 粒'], brand: '樂地滋', url: store('FishOil'), detail: 'cover' },
];
