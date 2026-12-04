// 品牌、聯絡、講座資料（業主 2026-12-04 提供或確認；來源：業主口述、3J南陽 LINE 群組、初版網站）。
// 統一編號尚未核發，取得前不寫；公司設立登記完成前只寫品牌名「三傑益康生技」，不寫「股份有限公司」。
export const SITE = {
  name: '三傑益康',
  description: '三傑益康 3J：專業、陪伴、享受。一群想幫助人得到健康的夥伴，挑選日常保養商品、舉辦健康講座，並整理有資料來源的健康知識。',
  tagline: '專業・陪伴・享受',
};

// 品牌理念 3J：專業、陪伴、享受（業主 2026-12-04 確認）。
// 3J 是三個 J 開頭的英文字，業主確認前 en 留空，網站不顯示英文。
// photo 對應 src/lib/brand-photos.ts；icon 對應 src/components/Icon.astro。
export interface BrandValue { zh: string; en?: string; icon: 'shield' | 'users' | 'smile'; photo: 'professional' | 'companion' | 'enjoy'; summary: string; detail: string; link: { label: string; href: string } }
export const BRAND_VALUES: BrandValue[] = [
  {
    zh: '專業', en: 'Judicious', icon: 'shield', photo: 'professional',
    summary: '先把商品看清楚，再決定要不要買。',
    detail: '每款商品都列出品牌、內容物與規格，商品頁附上原廠的成分與營養標示。健康知識文章列出資料來源，方便回查。',
    link: { label: '看商品介紹', href: '/shop/' },
  },
  {
    zh: '陪伴', en: 'Journey', icon: 'users', photo: 'companion',
    summary: '從日常的問題開始，一起把保養弄明白。',
    detail: '透過健康講座與健康知識，陪你把三餐、標示與補充品的選擇弄清楚；正在服藥、懷孕或有健康疑問時，提醒先問醫師或藥師。',
    link: { label: '看講座活動', href: '/events/' },
  },
  {
    zh: '享受', en: 'Joy', icon: 'smile', photo: 'enjoy',
    summary: '讓保養成為日常裡輕鬆的一部分。',
    detail: '粉包、膠囊、噴劑與牙膏，依自己的習慣挑選單品或組合；下單、付款與出貨交給樂地滋官方商店。',
    link: { label: '看組合與單品', href: '/shop/' },
  },
];

// 品牌故事：業主 2026-12-04 口述，不寫個人姓名。
export const BRAND_STORY: string[] = [
  '三傑益康是一群年輕人一起成立的品牌。我們原本各自在不同的領域做公益、幫助別人，也一直把「幫助人」當成自己的志願。',
  '因為一場場應援與聚會，我們認識了彼此，發現大家想做的事其實很像。後來有機會更深入接觸健康這個領域，我們越來越確定：在這個時代，幫助人得到健康，是一件非常有價值的事。',
  '於是我們決定一起投入，成立三傑益康。3J 就是這樣開始的：用專業把關每一個選擇，用陪伴走過每一段保養的日子，也讓健康成為可以享受的生活。',
];

// 團隊：不列個人姓名與職稱（業主 2026-12-04 指示）。
export const TEAM_INTRO = '三傑益康的夥伴來自行銷、業務、營運與健康內容等不同背景，因為同樣想幫助人而走在一起。我們一起挑選商品、舉辦健康講座、經營社群，也和陽明生醫、樂地滋合作，把日常保養帶到更多人身邊。';

// 特約健康顧問：沿用初版網站內容（業主本人）。只介紹健康知識與講座，不放在商品頁、不寫推薦商品。
export const ADVISOR = {
  name: '羅揚',
  role: '特約健康顧問',
  credentials: '牙醫醫學士｜APPI News 總編輯',
  bio: '長期關注保健食品、營養補充與健康識讀，以簡單易懂的方式，分享有研究依據的健康資訊。在三傑益康負責健康知識內容，也擔任健康講座的講師。',
  areas: ['預防醫學與保健食品議題', '營養補充品與健康產業觀察', '血液檢查與常見健康指標解讀', '健康識讀與大眾衛教', '熟齡族群健康溝通'],
};

// 合作夥伴：Logo 使用經業主 2026-12-04 確認。
export interface Partner { name: string; en: string; href: string; logo: 'ymbiomed' | 'lodes'; summary: string }
export const PARTNERS: Partner[] = [
  { name: '陽明生醫', en: 'YM Biomed', href: 'https://www.ymbiomed.com/', logo: 'ymbiomed', summary: '一家人益生菌與營養補給系列。' },
  { name: '樂地滋', en: 'Lodes', href: 'https://lodes.com.tw/', logo: 'lodes', summary: '魚油、益生菌與日常營養補給；網站上的組合與單品由樂地滋官方商店承接選購。' },
];

export const COMPANY = {
  name: '三傑益康生技',
  en: '3J Wellness Biotech',
  address: '台北市南陽街3號6樓',
};

// 聯絡管道。ga 是 GA4 contact_click 的 channel 參數，改了會讓報表前後不連續。
export interface ContactChannel { label: string; value: string; href: string; ga: string; icon: 'line' | 'phone' | 'mail' | 'facebook' | 'instagram'; external?: boolean }
export const CONTACT: ContactChannel[] = [
  { label: '官方 LINE', value: '加入好友', href: 'https://lin.ee/8lqIlEZ', ga: 'line', icon: 'line', external: true },
  { label: '電話', value: '02-2371-4031 分機 25', href: 'tel:+886223714031,25', ga: 'phone', icon: 'phone' },
  { label: 'Email', value: 'jlijoejames688@gmail.com', href: 'mailto:jlijoejames688@gmail.com', ga: 'email', icon: 'mail' },
];
export const SOCIAL: ContactChannel[] = [
  { label: 'Facebook', value: '三傑益康生技 3J Wellness Biotech', href: 'https://www.facebook.com/3JWellnessBiotech/', ga: 'facebook', icon: 'facebook', external: true },
  { label: 'Instagram', value: '@jlijoejames688', href: 'https://www.instagram.com/jlijoejames688/', ga: 'instagram', icon: 'instagram', external: true },
];

// 講座活動：日期用 YYYY-MM-DD（台北時間）。過了日期的場次自動列為「活動回顧」。
export interface HealthEvent {
  id: string;
  date: string;
  weekday: string;
  time: string;
  title: string;
  place: string;
  summary: string;
  program?: string[];
  signup: string;
}
export const EVENTS: HealthEvent[] = [
  {
    id: '2026-12-05',
    date: '2026-12-05', weekday: '六', time: '下午 2:00 開始（1:30 報到）',
    title: '走到老活到老，健康好犀利',
    place: '台北市中山區松江路206號12樓之4（惠群大廈）',
    summary: '三傑益康的第一場健康講座，從營養與關節保養談起，陪你把日常保養弄明白。',
    program: ['營養健康知識分享（特約健康顧問 羅揚）', '關節保養分享（物理治療師）', '問答與交流'],
    signup: '本場名額已滿，網路報名已截止。下一場講座的消息會在官方 LINE 與 Facebook 公布。',
  },
  {
    id: '2026-12-29',
    date: '2026-12-29', weekday: '二', time: '上午 10:00',
    title: '景慶里健康講座',
    place: '台北市文山區木柵景慶里',
    summary: '與木柵景慶里合辦的里民健康講座，講題與報名方式將在官方 LINE 與 Facebook 公布。',
    signup: '想參加的朋友，歡迎加入官方 LINE 接收報名通知。',
  },
];
