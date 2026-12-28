# Rick Sung 個人網站（新版暫存）

新版網站整合版，供 Rick 檢視、卡卡後續內容更新。舊站 `ricksgtw/resume2027` 未更動。

## 結構

- `index.html` — 主頁 + Triumph / Bose 專案頁 + 通用專案頁模板（同 nav / Hero / 頁尾 / 底部快速導覽）、三語（繁／简／EN）與字級切換、手機閱讀版型。CSS/JS 內嵌於此檔。
- `assets/projects-data.js` — 其餘 10 個專案的內容資料（`window.PROJECT_DATA`），由舊站 `resume2027` 各 `project_*.html` 抽取，套同一模板渲染。加上主頁內的 Triumph（org_retail）與 Bose（npl_sound），共 12 個專案，PGP 已補登記。
- `netlify.toml` — Netlify 部署設定（publish 根目錄、無 build command）。

## 模板規格（定版）

- 配色：酒紅（#7d2e46／#3d1826）+ 暖金（#e8b06a），淺暖灰底，無綠色；正向、樂觀、溫暖、專業。
- 版型一寬鬆留白；大 Hero 不放照片（照片在「關於我」）；四顆 CTA 全部滿版暖金。
- 主頁與所有專案頁同一模板；底部快速導覽同主題（首頁／關於／經歷／作品集／技能／專案／聯絡我 + LinkedIn icon）。
- 底部 LinkedIn icon 連到 https://www.linkedin.com/in/ricksgtw ；Threads 與 Vocus 已移除。
- 手機便利閱讀：Hero 不強制滿屏、按鈕 2×2 等高、點擊區放大、行高與留白收緊。

## 卡卡接手內容更新

1. 改專案文字：編輯 `assets/projects-data.js` 對應專案的 `title/subtitle/overview/sections/stats/interactive`（三語 zh/en/cn 同步）。
2. 改主頁 / Triumph / Bose 文字：編輯 `index.html` 內 `I18N` 字典（三語同步）與對應 markup。
3. 數字只用已驗證事實，不新增未驗證百分比；Bose +40%、18%→95% 等口徑未定版前不要擴大引用。
4. 待補：新照片、最新版履歷連結、專案完整案例、PDF 下載連結、封面圖改自有資產（目前部分外連舊站/Unsplash，Hero 光紋圖已改漸層）。

## 本地預覽

```bash
python3 -m http.server 8000
# 開 http://localhost:8000
```
