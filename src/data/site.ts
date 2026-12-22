// 品牌、聯絡、講座資料（業主 2026-12-04 提供或確認；來源：業主口述、3J南陽 LINE 群組、初版網站）。
// 統一編號尚未核發，取得前不寫；公司設立登記完成前只寫品牌名「三傑益康生技」，不寫「股份有限公司」。
export const SITE = {
  name: '三傑益康',
  description: '三傑益康 3J（專業・陪伴・享受）。介紹與陽明生醫、樂地滋合作的保健商品，舉辦社區健康講座，刊登附參考資料的健康知識文章。',
  tagline: '專業・陪伴・享受',
};

// 品牌理念 3J：專業 Judicious、陪伴 Journey、享受 Joy（業主 2026-12-04 確認）。
// 業主沒有給每個理念的說明文字，網站只顯示中英文，不自己補說明（業主禁止 AI 腔文案；「享受」不和商品綁在一起）。
// photo 對應 src/lib/brand-photos.ts；icon 對應 src/components/Icon.astro。
export interface BrandValue { zh: string; en: string; icon: 'shield' | 'users' | 'smile'; photo: 'professional' | 'companion' | 'enjoy' }
export const BRAND_VALUES: BrandValue[] = [
  { zh: '專業', en: 'Judicious', icon: 'shield', photo: 'professional' },
  { zh: '陪伴', en: 'Journey', icon: 'users', photo: 'companion' },
  { zh: '享受', en: 'Joy', icon: 'smile', photo: 'enjoy' },
];

// 品牌故事：業主 2026-12-04 口述，不寫個人姓名。
export const BRAND_STORY: string[] = [
  '三傑益康由一群年輕人成立。成立之前，大家各自在不同領域做公益。',
  '我們在應援活動和聚會中認識。後來接觸到健康產業，覺得幫助人得到健康是很有價值的事，決定一起投入。',
  '品牌理念是專業、陪伴、享受，英文 Judicious、Journey、Joy 都是 J 開頭，所以叫 3J。',
]

// 團隊：不列個人姓名與職稱（業主 2026-12-04 指示）。
export const TEAM_INTRO = '團隊成員有行銷、業務、營運與健康內容等背景，負責挑選商品、舉辦健康講座與經營社群。合作夥伴是陽明生醫與樂地滋。';

// 特約健康顧問：沿用初版網站內容（業主本人）。只介紹健康知識與講座，不放在商品頁、不寫推薦商品。
export const ADVISOR = {
  name: '羅揚',
  role: '特約健康顧問',
  credentials: '牙醫醫學士｜APPI News 總編輯',
  bio: '關注保健食品、營養補充與健康識讀。在三傑益康負責健康知識內容，並擔任健康講座講師。',
  areas: ['預防醫學與保健食品議題', '營養補充品與健康產業觀察', '血液檢查與常見健康指標解讀', '健康識讀與大眾衛教', '熟齡族群健康溝通'],
};

// 合作夥伴：Logo 使用經業主 2026-12-04 確認。
export interface Partner { name: string; en: string; href: string; logo: 'ymbiomed' | 'lodes'; summary: string }
export const PARTNERS: Partner[] = [
  { name: '陽明生醫', en: 'YM Biomed', href: 'https://www.ymbiomed.com/', logo: 'ymbiomed', summary: '一家人系列益生菌與營養補給品。' },
  { name: '樂地滋', en: 'Lodes', href: 'https://lodes.com.tw/', logo: 'lodes', summary: '魚油、益生菌與營養補給品。本站的組合與單品由樂地滋官方商店販售與出貨。' },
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
  /** 開始時間 HH:MM（24 小時制，台北時間），給 Google 活動標記用。 */
  start: string;
  title: string;
  place: string;
  summary: string;
  program?: string[];
  signup: string;
}
export const EVENTS: HealthEvent[] = [
  {
    id: '2026-12-05',
    date: '2026-12-05', weekday: '六', time: '下午 2:00 開始（1:30 報到）', start: '14:00',
    title: '走到老活到老，健康好犀利',
    place: '台北市中山區松江路206號12樓之4（惠群大廈）',
    summary: '三傑益康第一場健康講座，主題是營養與關節保養。',
    program: ['營養健康知識分享（特約健康顧問 羅揚）', '關節保養分享（物理治療師）', '問答與交流'],
    signup: '本場名額已滿，網路報名已截止。下一場講座的消息會在官方 LINE 與 Facebook 公布。',
  },
  {
    id: '2026-12-29',
    date: '2026-12-29', weekday: '二', time: '上午 10:00', start: '10:00',
    title: '景慶里健康講座',
    place: '台北市文山區木柵景慶里',
    summary: '與木柵景慶里合辦的里民健康講座，講題與報名方式將在官方 LINE 與 Facebook 公布。',
    signup: '報名方式公布後會發在官方 LINE。',
  },
];
