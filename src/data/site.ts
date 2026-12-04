// 正式品牌與聯絡資料由業主另行提供；不沿用示範電話、人物與服務資料。
export const SITE = {
  name: '三傑益康',
  description: '三傑益康 3J：專業、陪伴、享受。介紹三傑益康的品牌理念與合作商品，並整理有資料來源的健康知識；選購由樂地滋 Lodes 官方商店承接。',
  tagline: '專業・陪伴・享受',
};

// 品牌理念 3J：專業、陪伴、享受（業主 2026-12-04 確認）。英文字由網站提案，業主改定後只改這裡。
// 說明文字只寫網站上做得到、看得到的事；品牌故事、團隊、講座等資料由業主補交後再加。
export interface BrandValue { zh: string; en: string; summary: string; detail: string; link: { label: string; href: string } }
export const BRAND_VALUES: BrandValue[] = [
  {
    zh: '專業', en: 'Professional',
    summary: '先把商品看清楚，再決定要不要買。',
    detail: '每款商品都列出品牌、內容物與規格，商品頁附上原廠的成分與營養標示。健康知識文章列出資料來源，方便回查。',
    link: { label: '看商品介紹', href: '/shop/' },
  },
  {
    zh: '陪伴', en: 'Companion',
    summary: '從日常的問題開始，一起把保養弄明白。',
    detail: '從三餐、標示到補充品的選擇，整理成好讀的健康知識；正在服藥、懷孕或有健康疑問時，提醒先問醫師或藥師。',
    link: { label: '讀健康知識', href: '/articles/' },
  },
  {
    zh: '享受', en: 'Enjoy',
    summary: '讓保養成為日常裡輕鬆的一部分。',
    detail: '粉包、膠囊、噴劑與牙膏，依自己的習慣挑選單品或組合；下單、付款與出貨交給樂地滋官方商店。',
    link: { label: '看組合與單品', href: '/shop/' },
  },
];
export interface ContactChannel { label: string; href: string; ga: string }
export const CONTACT: ContactChannel[] = [];
