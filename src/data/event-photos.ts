// 講座活動相片：真實活動照片，不是生成圖。檔案放 src/assets/published-site/events/<活動 id>/NN.jpg（長邊 1600px、已移除 EXIF），
// 原檔在雲端「1205 活動相片」資料夾。alt 只寫畫面內容，不寫來賓姓名。
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/published-site/events/*/*.jpg', { eager: true });

const ALTS: Record<string, string[]> = {
  '2026-12-05': [
    '羅揚在講座開場，投影片標題「活到老，走到老」，台下來賓坐滿長桌',
    '講者站在門邊開場，牆上掛著三傑益康健康講座布條',
    '穿紅上衣的與會者拿麥克風向來賓說話',
    '穿西裝的講者向來賓說明，前排工作人員操作筆電',
    '穿西裝的講者站在投影幕旁講解',
    '講者介紹台灣高齡人口比例，投影幕上是 20.06%',
    '講者拿麥克風進行下一段分享，來賓在長桌邊聆聽',
    '從會場側邊看全場來賓，後方是健康講座布條與畫作',
    '一位與會者站在門邊拿麥克風發言，來賓轉頭聆聽',
  ],
};

export interface EventPhoto { image: ImageMetadata; alt: string }

export function eventPhotos(eventId: string): EventPhoto[] {
  const alts = ALTS[eventId] ?? [];
  return Object.entries(files)
    .filter(([file]) => file.includes(`/events/${eventId}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, mod], index) => ({ image: mod.default, alt: alts[index] ?? '' }))
    .filter((photo) => photo.alt);
}
