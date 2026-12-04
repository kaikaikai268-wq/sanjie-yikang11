// 產生預設分享圖 src/assets/brand/share-card.png（1200×1200 正方形）。
// LINE 的連結預覽用正方形；Facebook 會從中間裁出 1.91:1（約 y 286–914），
// 所以標誌、品牌名與 3J 理念都放在中間這一段，網址與服務項目放在上下，只在正方形時出現。
// 要有中文字型（Windows：Microsoft JhengHei）才能正確排字，在本機執行後目視確認再提交 PNG：
//   node design/brand-sharing/make-share-card.mjs
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(import.meta.url), '..', '..', '..');
const SIZE = 1200;
const navy = '#1b2f4b';
const gold = '#d9b871';
const goldTint = '#efdcb0';
const font = "Microsoft JhengHei, 'Noto Sans TC', sans-serif";

const photo = await sharp(path.join(root, 'src/assets/published-site/photos/hero-home.jpg'))
  .resize(SIZE, SIZE, { fit: 'cover', position: 'centre' })
  .toBuffer();

const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${navy}" stop-opacity="0.80"/>
      <stop offset="0.25" stop-color="${navy}" stop-opacity="0.86"/>
      <stop offset="0.75" stop-color="${navy}" stop-opacity="0.90"/>
      <stop offset="1" stop-color="${navy}" stop-opacity="0.96"/>
    </linearGradient>
  </defs>
  <rect width="${SIZE}" height="${SIZE}" fill="url(#shade)"/>
  <rect x="60" y="60" width="${SIZE - 120}" height="${SIZE - 120}" fill="none" stroke="${gold}" stroke-opacity="0.55" stroke-width="2"/>
  <g font-family="${font}" text-anchor="middle">
    <text x="600" y="175" font-size="34" letter-spacing="10" fill="${goldTint}">三傑益康生技 3J WELLNESS</text>
    <rect x="490" y="300" width="220" height="220" rx="28" fill="#ffffff"/>
    <text x="600" y="672" font-size="128" font-weight="700" letter-spacing="14" fill="#ffffff">三傑益康</text>
    <rect x="540" y="712" width="120" height="5" fill="${gold}"/>
    <text x="600" y="802" font-size="60" font-weight="700" letter-spacing="8" fill="#ffffff">專業・陪伴・享受</text>
    <text x="600" y="868" font-size="40" letter-spacing="4" fill="${goldTint}">Judicious · Journey · Joy</text>
    <text x="600" y="1048" font-size="36" letter-spacing="6" fill="#ffffff">日常保養・健康講座・健康知識</text>
    <text x="600" y="1104" font-size="32" letter-spacing="3" fill="${goldTint}">3jwellness.com</text>
  </g>
</svg>`;

const mark = await sharp(path.join(root, 'src/assets/published-site/brand-mark.png'))
  .resize(176, 176, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .toBuffer();

await sharp(photo)
  .composite([{ input: Buffer.from(overlay) }, { input: mark, left: 512, top: 322 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'src/assets/brand/share-card.png'));
console.log('已輸出 src/assets/brand/share-card.png');
