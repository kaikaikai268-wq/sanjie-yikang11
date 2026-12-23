# 首頁照片

首頁的照片放在 `src/assets/published-site/home/`。

## 商品照 `products/<商品 id>.jpg`

- 來源是原廠包裝的去背照，不改包裝上的字與圖。
- 用同一個燈光方向、同一個層架高度合成，陰影由程式計算。圖上不放字。
- 單品是淺藍底，圖高 720 px，寬度依包裝而定；組合是深藍底 1200×900，主商品在左，贈品在右，不互相擋住品名。
- 照片左右邊緣同色，排在一起會接成一條層架。底色對應 `src/styles/home.css` 的 `--set-*`，改照片底色時要一起改。
- 單品的寬高比寫在 `home.css` 的 `--ratio`。換了不同寬度的照片，這個值要跟著改。
- 新增單品或組合時，沒有對應的照片會建置失敗，並提示缺哪一張。

合成程式在 `scripts/home-photos/`，去背照的路徑寫在 `scene.py` 的 `PK`。

```
cd scripts/home-photos
python shelf.py     # 單品
python bundle.py    # 組合
```

每張約用 1 GB 記憶體，兩支不要同時跑，也不要把同時處理的張數調高。

## 講座照

`talk.jpg`、`speaker.jpg`、`slide.jpg`、`staff.jpg` 是 2026/12/5 講座的現場照片，只裁切與調整亮度。來賓同意刊登在官網的只有這一場，其他場次要另外問。

## `line-qr.png`

內容是 `src/data/site.ts` 的官方 LINE 網址。網址換了，QR 碼要重做。
