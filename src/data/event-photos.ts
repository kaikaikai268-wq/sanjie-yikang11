// 講座活動相片：真實活動照片，不是生成圖。檔案放 src/assets/published-site/events/<活動 id>/NN.jpg（長邊 1800px，第一張 2400px；3:2 裁切、只調光線與色偏、已移除 EXIF），
// 原檔在雲端「1205 活動相片」資料夾。alt 只寫畫面內容，不寫講者與來賓姓名；第一張會放大當主圖。
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/published-site/events/*/*.jpg', { eager: true });

const ALTS: Record<string, string[]> = {
  '2026-12-05': [
    '講者拿麥克風站在投影幕旁說明，來賓坐在長桌旁聽講',
    '講者說明骨骼、關節和肌肉會互相影響',
    '與會者拿麥克風向來賓說話',
    '講者用投影片說明上樓和下樓時的動作',
    '講者舉起手示範動作，來賓看向前方',
    '投影片標題「實際案例分享」，講者拿麥克風說明',
    '從會場側邊看全場來賓，牆上是三傑益康健康講座布條',
    '講者在投影幕前開場，來賓坐滿長桌兩側',
    '與會者在台前發言，牆上是三傑益康健康講座布條',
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
