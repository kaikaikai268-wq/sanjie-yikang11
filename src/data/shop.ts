// 購物由樂地滋 Lodes 官方商店（LiteShop）承接：本站只負責選購說明與導流，不經手付款、出貨與發票。
// 網址與商品對應改這裡。價格、庫存、優惠以商店頁為準，不寫進本站。
// 商品說明只寫品名、份量、組合內容與贈品，不寫功效（食品廣告法規）。

/** 三傑益康專區（樂地滋商店），含分享碼。PUBLIC_SHOP_URL 有設定時以環境變數為準。 */
export const SHOP_DEFAULT_URL = 'https://lodes.com.tw/collections/3j-wellness?menu_id=49770&share=3j-20261202';

export const SHOP_SELLER = { name: '樂地滋 Lodes', site: 'https://lodes.com.tw/' };

export interface ShopItem {
  id: string;           // 用於 GA4 shop_click 的 product_id 與 utm_content，建立後不要改
  name: string;
  contents: string[];   // 組合內容或規格
  gift?: string;
  brand?: string;
  url?: string;         // 商店的單一商品頁；未設定時導向三傑益康專區
}

export const SHOP_BUNDLES: ShopItem[] = [
  { id: 'bundle-c1', name: '好關犀＋鈣肽高組合', contents: ['好關犀 30 包', '一家人鈣肽高益生菌 30 包'], gift: '陽明維生素 D3 20 mL' },
  { id: 'bundle-b2', name: '一家人益生菌＋極醇魚油組合', contents: ['一家人益生菌 30 包', '極醇魚油 60 粒'], gift: '陽明維生素 D3 20 mL' },
  { id: 'bundle-b4', name: '暢快有酵＋夜間好眠組合', contents: ['暢快有酵 60 粒', '夜間好眠 Night 30 粒'], gift: '益口樂超益菌牙膏 120 g' },
  { id: 'bundle-b3', name: '視倍修＋極醇魚油組合', contents: ['視倍修 30 包', '極醇魚油 60 粒'], gift: '益口樂超益菌牙膏 120 g' },
  { id: 'bundle-a1', name: '一家人益生菌＋暢快有酵組合', contents: ['一家人益生菌 30 包', '暢快有酵 60 粒'], gift: '夜間好眠 Night 30 粒' },
];
