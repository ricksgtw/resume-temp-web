# Rick Sung 個人網站（新版暫存）

新版網站，供 Rick 檢視、卡卡後續內容更新。舊站 `ricksgtw/resume2027` 未更動。

## 結構（主頁 + 12 個獨立專案頁）

- `index.html` — 主頁。作品集卡片、底部快速導覽「專案」清單都連到對應的獨立專案頁。
- 12 個獨立專案頁（沿用舊站命名，一個專案一個 HTML 檔）：
  - `project_org_retail.html` — Triumph 192 間門市組織與激勵重塑
  - `project_npl_sound.html` — Bose 大中華區培訓戰略（含雷達圖 / NPL 模擬器）
  - `project_PGP_retail.html` — Fossil Group PGP 專業成長計畫（已補登記）
  - `project_apac_leadership.html` — 亞太區領導力發展計畫
  - `project_ems_retail.html` — AIoT 能源營運與 ESG 策略
  - `project_fossil_q.html` — FOSSIL Group GTM 策略
  - `project_foundation.html` — 文化韌性 / DEI & ESG
  - `project_gcp_learner.html` — GCP AI 智能學習助理
  - `project_learn_with_galaxy.html` — 三星學園
  - `project_resume_creation.html` — AI 履歷 / 立體敘事
  - `project_sss_master_trainer.html` — Samsung Master Trainer 制度
  - `project_training_model.html` — 人才戰力分析框架
- `assets/site.css` / `assets/site.js` — 全站共用模板（主頁與所有專案頁同一套：nav 三語/字級、Hero、頁尾、底部快速導覽）。改模板只改這兩個檔。
- `assets/projects-data.js` — 上面 10 個通用專案頁的內容資料（`window.PROJECT_DATA`），由舊站 `resume2027` 各 `project_*.html` 抽取；每頁以 `data-generic-id` 指定渲染哪個專案，相關專案連到對應獨立頁。
- `netlify.toml` — Netlify 部署設定（publish 根目錄、無 build command）。GitHub Pages 亦可直接開（main 分支根目錄）。

## 模板規格（定版）

- 配色：酒紅（#7d2e46／#3d1826）+ 暖金（#e8b06a），淺暖灰底，無綠色；正向、樂觀、溫暖、專業。
- 版型一寬鬆留白；大 Hero 不放照片（照片在「關於我」）；四顆 CTA 全部滿版暖金。
- 主頁與所有專案頁同一模板；底部快速導覽同主題（首頁／關於／經歷／作品集／技能／專案／聯絡我 + LinkedIn icon），點「專案」展開 12 個專案清單，點哪個跳哪個獨立頁。
- 底部 LinkedIn icon 連到 https://www.linkedin.com/in/ricksgtw ；Threads 與 Vocus 已移除。
- 三語（繁／简／EN）與字級切換全站同步，選擇存 localStorage（`preferredLang` / `fontScale`），跨頁保留。
- 手機便利閱讀：Hero 不強制滿屏、按鈕 2×2 等高、點擊區放大、行高與留白收緊。

## 卡卡接手內容更新

1. 改通用專案文字：編輯 `assets/projects-data.js` 對應專案的 `title/subtitle/overview/sections/stats/interactive`（三語 zh/en/cn 同步）。
2. 改主頁 / Triumph / Bose 文字：編輯 `assets/site.js` 內 `I18N` 字典（三語同步）與對應 HTML markup。
3. 改模板樣式/行為：只改 `assets/site.css` / `assets/site.js`，13 頁自動一致。
4. 數字只用已驗證事實，不新增未驗證百分比；Bose +40%、18%→95% 等口徑未定版前不要擴大引用。EMS 頁保留原站 52.5% 節能率，留不留待 Rick 定版。
5. 待補：新照片、最新版履歷連結、專案完整案例、PDF 下載連結、封面圖改自有資產（目前部分外連舊站/Unsplash，Hero 光紋圖已改漸層）。

## 本地預覽

```bash
python3 -m http.server 8000
# 開 http://localhost:8000
```
