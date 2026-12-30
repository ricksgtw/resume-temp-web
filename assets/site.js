var PROJECT_FILES={"triumph":"project_org_retail.html","bose":"project_npl_sound.html","pgp_retail":"project_PGP_retail.html","apac_leadership":"project_apac_leadership.html","ems_retail":"project_ems_retail.html","fossil_q":"project_fossil_q.html","foundation":"project_foundation.html","gcp_learner":"project_gcp_learner.html","learn_with_galaxy":"project_learn_with_galaxy.html","resume_creation":"project_resume_creation.html","sss_master_trainer":"project_sss_master_trainer.html","esp32_panel":"project_esp32_panel.html","anan":"project_anan.html"};

var I18N = {
"zh-TW": {
  c_anant:`安安｜AI 輔助學習與知識整理`, c_anand:`讓學員用 AI 理解、整理與複習。`, qp_anan:`安安｜AI 輔助學習與知識整理`,
  j1co:`鼎洰能源科技`,
  j1th:`商務開發、EMS 導入與 AI 應用`,
  j1b1:`開發連鎖電器通路 EMS 合作案，整合 ESCO 商業模式與 PoC；<b>首批 12 店場勘及資料蒐集全數完成</b>，預計 2027 年 1 月安裝及上線。`,
  j1b2:`整合 <b>6 店</b>用電與坪數資料，製作 <b>10 店</b>能源儀表板原型；打造多院區 AI 電費帳單 OCR 工作流，建立 <b>5 類</b>結構化資料表，支援需量、電價及排碳分析。`,
  j1b3:`將過往新品上市、數位學習與流程驗收經驗運用於 AI 輔助獨立開發：<b>3 項產品、2 項商業成交</b>（ESP32-S3 面板、GCP Helper 原始碼）；安安整合語音辨識與 AI 筆記。`,
  j1b4:`GCP Helper 具 <b>7 種語系、20 種介面主題、20+ 學習筆記</b>及 Notion 學習模板，將教育訓練經驗轉化為可使用的產品。`,
  j1b5:`同期個人教學：為 <b>40+ 位大學生</b>開設 <b>6 堂、18 小時</b> AI 作品集實作課程，從訪談、資料庫到開發、測試及免費部署。另協助跨境汽車平台的網站改造與驗收，持續進行中。`,
  j2co:`Triumph Taiwan`,
  j2th:`零售營運、組織發展與流程改善`,
  j2b1:`直屬 <b>7 人（客服 2 人、電訪 5 人）</b>，支援全台 <b>192 間門市及櫃點</b>，整合實體課程、EdApp 與種子講師，支援 400+ 學員。`,
  j2b2:`設計 <b>7 級職級、能力與薪酬連動制度</b>，與區域主管完成 5 店試評，建立接班人才辨識及培育依據。`,
  j2b3:`運用 Power BI 診斷門市業績及會員轉換，追蹤 11 店，其中 9 店會員註冊率同比高出 <b>25–50 個百分點</b>；參與 91APP 會員流程改善，W18–24 新增會員同比增加 374 人（3.94%）。`,
  j2b4:`建立會員電訪策略及 SOP，7 個月團隊累計 53,965 通電話、17,091 通接通、551 筆預約、311 筆成交，預約回店成交額 <b>NT$2,117,878</b>。`,
  j2b5:`改善付款前後確認與客服作業流程，透過 Qualtrics 協調區域主管，全數結案 <b>47 件客訴（100%）</b>。`,
  j2b6:`參與全台 POS 優化、測試、翻譯與前線訓練，結帳由 10 步降為 6 步，<b>減少 40% 操作步驟</b>。`,
  j3co:`Bose`,
  j3th:`大中華區培訓戰略與銷售賦能`,
  j3b1:`管理 <b>4 位直屬 Trainer</b>，統籌直營、經銷、電商及教材；區域團隊完成 <b>132 堂課、4,467 培訓人次</b>，疫情期間支援年度業績目標達成 103%。`,
  j3b2:`跨 3 個市場共用 Product Overview 與影片，各市場在地化、以儀表板管理交付；由 7 週縮至 3 週，<b>縮短約 57% 交付週期</b>。`,
  j3b3:`建立店長能力標準、帶教與 TTT，協助擁有 <b>400+ 門市</b>的大型經銷商建立自主講師、教材與評核制度，轉向原廠輔導及品質監督。`,
  j3b4:`依市場時程規劃新品上市培訓，代表新品訓練系列累計 <b>1,421 人次</b>；與 HR 合作推動跨文化領導力培育，涵蓋 3 個市場、7 位主管。`,
  j9co:`鵬泰顧問（Samsung Taiwan）`,
  j9th:`產品功能與情境銷售訓練`,
  j9b1:`針對 Galaxy 手機、平板設計在地化產品、競品比較及實作教材，支援電信通路、經銷商、內部業務與 VIP 客戶。`,
  j9b2:`依產品功能、顧客需求與課堂回饋優化銷售情境及演練，讓第一線能將技術轉化為實際應用。`,
  j4co:`獨立顧問`,
  j4th:`零售營運與訓練顧問專案`,
  j4b1:`依中小企業及零售通路需求規劃培訓架構、新人與銷售 SOP，將品牌策略轉為可執行的教材與行動。`,
  j4b2:`支援模組化課程、情境演練與新品上市訓練，協調業主與第一線人員，依需求規劃專案執行及成效追蹤。`,
  j5co:`Bose`,
  j5th:`現場帶教、數位學習與業績提升`,
  j5b1:`擔任台灣唯一原廠 Trainer，支援台港澳 3 個市場；整合實體與數位學習，5 個月內線上學習參與率 <b>18% → 95%</b>（+77 個百分點）。`,
  j5b2:`在台南新光三越單一門市親自帶教與銷售輔導，<b>第二個月業績達原先 2 倍</b>，成為 Bose 成功培訓案例，受邀在全球大會分享。`,
  j5b3:`建立新人、產品體驗與銷售技巧教材及績效儀表板，依門市數據與現場觀察安排補訓及輔導。`,
  j6co:`Fossil Group`,
  j6th:`跨品牌培訓、接班制度與員工關係`,
  j6b1:`統籌 Fossil、Michael Kors、Emporio Armani、Skagen <b>4 大品牌</b>的培訓，建立 <b>90 天</b>新人學習路徑及門市帶教。`,
  j6b2:`主導 PGP 店長／副店長接班培育：<b>93 培育人次、45 考核通過人次</b>；考試時間縮短 45%、每人考核成本降低 46%，首年吸引其他國家取經。`,
  j6b3:`智慧穿戴新品上市：2016 Q4 單季銷售 <b>1,000+ 件</b>，單一門市單日 NT$500,000，首年台灣市佔 6%（GfK）；建立全台 11 個區域客服窗口與實機考核。`,
  j6b4:`為喜憨兒基金會爭取 <b>US$60,000</b> 公益資金，另有每年 US$6,000 員工活動預算；累計 574 志工人次、共 921 小時，參與率 88.8%，2017 年基金會績效全球第三。`,
  j7co:`T STAR Telecom`,
  j7th:`4G 與 iPhone 上市專案`,
  j7b1:`協調約 <b>10 人專案團隊</b>及手機原廠，建立顧問選訓、駐點與回報機制，編製新申辦、續約、攜碼 3 類銷售 SOP。`,
  j7b2:`支援 iPhone 6／6 Plus 上市，培訓 <b>220 位種子銷售人員</b>；2014.09.26 團隊單晚售出 91 支搭配門號 iPhone。`,
  j8co:`第一企劃鵬泰（Samsung Taiwan）`,
  j8th:`通路認證、零售 E-learning 與消費者教育`,
  j8b1:`從零建立全台通路認證與三星台灣首個零售 E-learning；每次新品上市規劃 <b>1,500+ 人</b>通路培訓規模。`,
  j8b2:`統籌 <b>37 人團隊</b>，初期 19 位直屬，後期 5 位直屬 Trainer、32 位間接 SR；培養 <b>11 位銷售技巧種子講師</b>，2012 年 8 場課程、432 人通過評核。`,
  j8b3:`獨立規劃、執行與評估三星學園，將 S、Note 系列功能融入生活情境，全台每月 <b>240+ 消費者人次</b>；同期台灣市佔 17% → 47%（GfK），消費者教育為支持成長的因素之一。`,
  c_apac_leadershipt:`Bose｜亞太區領導力發展`, c_apac_leadershipd:`跨文化領導力與團隊信任培育。`, c_fossil_qt:`Fossil｜智慧穿戴市場導入`, c_fossil_qd:`首年台灣市佔 6%（GfK）。`, c_foundationt:`Fossil Foundation｜公益與員工關係維護`, c_foundationd:`574 志工人次，深化員工關係。`, c_learn_with_galaxyt:`Samsung｜三星學園`, c_learn_with_galaxyd:`生活情境教學，每月 240+ 人次。`, c_resume_creationt:`Vibe Coding｜個人作品集實作教學`, c_resume_creationd:`40+ 位大學生的 AI 作品集實作課程。`,
  c_esp32_panelt:`ESP32-S3｜智慧控制面板產品開發`, c_esp32_paneld:`智慧控制面板獨立開發並商業化。`,   nav_about:`關於`, nav_exp:`經歷`, nav_port:`作品集`, nav_skills:`技能`, nav_contact:`聯絡我`,
  qp_esp32:`ESP32-S3｜智慧控制面板產品開發`,
  badge:`開放合作及諮詢`,
  hero_title:`把前線能力，<br />做成<span class="hl">可複製的系統</span>。`,
  hero_role:`Sr. Training Manager｜零售營運與銷售賦能｜人才發展`,
  hero_sub:`14 年以上消費品牌經驗，從種子講師與認證制度、LMS、門市 SOP 到大中華區與 APAC 跨市場培訓策略；現在把 AI 導入帶進零售現場與產品實作。`,
  cta_port:`瀏覽精選作品`, cta_more:`了解更多`, cta_resume:`下載履歷`,
  photo_role:`Sr. Training Manager｜Taipei, Taiwan`,
  stat1:`年消費品牌經驗`, stat2:`間門市培訓與營運支援`, stat3:`人團隊帶領經驗`, stat4:`大中華區與亞太跨市場`,
  p1t:`零售營運`, p1d:`門市 SOP、組織與激勵制度、客服渠道與營運節奏，讓標準在現場真的跑得動。`,
  p2t:`銷售賦能`, p2d:`新品上市 GTM、銷售話術與情境訓練，把產品知識轉成成交行為。`,
  p3t:`人才發展`, p3d:`種子講師與認證制度、接班梯隊、LMS 與數位學習生態，規模化培養前線。`,
  p4t:`AI 導入與產品實作`, p4d:`以 PM 角色推進 AI 輔助產品與能源專案，讓非技術夥伴也能駕馭 AI 工作流。`,
  about_h:`關於我`,
  about_claim:`I speak Human, Business, and AI.<br />釋放組織的「人」之潛能`,
  about_p1:`我深信，科技的終極價值在於讓工作更有意義。過去 14 年，我致力於透過制度與工具「釋放人才價值」——從 Samsung 的培訓體系建構帶動市佔成長、Bose 的大中華區培訓戰略，到傳產零售的組織與激勵重塑，我深知真正的轉型源於對「人」的深刻理解。`,
  about_p2:`我的核心是<b>零售營運、銷售賦能與人才發展</b>：設計種子講師與認證制度、建置 LMS、把門市 SOP 與培訓連結到 KPI。現在我也以 PM 角色推進 AI 輔助產品與能源專案，設計流暢的<b>人機協作工作流</b>，讓非技術夥伴也能自信駕馭 AI。`,
  about_p3:`我期待將「理性的系統架構」與「感性的人本思維」帶入您的組織，共同打造高效且具溫度的未來職場。`,
  about_link:`查看完整經歷`,
  exp_h:`工作經歷`,
  port_h:`精選專案與作品`, f_all:`全部`,
  f_retail:`Retail Operations｜零售營運`,
  f_hr:`HR / Talent Development｜人才發展`,
  f_pm:`PM｜專案管理`,
  f_ai:`AI｜AI 應用`, detail_btn:`查看詳情`,
  pr1cap:`間門市`, pr1t:`傳產零售組織與人才制度重塑`, pr1d:`七級職級、能力與薪酬制度設計。`,
  pr2t:`Bose 大中華區培訓戰略`, pr2d:`教材交付時間縮短 57%，支援業績目標達成 103%。`,
  pr3t:`Samsung Master Trainer｜全台通路認證制度`, pr3d:`全台通路認證制度與首個零售 E-learning。`,
  pr4t:`Fossil PGP｜零售接班人才發展`, pr4d:`建立零售管理人才選拔與接班制度。`,
  pr5cap:`店導入進行中`, pr5t:`EMS 能源管理｜從商務開發到數位營運`, pr5d:`12 店完成場勘與資料收集，推動 EMS 導入。`,
  pr6t:`GCP Helper｜AI 雲端學習助理`, pr6d:`AI 學習工具開發與程式碼商業化。`,
  skills_h:`核心職能`,
  s1t:`培訓體系與人才發展`, s1d:`從需求洞察、種子講師與認證制度，到接班梯隊與學習成效追蹤，建置可規模化的人才系統。`,
  s2t:`零售營運與銷售賦能`, s2d:`門市 SOP、組織與激勵制度、新品上市 GTM 與銷售訓練，讓培訓直接連結門市 KPI 與營收。`,
  s3t:`AI 導入與專案實作`, s3d:`以 PM 角色推進 AI 輔助產品與跨域專案，設計人機協作工作流，快速把想法落地為可用工具。`,
  notes_t:`新版預覽說明（正式上線前移除）`,
  notes_intro:`這是新版預覽，尚未取代正式站。舊版功能全數保留：三語切換、字級切換、頂部導覽與頁尾、作品篩選與詳情、履歷下載、回到頂部。`,
  notes_changed:`這版更新了什麼`,
  n1:`定位改回 Sr. Training Manager 主軸：零售營運、銷售賦能、人才發展，AI 導入為差異化。`,
  n2:`新增鼎洰能源科技 PM（2025.09–Present），移除舊版「自由接案」與 52.5% 節能率說法。`,
  n3:`Triumph 更新為 7 人團隊、192 間門市、2 人客服團隊；Fossil 職稱改為 Trainer, HR Training。`,
  n4:`三語改為切換顯示，不再三語擠在同一頁；版面改為數據條＋時間軸＋精選專案。`,
  n5:`配色已定版 C：淺暖灰＋酒紅，沉穩正向；配色切換列已移除。`,
  n6:`排版已定版型一：寬鬆留白；排版切換列已移除。`,
  n7:`區塊順序定版：大 Hero（不放照片）→ 四大核心 → 關於我（照片在這裡）→ 經歷 → 作品集 → 技能。`,
  n8:`Hero 已整理：下方超大 RICK SUNG 字條移除，數據條更清楚。`,
  n9:`定位職稱改為 Sr. Training Manager（Sr. 全名 Senior，資深）；Bose 兩段經歷維持當年實際職稱，未加 Sr.。`,
  n10:`「開放合作及諮詢」由 Hero 上方移到「下載履歷」按鈕旁，並改為可點擊按鈕，連結 email（mailto:ricksgtw@gmail.com）。`,
  n11:`Hero 四個按鈕配色已定版 A 暖金：四顆全部滿版實心暖金；配色挑選列已移除。`,
  n12:`Hero 加圖片比較版：酒紅底＋右側金色光紋背景圖，左側壓暗保標題清晰；已定版有圖版，比較切換已移除。`,
  n13:`95 分升級：編輯風襯線標題、Hero 圖片壓暗沉穩化＋數字計數動畫、四大核心改編輯欄、經歷改時間軸、作品封面統一酒紅調、技能與頁尾改深酒紅收尾、捲動浮現動畫；本說明框改為可收合。`,
  n14:`手機閱讀版：Hero 不再強制滿屏、標題整行放得下不再落單字、四顆按鈕改 2×2 等高、行高與留白收緊、照片改橫幅比例、選單與篩選等點擊區放大；桌機版不變。`,
  notes_pending:`待你確認`,
  pnd2:`照片沿用舊站版本，是否換新照片？`,
  pnd3:`履歷下載沿用舊站 Google Drive 連結，是否換最新版檔案？`,
  pnd4:`12 個專案已全部整合進這一頁（主頁＋12 專案頁，點哪個跳哪個）；底部快速導覽含 LinkedIn 圖示。內容細節請卡卡後續更新。`,
  n15:`專案頁樣本完成一頁：傳產零售組織與人才制度重塑，套主頁同模板（同頂部 nav＋回首頁、較矮的酒紅 Hero＋數據條、總覽、主體模型互動、相關專案、Let's Connect 深酒紅頁尾）；主頁與專案頁底部都有同主題快速導覽，連到主頁各區塊，點「專案」展開 12 個專案清單，全部可點進各自的專案頁。`,
  back_home:`回首頁`, sample_btn:`查看專案頁樣本`,
  qn_home:`首頁`, qn_projects:`專案`,
  qp_title:`全部專案`, qp_note:`13 個專案 · 全部已整合，點哪個跳哪個`,
  qp_sample_tag:`專案頁 · 點我進入`, qp_pending:`專案頁 · 點我進入`,
  qp_org:`傳產零售組織與人才制度重塑`, qp_apac:`Bose｜亞太區領導力發展`, qp_npl:`Bose 大中華區培訓戰略`,
  qp_sss:`Samsung Master Trainer｜全台通路認證制度`, qp_fossil:`Fossil｜智慧穿戴市場導入`, qp_pgp:`Fossil PGP｜零售接班人才發展`,
   qp_ems:`EMS 能源管理｜從商務開發到數位營運`, qp_gcp:`GCP Helper｜AI 雲端學習助理`,
  qp_galaxy:`Samsung｜三星學園`, qp_foundation:`Fossil Foundation｜公益與員工關係維護`, qp_resume:`Vibe Coding｜個人作品集實作教學`, qp_esp32:`ESP32-S3｜智慧控制面板產品開發`,
  pj_title:`傳產零售組織與人才制度重塑`,
  pj_lede:`當零售職級、薪資與能力缺乏連動，如何辨識並培育具管理潛力的人才？<br>我設計七級職級與能力評核制度，建立薪酬連動及接班依據。`,
  pj_related_btn:`看相關專案`, pj_related_h:`相關專案`,
  pj_stat1:`間門市及櫃點支援`, pj_stat2:`級職級能力標準`,
  pj_stat3:`間門市完成試評`, pj_stat4:`學員培訓規模`,
  pj_over_h:`專案總覽`,
  pj_over_p1:`門市銷售能力、店務規劃及帶人能力並不相同，年資與業績也不等於管理能力。當職級與薪酬缺乏清楚的能力標準，如何辨識真正具備管理潛力的人才，建立持續接班的組織？`,
  pj_over_p2:`擔任組織改造專案負責人，設計職級架構、能力標準及評分方式，與主管及 HR 討論職級與薪酬，並與區域經理共同試評。`,
  pj_info_role_k:`Role`, pj_info_role:`Assistant Manager, Retail Sales`,
  pj_info_period_k:`Period`, pj_info_scope_k:`Scope`, pj_info_scope:`192 間門市及櫃點 · 7 級職級 · 5 間門市試評`,
  pj_info_cat_k:`Category`,
  pj_appr_h:`戰略與執行`,
  pj_s1t:`職級｜建立人才接班路徑`, pj_s1d:`設計七級職級制度，區分銷售專業、帶教與店務管理責任，讓具有管理潛力的人員有清楚的晉升方向。`,
  pj_s2t:`能力｜用證據辨識人才`, pj_s2d:`建立包含業績規劃、績效分析、人員帶教及店務分配的評核標準。盤點既有門市作為教學空間，透過分批實體課與 EdApp、區域經理及種子講師完成培訓。`,
  pj_s3t:`薪資｜讓責任與報酬連動`, pj_s3d:`提出讓基本薪資、績效獎金及職級責任清楚區分的制度設計，使能力成長與報酬方向一致。`,
  pj_model_h:`職級 × 能力 × 薪資 連動模型`,
  pj_model_intro:`先定義職級，再評鑑及培育能力，最後讓薪酬與職級責任連動。三個元素構成同一套人才制度。`,
  pj_sim_h:`互動模擬：不同職級的能力與薪酬`,
  pj_sim_intro:`選擇職級，查看該職級的核心職責、能力分佈與薪酬結構如何連動。本演練為制度示意。`,
  pj_m1t:`職級`, pj_m2t:`能力`, pj_m3t:`薪資`,
  pj_m1h:`職級：看得見的晉升路徑`, pj_m1d:`清楚定義各級職位、責任範圍與期待行為，建立透明的晉升標準。`,
  pj_m2h:`能力：培訓對準缺口`, pj_m2d:`以職級能力要求設計評核、培訓及帶教，讓人才發展與晉升條件一致。`,
  pj_m3h:`薪資：誘因與成長綁定`, pj_m3d:`規劃基本薪資、績效獎金與職級責任連動，讓能力成長有明確的報酬方向。`,
  pj_out_h:`成果`,
  pj_o1h:`制度建構`, pj_o2h:`人才評鑑`, pj_o3h:`培訓落地`,
  pj_o1:`完成七級職級、能力標準及薪酬連動規劃，提供一致的人才評鑑與接班依據。`,
  pj_o2:`選定五間門市，與區域經理共同試評，驗證評核方式與實務適用性。`,
  pj_o3:`透過分批實體及數位學習支援 400 多位學員。職級制度仍在試評階段，未全台正式導入。`,
  pj_rel_h:`相關專案`,
  view_project_btn:`查看專案頁`, qp_done_tag:`專案頁 · 點我進入`,
  n16:`第二頁專案頁完成：Bose 大中華區培訓戰略，套主頁與 Triumph 樣本同模板（較矮酒紅 Hero＋數據條、總覽、做法、戰略模型互動、成果、相關專案、Let's Connect 深酒紅頁尾）；可從作品集 Bose 卡片、Triumph 頁相關專案、或底部快速導覽「專案」清單進入。其餘 10 個專案已用同模板整合進本頁，作品集 12 張卡與底部清單點哪個跳哪個。`,
  bx_title:`Bose 大中華區<br />培訓戰略`,
  bx_lede:`四位培訓講師，如何支撐大中華區不同市場的新品上市？<br>我以跨市場協作、人才培育及上市治理，讓培訓成為可複製的商業能力。`,
  bx_stat1:`年度業績目標達成率`, bx_stat2:`培訓人次`, bx_stat3:`教材交付時間縮短`, bx_stat4:`經銷商門市網絡規模`,
  bx_over_p1:`大中華區培訓的難題，不在課程不夠多，而在<b>各市場節奏不同、各通路有自己的問題、上市時程緊，培訓若跟不上商業目標，就難以轉化為實際的業務成果。</b>真正的挑戰，是讓第一線銷售人員在新品上市前掌握產品知識與銷售技巧，並將兩者轉化為實際銷售行動。`,
  bx_over_p2:`管理四位直屬講師，統籌中國及台港澳的直營、經銷與電商培訓，並親自教授銷售技巧及進行門市帶教。以人才培育與績效追蹤經驗為基礎，重新設計區域培訓的分工與執行標準。`,
  bx_over_p3:`更重要的是把前線變成洞察來源：整理業績與現場觀察，作為區域銷售策略、教材更新與總部市場回饋的依據。這套戰略建立在先前台港澳市場的實作基礎上，包括新人 Onboarding、教練制度、軟技能與 TTT 課程，以及門市績效追蹤。進一步依各通路需求培育店長與經銷商講師，並將亞洲未上市新品資訊依 NDA、各市場上市進度分階段揭露，讓區域策略有現場方法與執行制度支撐。`,
  bx_info_scope:`大中華區 · NPL 與培訓戰略 · Content Team / LMS`,
  bx_role_val:`Training Manager, Greater China · Project Owner & Training Lead`,
  bx_comp_k:`核心能力`, bx_tag1:`#新品上市`, bx_tag2:`#賦能規劃`, bx_tag3:`#跨部門領導`, bx_tag4:`#市場分析`, bx_tag5:`#NPL`,
  bx_challenge_h:`挑戰`,
  bx_strategy_h:`我的責任`,
  bx_foundation_h:`實作基礎`,
  bx_s1t:`先對齊商業目標，再排培訓`, bx_s1d:`培訓先對齊業績與上市節奏。以重要性和急迫性排序專案，刪減低效益工作，並用儀表板讓責任人、進度與成果透明。`,
  bx_s2t:`前線洞察，帶回區域與總部`, bx_s2d:`以各市場的業績與現場觀察決定新品教材及帶教重點；三區共製 Product Overview 與影片，各自依語言與文化在地化，兼顧標準與顧客需求。`,
  bx_s3t:`上市準備度與通路賦能`, bx_s3d:`依市場鋪貨與上市時程規劃未上市新品培訓，並以店長能力標準、TTT、經銷商講師制度及評核，讓第一線與通路具備自行落地的能力。`,
  bx_model_h:`戰略與執行`,
  bx_model_intro:`戰略對齊 × 學習生態 × 上市檢核`,
  bx_m1t:`戰略對齊`, bx_m2t:`學習生態`, bx_m3t:`上市檢核`,
  bx_m1h:`戰略對齊｜讓四人團隊發揮更大效益`, bx_m1d:`以業績、重要性與急迫性排序專案，透過儀表板整合進度及成果。新品簡報（Product Overview）與影片改為共同製作、各市場在地化，交付由約七週縮至三週。`,
  bx_m2h:`學習生態｜讓通路自己具備培訓能力`, bx_m2d:`整合內容團隊與 LMS，建立店長能力標準、個別輔導及種子講師培育（TTT）。協助擁有 400 多間門市的經銷商建立講師、教材與評核制度，原廠由直接授課轉向輔導與品質監督。`,
  bx_m3h:`上市檢核｜讓各市場在正確時間前做好準備`, bx_m3d:`統籌亞洲市場未上市新品培訓，依保密協議（NDA）、資訊揭露權限及各市場鋪貨時程安排培訓。追蹤講師與通路準備度，將第一線業績和顧客回饋帶回教材及區域決策。`,
  bx_o1:`疫情期間，大中華區達成年度業績目標，團隊完成 132 堂課，支援各市場銷售。`,
  bx_o2b:`7 → 3 週`, bx_o2:`教材與影片交付週期由約七週縮短至三週，並保留各市場在地化彈性。`,
  bx_o3:`協助大型經銷商建立自主培訓體系，原廠團隊從直接授課轉向人才培育與品質監督。`,
  bx_radar_h:`產品組合管理`, bx_radar_d:`同一套銷售方式無法適用所有產品。選擇品類，探索如何依產品特色、客群與使用情境設計試聽、展示和帶教。雷達數值為策略示意。`,
  bx_weight:`示意策略權重`, bx_flow_h:`NPL 專案管理路徑`, bx_adv_h:`核心競爭優勢`,
  bx_out_business:`業績支援`,
  bx_out_efficiency:`營運效率`,
  bx_out_talent:`人才與通路發展`,
  bx_flow_intro:`從產品規劃到各市場上市`,
  bx_sim_h:`如果你是區域培訓主管？`, bx_sim_sub:`選擇一個市場情境，再決定培訓與銷售策略，看看不同決策的可能影響。本演練為示意，非實際績效。`,
  bx_insight_h:`我的管理信念`,
  bx_insight:`產品力即戰略：把技術轉化為顧客真正能感受的價值，讓講師培養管理者，讓管理者帶出更強的第一線。`,
  n18:`12 個專案頁逐頁對照舊版補齊：每頁右側導覽（本頁章節＋Created By＋Project Info＋核心能力＋策略洞察）與原模擬器／互動（ORID、領導力自測、ESCO 精算、Wear OS 手錶、同理心、GSP 展示、S Pen 畫布、Prompt／協作回放、限時話術、Learning ROI 等）全部整合，手機改上方換行導覽。`,
  n17:`Bose 頁補完整：參考 GitHub 原站模擬器（project_npl_sound）移植產品組合雷達圖（四品類切換）、NPL 專案管理路徑五步驟、競爭優勢八項、NPL 落地模擬器（市場情報 → 戰略部署 → 商務結果，三情境雙選項）與策略洞察，套酒紅＋暖金同模板、三語同步；原站綠色改暖金。`,
  foot_h:`與我聯繫`,
  foot_p:`如果您有任何合作機會、諮詢需求，或只是想聊聊培訓、零售營運與 AI 導入，歡迎隨時聯繫我。`,
  foot_email:`點擊寄信`,
  foot_built:`本網站以 AI 人機協作的方式完成。`
},
"en": {
  c_anant:`AnAn | AI-Assisted Learning & Knowledge Capture`, c_anand:`Helping learners capture, organize and review knowledge with AI.`, qp_anan:`AnAn | AI-Assisted Learning & Knowledge Capture`,
  j1co:`DJ Energy Technology`,
  j1th:`Business Development, EMS & AI Adoption`,
  j1b1:`Developed an EMS partnership with a chain electronics retailer using ESCO and PoC; <b>all 12 initial stores surveyed and data collected</b>, with installation and go-live planned for January 2027.`,
  j1b2:`Integrated energy and floor-area data for <b>6 stores</b>, prototyped a <b>10-store</b> dashboard, and built an AI-assisted electricity-bill OCR workflow for healthcare sites with <b>5 structured datasets</b> for demand, tariffs and emissions.`,
  j1b3:`Applied prior product-launch, digital learning and acceptance-testing methods to independently develop <b>3 AI-assisted products, 2 commercially transacted</b> (ESP32-S3 panel and GCP Helper source code); AnAn combines speech recognition and AI notes.`,
  j1b4:`GCP Helper offers <b>7 languages, 20 interface themes and 20+ learning notes</b>, plus a Notion template, applying training expertise to an actual learning product.`,
  j1b5:`Independent teaching alongside the venture: <b>40+ university students, 6 sessions, 18 hours</b> of AI portfolio workshops, from interview and knowledge base to development, testing and free hosting. Also coordinating an ongoing cross-border automotive website redesign and acceptance testing.`,
  j2co:`Triumph Taiwan`,
  j2th:`Retail Operations, OD & Process Improvement`,
  j2b1:`Led <b>7 direct reports (2 customer service, 5 clienteling)</b>, supporting <b>192 stores and counters</b> and 400+ learners with classroom, EdApp and train-the-trainer delivery.`,
  j2b2:`Designed a <b>7-grade competency and compensation framework</b> and completed 5 pilot store assessments with regional leaders, establishing a basis for succession and development.`,
  j2b3:`Used Power BI to diagnose sales and member conversion across 11 stores; registration rates in 9 comparable stores were <b>25–50 percentage points higher year on year</b>. Contributed to the 91APP membership workflow; new registrations rose by 374 (+3.94%) in weeks 18–24.`,
  j2b4:`Built clienteling scripts and SOPs; over 7 months the team recorded 53,965 calls, 17,091 answered, 551 appointments and 311 transactions with <b>NT$2,117,878</b> in appointment-based in-store sales.`,
  j2b5:`Improved pre- and post-payment confirmation and service workflows; coordinated with regional managers via Qualtrics to close <b>all 47 distinct complaints (100%)</b>.`,
  j2b6:`Supported Taiwan-wide POS improvement, testing, localization and frontline training, simplifying checkout from 10 steps to 6, <b>40% fewer steps</b>.`,
  j3co:`Bose`,
  j3th:`Greater China Training Strategy & Sales Enablement`,
  j3b1:`Led <b>4 direct-report trainers</b> across retail, wholesale, e-commerce and content; the regional team delivered <b>132 courses and 4,467 training participations</b>, supporting 103% of the annual sales target during the pandemic.`,
  j3b2:`Consolidated Product Overview materials and videos across 3 markets, preserving local adaptation and tracking delivery; shortened the cycle from 7 to 3 weeks, <b>approximately 57%</b>.`,
  j3b3:`Built store-manager standards, coaching and TTT; helped a distributor with <b>400+ stores</b> establish independent trainers, materials and assessments, shifting brand support to coaching and quality oversight.`,
  j3b4:`Aligned launch training with market timelines; a flagship launch-training series reached <b>1,421 participations</b>. Partnered with HR on cross-cultural leadership development across 3 markets and 7 leaders.`,
  j9co:`Pengtai Consulting (Samsung Taiwan)`,
  j9th:`Product Features & Scenario-based Sales Training`,
  j9b1:`Created localized training on Galaxy phones and tablets, competitor comparisons and practical exercises for telecom and distribution channels, internal sales and VIP customers.`,
  j9b2:`Refined selling scenarios and exercises around product functions, customer needs and class feedback to help frontline staff translate technology into practical use.`,
  j4co:`Independent Consultant`,
  j4th:`Retail Operations & Training Consulting`,
  j4b1:`Designed training frameworks, onboarding and sales SOPs for SMEs and retail channels, translating brand strategy into practical materials and actions.`,
  j4b2:`Supported modular learning, scenario exercises and product-launch training; coordinated business owners and frontline staff on delivery and follow-up.`,
  j5co:`Bose`,
  j5th:`Field Coaching, Digital Learning & Sales Performance`,
  j5b1:`As the sole brand trainer based in Taiwan, supported 3 markets and integrated classroom and digital learning, increasing online learning participation from <b>18% to 95%</b> within five months (+77 percentage points).`,
  j5b2:`Coached a single Shin Kong Mitsukoshi store in Tainan, helping it achieve <b>2× sales by month two</b>; the successful Bose training case was shared at a global conference.`,
  j5b3:`Built onboarding, product experience and selling-skills content and performance dashboards; used shop data and observation to target coaching.`,
  j6co:`Fossil Group`,
  j6th:`Multi-brand Training, Succession & Employee Relations`,
  j6b1:`Oversaw training for <b>4 brands</b> (Fossil, Michael Kors, Emporio Armani and Skagen), establishing a <b>90-day</b> onboarding and floor-coaching pathway.`,
  j6b2:`Led PGP store-manager succession: <b>93 training participations and 45 successful assessments</b>; exam time reduced 45% and per-person assessment cost reduced 46%. Other markets learned from the first-year program.`,
  j6b3:`Wearables launch: <b>1,000+ units</b> in Q4 2016, NT$500,000 in one store in one day, 6% first-year Taiwan share (GfK); established 11 regional customer-service contacts and practical assessments.`,
  j6b4:`Secured <b>US$60,000</b> for Children Are Us Foundation, separate from a US$6,000 annual employee activity budget; 574 volunteer participations, 921 total hours and 88.8% participation rate. Taiwan foundation performance ranked #3 globally in 2017.`,
  j7co:`T STAR Telecom`,
  j7th:`4G & iPhone Launch Projects`,
  j7b1:`Coordinated an approximately <b>10-person project team</b> and handset brands; established training, store coverage and reporting, and produced SOPs for 3 sales scenarios (new plans, renewals, port-ins).`,
  j7b2:`Supported iPhone 6/6 Plus launch, training <b>220 seed sales staff</b>; the team sold 91 iPhones bundled with mobile plans in one evening on September 26, 2014.`,
  j8co:`Pengtai (Samsung Taiwan)`,
  j8th:`Retail Certification, E-learning & Consumer Education`,
  j8b1:`Built Taiwan-wide retail certification and Samsung Taiwan’s first retail e-learning from scratch; planned training for <b>1,500+ frontline staff</b> per new product launch.`,
  j8b2:`Oversaw a <b>37-person team</b>, initially 19 direct reports and later 5 direct trainers plus 32 indirect SRs; developed <b>11 seed selling-skills trainers</b>, with 432 passes across 8 courses in 2012.`,
  j8b3:`Independently planned, delivered and evaluated Samsung Academy, turning S and Note features into everyday use cases for <b>240+ consumer participations per month</b>. Taiwan market share rose from 17% to 47% (GfK); consumer education was one contributing factor.`,
  c_apac_leadershipt:`Bose | APAC Leadership Development`, c_apac_leadershipd:`Cross-cultural leadership and team trust.`, c_fossil_qt:`Fossil | Wearables Market Entry`, c_fossil_qd:`6% first-year Taiwan market share (GfK).`, c_foundationt:`Fossil Foundation | Social Impact & Employee Relations`, c_foundationd:`574 volunteer participations, strengthening employee relations.`, c_learn_with_galaxyt:`Samsung Academy | Consumer Education`, c_learn_with_galaxyd:`Everyday-use workshops, 240+ monthly participations.`, c_resume_creationt:`Vibe Coding | Personal Portfolio Workshop`, c_resume_creationd:`AI portfolio workshop for 40+ university students.`,
  c_esp32_panelt:`ESP32-S3 | Smart Control Panel Product Development`, c_esp32_paneld:`Independently developed and commercialized a smart control panel.`,   nav_about:`About`, nav_exp:`Experience`, nav_port:`Portfolio`, nav_skills:`Skills`, nav_contact:`Contact`,
  qp_esp32:`ESP32-S3 | Smart Control Panel Product Development`,
  badge:`Open to collaboration & consulting`,
  hero_title:`Turning frontline capability into <span class="hl">systems that scale</span>.`,
  hero_role:`Sr. Training Manager | Retail Operations & Sales Enablement | Talent Development`,
  hero_sub:`14+ years in consumer brands — seed trainer and certification systems, LMS, store SOPs, and Greater China / APAC training strategy. Now bringing AI adoption into retail operations and product delivery.`,
  cta_port:`View Portfolio`, cta_more:`Learn More`, cta_resume:`Download Resume`,
  photo_role:`Sr. Training Manager | Taipei, Taiwan`,
  stat1:`years in consumer brands`, stat2:`stores supported in training & operations`, stat3:`person team led`, stat4:`Greater China & APAC markets`,
  p1t:`Retail Operations`, p1d:`Store SOPs, organization and incentive design, service channels and operating rhythm that actually run on the floor.`,
  p2t:`Sales Enablement`, p2d:`Product-launch GTM, sales talk tracks and scenario training that turn product knowledge into closing behavior.`,
  p3t:`Talent Development`, p3d:`Seed trainer and certification systems, succession pipelines, LMS and digital learning ecosystems at scale.`,
  p4t:`AI Adoption & Product Delivery`, p4d:`Driving AI-assisted products and energy projects as PM, so non-technical partners can work confidently with AI.`,
  about_h:`About Me`,
  about_claim:`I speak Human, Business, and AI.<br />Unleashing Human Potential`,
  about_p1:`I believe technology's true value lies in making work more meaningful. For 14 years I have focused on unlocking human potential through systems and tools — from building Samsung's training ecosystem to support market-share growth, to Bose's Greater China training strategy, to reshaping organization and incentives across a traditional retail organization.`,
  about_p2:`My core is <b>retail operations, sales enablement and talent development</b>: seed trainer and certification systems, LMS build-out, and store SOPs and training linked to KPIs. Today I also drive AI-assisted products and energy projects as PM, designing <b>human–agent collaboration</b> workflows for non-technical teams.`,
  about_p3:`I bring a blend of rational system architecture and human-centric thinking to help organizations build efficient, people-first workplaces.`,
  about_link:`View Experience`,
  exp_h:`Experience`,
  port_h:`Featured Portfolio`, f_all:`All`,
  f_retail:`Retail Operations`,
  f_hr:`HR / Talent Development`,
  f_pm:`PM | Project Management`,
  f_ai:`AI Applications`, detail_btn:`View Details`,
  pr1cap:`stores`, pr1t:`Traditional Retail Organization & Talent System Redesign`, pr1d:`Seven-grade competency and pay framework.`,
  pr2t:`Bose Greater China Training Strategy`, pr2d:`57% faster content delivery; supported 103% of sales target.`,
  pr3t:`Samsung Master Trainer | Nationwide Retail Certification`, pr3d:`Nationwide retail certification and first retail e-learning.`,
  pr4t:`Fossil PGP | Retail Leadership Succession`, pr4d:`Retail leadership selection and succession system.`,
  pr5cap:`store rollout in progress`, pr5t:`EMS Energy Management | From Business Development to Digital Operations`, pr5d:`12 stores surveyed; driving EMS adoption.`,
  pr6t:`GCP Helper | AI Cloud Learning Assistant`, pr6d:`AI learning tool development and code commercialization.`,
  skills_h:`Core Competencies`,
  s1t:`Training Systems & Talent Development`, s1d:`From needs insight, seed trainer and certification systems to succession pipelines and learning-impact tracking — talent systems that scale.`,
  s2t:`Retail Operations & Sales Enablement`, s2d:`Store SOPs, organization and incentive design, product-launch GTM and sales training linked directly to store KPIs and revenue.`,
  s3t:`AI Adoption & Project Delivery`, s3d:`Driving AI-assisted products and cross-domain projects as PM, designing human–agent workflows that ship usable tools fast.`,
  notes_t:`Preview notes (remove before launch)`,
  notes_intro:`This is a preview and does not replace the live site yet. All legacy features are kept: trilingual switching, font-size switching, top navigation and footer, portfolio filtering and details, resume download, and back-to-top.`,
  notes_changed:`What changed in this version`,
  n1:`Positioning restored to Sr. Training Manager: retail operations, sales enablement, talent development, with AI adoption as differentiation.`,
  n2:`Added Dingju Energy Technology PM role (2025.09–Present); removed the old freelance framing and the 52.5% energy-saving claim.`,
  n3:`Triumph updated to a 7-person team, 192 stores and a 2-person service team; Fossil title corrected to Trainer, HR Training.`,
  n4:`Languages now switch instead of stacking three languages on one page; layout rebuilt around a stats bar, timeline and featured projects.`,
  n5:`Color theme finalized as C: light warm gray + burgundy; the theme switcher has been removed.`,
  n6:`Layout finalized as Layout 1: spacious; the layout switcher has been removed.`,
  n7:`Section order finalized: large hero (no photo) → four pillars → About (photo lives here) → Experience → Portfolio → Skills.`,
  n8:`Hero cleaned up: the oversized RICK SUNG strip removed so the stats read clearly.`,
  n9:`Positioning title updated to Sr. Training Manager (Sr. = Senior); the two Bose roles keep their original job titles without Sr.`,
  n10:`The open-to-collaboration badge moved from the top of the hero to beside the Download Resume button, as a clickable email button (mailto:ricksgtw@gmail.com).`,
  n11:`Hero button colors finalized as A warm gold: all four buttons solid warm gold; the color picker has been removed.`,
  n12:`Hero image comparison version: burgundy base with golden light-ribbon artwork on the right, darkened on the left for headline clarity; use the top-right With image / No image toggle to compare, removed once finalized.`,
  n13:`95-point upgrade: editorial serif headlines, calmer darkened hero image with count-up stats, pillars as editorial columns, experience as a timeline, unified burgundy-toned portfolio covers, dark burgundy skills panel and footer bookend, scroll-reveal motion; these notes are now collapsible.`,
  n14:`Mobile reading pass: hero no longer forced to full screen, headline fits whole lines without orphans, the four buttons become an equal-height 2×2 grid, line-height and spacing tightened, photo in a wider crop, larger tap targets for menu and filters; desktop unchanged.`,
  notes_pending:`For your confirmation`,
  pnd2:`Photo carried over from the old site — replace with a new one?`,
  pnd3:`Resume download still points to the old Google Drive folder — update to the latest file?`,
  pnd4:`Approve the project template (Triumph sample + Bose page) and bottom quick nav? Once approved, the remaining 10 project pages follow this template.`,
  n15:`One project sample page is done: Triumph organization & incentive redesign for 192 stores, on the same template as home (same top nav plus a back-home button, shorter burgundy hero with stats bar, overview, interactive model, related projects, dark burgundy Let's Connect footer). Both home and project pages now carry the same themed bottom quick nav linking to every home section; the Projects button opens the full list of 12 projects (sample enterable, the rest pending template rollout; PGP is now included in the list). Once approved, the remaining 11 pages follow this template.`,
  back_home:`Back to Home`, sample_btn:`View Project Sample`,
  qn_home:`Home`, qn_projects:`Projects`,
  qp_title:`All Projects`, qp_note:`13 projects · all integrated, tap any to open`,
  qp_sample_tag:`Project page · tap to enter`, qp_pending:`Project page · tap to enter`,
  qp_org:`Traditional Retail Organization & Talent System Redesign`, qp_apac:`Bose | APAC Leadership Development`, qp_npl:`Bose Greater China Training Strategy`,
  qp_sss:`Samsung Master Trainer | Nationwide Retail Certification`, qp_fossil:`Fossil | Wearables Market Entry`, qp_pgp:`Fossil PGP | Retail Leadership Succession`,
   qp_ems:`EMS Energy Management | From Business Development to Digital Operations`, qp_gcp:`GCP Helper | AI Cloud Learning Assistant`,
  qp_galaxy:`Samsung Academy | Consumer Education`, qp_foundation:`Fossil Foundation | Social Impact & Employee Relations`, qp_resume:`Vibe Coding | Personal Portfolio Workshop`, qp_esp32:`ESP32-S3 | Smart Control Panel Product Development`,
  pj_title:`Traditional Retail Organization & Talent System Redesign`,
  pj_lede:`How can retailers identify and develop leadership potential when job grades, pay and skills are disconnected?<br>I designed seven job grades and a competency assessment system to support pay alignment and succession.`,
  pj_related_btn:`Related Projects`, pj_related_h:`Related Projects`,
  pj_stat1:`stores and counters supported`, pj_stat2:`competency-based job grades`,
  pj_stat3:`pilot stores assessed`, pj_stat4:`learners in training programs`,
  pj_over_h:`Project Overview`,
  pj_over_p1:`Strong sales performance, store operations and people leadership are different capabilities. Tenure or personal sales alone cannot determine management potential. How can clearer job grades, competency standards and rewards establish a sustainable succession pipeline?`,
  pj_over_p2:`Led the organization redesign project, designed the grading structure, competency standards and assessment criteria, discussed grades and compensation with leadership and HR, and conducted pilot evaluations with regional managers.`,
  pj_info_role_k:`Role`, pj_info_role:`Assistant Manager, Retail Sales`,
  pj_info_period_k:`Period`, pj_info_scope_k:`Scope`, pj_info_scope:`192 stores and counters · 7 job grades · 5 pilot stores`,
  pj_info_cat_k:`Category`,
  pj_appr_h:`Strategy & Execution`,
  pj_s1t:`Job grades | Build a succession path`, pj_s1d:`Define seven grades, distinguishing sales expertise, coaching and store management responsibilities.`,
  pj_s2t:`Competencies | Identify talent using evidence`, pj_s2d:`Assess sales planning, performance analysis, coaching and allocation of store duties. Use available store training spaces, small-group sessions, EdApp, regional managers and seed instructors to deliver training.`,
  pj_s3t:`Compensation | Align responsibility and rewards`, pj_s3d:`Propose distinct base pay, performance incentives and grade-linked responsibilities to support capability growth.`,
  pj_model_h:`The Grade × Competency × Salary Model`,
  pj_model_intro:`Define job grades, assess and develop competencies, then align compensation with role responsibilities. These three elements form one talent system.`,
  pj_sim_h:`Interactive Simulator: Capability & Pay by Role Level`,
  pj_sim_intro:`Select a role level to see how its core responsibilities, capability mix and compensation structure connect. Illustrative model.`,
  pj_m1t:`Grade`, pj_m2t:`Competency`, pj_m3t:`Salary`,
  pj_m1h:`Grade: a visible promotion path`, pj_m1d:`Define each role level, scope of responsibility and expected behaviors to create transparent promotion criteria.`,
  pj_m2h:`Competency: training aimed at the gap`, pj_m2d:`Design assessments, training and coaching around each grade’s required competencies, aligning development with promotion criteria.`,
  pj_m3h:`Salary: reward bound to growth`, pj_m3d:`Propose aligning base pay and performance incentives with grade responsibilities so capability development has a clear reward pathway.`,
  pj_out_h:`Outcomes`,
  pj_o1h:`System design`, pj_o2h:`Talent assessment`, pj_o3h:`Learning delivery`,
  pj_o1:`Designed seven job grades, competency standards and compensation alignment to establish consistent assessment and succession criteria.`,
  pj_o2:`Selected five pilot stores and assessed candidates with regional managers to validate the assessment approach in practice.`,
  pj_o3:`Supported over 400 learners through classroom and digital learning. The grading system remained at pilot stage; it was not rolled out nationwide.`,
  pj_rel_h:`Related Projects`,
  view_project_btn:`View Project Page`, qp_done_tag:`Project page · tap to enter`,
  n16:`Second project page done: Bose Greater China Training Strategy, on the same template as home and the Triumph sample (shorter burgundy hero with stats bar, overview, approach, interactive strategy model, outcomes, related projects, Let's Connect footer). Enter it from the portfolio Bose card, the Triumph page's related projects, or the bottom quick nav Projects list. The remaining 10 pages are pending.`,
  bx_title:`Bose Greater China<br />Training Strategy`,
  bx_lede:`How can four trainers support new product launches across Greater China's different markets?<br>Through cross-market collaboration, talent development and launch governance, I turned training into a replicable commercial capability.`,
  bx_stat1:`Annual sales target attainment`, bx_stat2:`Training participant instances`, bx_stat3:`Shorter content delivery time`, bx_stat4:`Distributor store network`,
  bx_over_p1:`The challenge in Greater China training was not a shortage of courses, but <b>different market rhythms, channel-specific issues and tight launch timelines: training that cannot keep up with business goals rarely becomes real business results.</b> The real challenge was ensuring frontline sales staff mastered both product knowledge and selling skills before launch — and turned both into sales action.`,
  bx_over_p2:`I managed four direct-report trainers and coordinated direct-store, distributor and e-commerce training across mainland China, Taiwan, Hong Kong and Macau, while personally teaching selling skills and coaching in stores. Building on talent development and performance-tracking experience, I redesigned how regional training was divided and executed.`,
  bx_over_p3:`More importantly, the frontline became a source of insight: sales data and field observations informed regional sales strategy, content updates and market feedback to headquarters. This strategy built on earlier Taiwan/Hong Kong/Macau hands-on experience in onboarding, coaching, soft-skills and TTT courses, and store performance tracking. I then developed channel-specific store managers and distributor instructors, and phased unreleased-product disclosure in Asia by NDA and local launch timing, linking regional strategy to practical methods and implementation systems.`,
  bx_info_scope:`Greater China · NPL & training strategy · Content Team / LMS`,
  bx_role_val:`Training Manager, Greater China · Project Owner & Training Lead`,
  bx_comp_k:`Key Competencies`, bx_tag1:`#NewProductLaunch`, bx_tag2:`#EnablementPlanning`, bx_tag3:`#CrossFunctionalLeadership`, bx_tag4:`#MarketAnalysis`, bx_tag5:`#NPL`,
  bx_challenge_h:`The Challenge`,
  bx_strategy_h:`My Responsibility`,
  bx_foundation_h:`Implementation Foundation`,
  bx_s1t:`Align with business goals before scheduling training`, bx_s1d:`Align training with sales and launch rhythms first. Prioritize projects by importance and urgency, remove low-value work and make owners, progress and results visible through a dashboard.`,
  bx_s2t:`Bring frontline insight back to the region and HQ`, bx_s2d:`Use each market's sales data and field observations to prioritize launch content and coaching. Share Product Overview and video production across three markets, then localize to balance standards with customer needs.`,
  bx_s3t:`Launch readiness and channel enablement`, bx_s3d:`Plan unreleased-product training according to local distribution and launch timing; use manager competency standards, TTT, distributor instructors and assessments to equip frontline teams and partners to execute independently.`,
  bx_model_h:`Strategy & Execution`,
  bx_model_intro:`Strategy Alignment × Learning Ecosystem × Launch Readiness`,
  bx_m1t:`Strategy Alignment`, bx_m2t:`Learning Ecosystem`, bx_m3t:`Launch Readiness`,
  bx_m1h:`Strategy Alignment | Making a Four-Person Team Go Further`, bx_m1d:`Projects were prioritized by sales impact, importance and urgency, with a dashboard integrating progress and results. New-product briefings (Product Overview) and videos moved to shared production with local adaptation, cutting delivery from about seven weeks to three.`,
  bx_m2h:`Learning Ecosystem | Channels That Can Train Themselves`, bx_m2d:`I integrated the content team and LMS, and built store-manager competency standards, individual coaching and seed-trainer development (TTT). A distributor with 400+ stores was helped to build its own instructor, content and assessment systems, shifting the brand team from direct teaching to coaching and quality oversight.`,
  bx_m3h:`Launch Readiness | Every Market Ready in Time`, bx_m3d:`I coordinated unreleased-product training across Asian markets under confidentiality agreements (NDA), disclosure authorization and local distribution timing. Trainer and channel readiness was tracked, and frontline sales results and customer feedback were fed back into content and regional decisions.`,
  bx_o1:`During the pandemic, Greater China achieved its annual sales target; the team delivered 132 courses supporting sales across markets.`,
  bx_o2b:`7 → 3 weeks`, bx_o2:`Content and video delivery shortened from about seven weeks to three, while keeping local adaptation flexibility.`,
  bx_o3:`A major distributor built its own training system, shifting the brand team from direct teaching to talent development and quality oversight.`,
  bx_radar_h:`Portfolio Management`, bx_radar_d:`One selling approach does not fit every product. Select a category to explore how listening experiences, demonstrations and coaching are designed around product features, audiences and usage scenarios. Radar values are illustrative.`,
  bx_weight:`Illustrative weight`, bx_flow_h:`NPL Management Process`, bx_adv_h:`Core Competitive Advantages`,
  bx_out_business:`Business Support`,
  bx_out_efficiency:`Operational Efficiency`,
  bx_out_talent:`Talent & Channel Development`,
  bx_flow_intro:`From product planning to launch in each market`,
  bx_sim_h:`If You Were the Regional Training Lead?`, bx_sim_sub:`Choose a market scenario, then decide the training and sales strategy to see the possible impact of different decisions. This exercise is illustrative, not actual performance.`,
  bx_insight_h:`My Management Belief`,
  bx_insight:`Product is strategy: turn technology into value customers can truly feel; let trainers develop managers, and managers build a stronger frontline.`,
  n18:`All 12 project pages completed page by page against the originals: each now has the right rail (page sections, Created By, Project Info, competencies, strategic insight) and its original simulator/interactive (ORID, leadership diagnostic, ESCO calculator, Wear OS watch, empathy, GSP demo, S Pen canvas, prompt/chat replay, timed pitch, Learning ROI); on phones the rail becomes a wrapping top nav.`,
  n17:`Bose page completed: product portfolio radar (four switchable categories), the five-step NPL management path, eight competitive advantages, the NPL launch simulator (market intelligence → strategic intervention → business outcome; three scenarios, two options each) and the strategic reflection were ported from the original GitHub page (project_npl_sound) into the burgundy + gold template with trilingual sync; the original green accents became warm gold.`,
  foot_h:`Get in Touch`,
  foot_p:`If you have a collaboration opportunity, a consulting need, or simply want to talk about training, retail operations and AI adoption, feel free to contact me.`,
  foot_email:`Click to send`,
  foot_built:`This website was built through AI human–machine collaboration.`
},
"zh-CN": {
  c_anant:`安安｜AI 辅助学习与知识整理`, c_anand:`让学员用 AI 理解、整理与复习。`, qp_anan:`安安｜AI 辅助学习与知识整理`,
  j1co:`鼎洰能源科技`,
  j1th:`商务开发、EMS 导入与 AI 应用`,
  j1b1:`开发连锁电器渠道 EMS 合作案，整合 ESCO 商业模式与 PoC；<b>首批 12 店现场勘查及数据收集全部完成</b>，预计 2027 年 1 月安装及上线。`,
  j1b2:`整合 <b>6 店</b>用电与面积数据，制作 <b>10 店</b>能源仪表板原型；打造多院区 AI 电费账单 OCR 工作流，建立 <b>5 类</b>结构化数据表，支持需量、电价及排碳分析。`,
  j1b3:`将以往新品上市、数字学习与流程验收经验用于 AI 辅助独立开发：<b>3 项产品、2 项商业成交</b>（ESP32-S3 面板、GCP Helper 源代码）；安安整合语音识别与 AI 笔记。`,
  j1b4:`GCP Helper 具 <b>7 种语系、20 种界面主题、20+ 学习笔记</b>及 Notion 学习模板，将教育训练经验转化为可使用的产品。`,
  j1b5:`同期个人教学：为 <b>40+ 位大学生</b>开设 <b>6 堂、18 小时</b> AI 作品集实作课程，从访谈、资料库到开发、测试及免费部署。另协助跨境汽车平台的网站改造与验收，持续进行中。`,
  j2co:`Triumph Taiwan`,
  j2th:`零售营运、组织发展与流程改善`,
  j2b1:`直属 <b>7 人（客服 2 人、电访 5 人）</b>，支持全台 <b>192 家门店及柜点</b>，整合实体课程、EdApp 与种子讲师，支持 400+ 学员。`,
  j2b2:`设计 <b>7 级职级、能力与薪酬联动制度</b>，与区域主管完成 5 店试评，建立接班人才识别及培育依据。`,
  j2b3:`运用 Power BI 诊断门店业绩及会员转化，追踪 11 店，其中 9 店会员注册率同比高出 <b>25–50 个百分点</b>；参与 91APP 会员流程改善，W18–24 新增会员同比增加 374 人（3.94%）。`,
  j2b4:`建立会员电访策略及 SOP，7 个月团队累计 53,965 通电话、17,091 通接通、551 笔预约、311 笔成交，预约回店成交额 <b>NT$2,117,878</b>。`,
  j2b5:`改善付款前后确认与客服作业流程，通过 Qualtrics 协调区域主管，全部结案 <b>47 件客诉（100%）</b>。`,
  j2b6:`参与全台 POS 优化、测试、翻译与一线培训，结账由 10 步降为 6 步，<b>减少 40% 操作步骤</b>。`,
  j3co:`Bose`,
  j3th:`大中华区培训战略与销售赋能`,
  j3b1:`管理 <b>4 位直属 Trainer</b>，统筹直营、经销、电商及教材；区域团队完成 <b>132 堂课、4,467 培训人次</b>，疫情期间支持年度业绩目标达成 103%。`,
  j3b2:`跨 3 个市场共用 Product Overview 与视频，各市场本地化、以仪表板管理交付；由 7 周缩至 3 周，<b>缩短约 57% 交付周期</b>。`,
  j3b3:`建立店长能力标准、带教与 TTT，协助拥有 <b>400+ 门店</b>的大型经销商建立自主讲师、教材与评核制度，转向原厂辅导及品质监督。`,
  j3b4:`依市场时程规划新品上市培训，代表新品培训系列累计 <b>1,421 人次</b>；与 HR 合作推动跨文化领导力培育，涵盖 3 个市场、7 位主管。`,
  j9co:`鹏泰顾问（Samsung Taiwan）`,
  j9th:`产品功能与场景销售培训`,
  j9b1:`针对 Galaxy 手机、平板设计本地化产品、竞品比较及实作教材，支持电信渠道、经销商、内部业务与 VIP 客户。`,
  j9b2:`依产品功能、顾客需求与课堂反馈优化销售场景及演练，让一线能将技术转化为实际应用。`,
  j4co:`独立顾问`,
  j4th:`零售营运与培训顾问项目`,
  j4b1:`依中小企业及零售渠道需求规划培训架构、新人与销售 SOP，将品牌策略转为可执行的教材与行动。`,
  j4b2:`支持模块化课程、场景演练与新品上市培训，协调业主与一线人员，依需求规划项目执行及成效追踪。`,
  j5co:`Bose`,
  j5th:`现场带教、数字学习与业绩提升`,
  j5b1:`担任台湾唯一原厂 Trainer，支持台港澳 3 个市场；整合实体与数字学习，5 个月内线上学习参与率 <b>18% → 95%</b>（+77 个百分点）。`,
  j5b2:`在台南新光三越单一门店亲自带教与销售辅导，<b>第二个月业绩达原先 2 倍</b>，成为 Bose 成功培训案例，受邀在全球大会分享。`,
  j5b3:`建立新人、产品体验与销售技巧教材及绩效仪表板，依门店数据与现场观察安排补训及辅导。`,
  j6co:`Fossil Group`,
  j6th:`跨品牌培训、接班制度与员工关系`,
  j6b1:`统筹 Fossil、Michael Kors、Emporio Armani、Skagen <b>4 大品牌</b>的培训，建立 <b>90 天</b>新人学习路径及门店带教。`,
  j6b2:`主导 PGP 店长／副店长接班培育：<b>93 培育人次、45 考核通过人次</b>；考试时间缩短 45%、每人考核成本降低 46%，首年吸引其他国家取经。`,
  j6b3:`智能穿戴新品上市：2016 Q4 单季销售 <b>1,000+ 件</b>，单一门店单日 NT$500,000，首年台湾市占 6%（GfK）；建立全台 11 个区域客服窗口与实机考核。`,
  j6b4:`为喜憨儿基金会争取 <b>US$60,000</b> 公益资金，另有每年 US$6,000 员工活动预算；累计 574 志愿者人次、共 921 小时，参与率 88.8%，2017 年基金会绩效全球第三。`,
  j7co:`T STAR Telecom`,
  j7th:`4G 与 iPhone 上市项目`,
  j7b1:`协调约 <b>10 人项目团队</b>及手机原厂，建立顾问选训、驻点与回报机制，编制新申办、续约、携码 3 类销售 SOP。`,
  j7b2:`支持 iPhone 6／6 Plus 上市，培训 <b>220 位种子销售人员</b>；2014.09.26 团队单晚售出 91 部搭配号码方案的 iPhone。`,
  j8co:`第一企划鹏泰（Samsung Taiwan）`,
  j8th:`渠道认证、零售 E-learning 与消费者教育`,
  j8b1:`从零建立全台渠道认证与三星台湾首个零售 E-learning；每次新品上市规划 <b>1,500+ 人</b>渠道培训规模。`,
  j8b2:`统筹 <b>37 人团队</b>，初期 19 位直属，后期 5 位直属 Trainer、32 位间接 SR；培育 <b>11 位销售技巧种子讲师</b>，2012 年 8 场课程、432 人通过评核。`,
  j8b3:`独立规划、执行与评估三星学园，将 S、Note 系列功能融入生活场景，全台每月 <b>240+ 消费者人次</b>；同期台湾市占 17% → 47%（GfK），消费者教育是支持增长的因素之一。`,
  c_apac_leadershipt:`Bose｜亚太区领导力发展`, c_apac_leadershipd:`跨文化领导力与团队信任培养。`, c_fossil_qt:`Fossil｜智能穿戴市场导入`, c_fossil_qd:`首年台湾市占 6%（GfK）。`, c_foundationt:`Fossil Foundation｜公益与员工关系维护`, c_foundationd:`574 志愿者人次，深化员工关系。`, c_learn_with_galaxyt:`Samsung｜三星学园`, c_learn_with_galaxyd:`生活场景教学，每月 240+ 人次。`, c_resume_creationt:`Vibe Coding｜个人作品集实作教学`, c_resume_creationd:`40+ 位大学生的 AI 作品集实作课程。`,
  c_esp32_panelt:`ESP32-S3｜智能控制面板产品开发`, c_esp32_paneld:`智能控制面板独立开发并商业化。`,   nav_about:`关于`, nav_exp:`经历`, nav_port:`作品集`, nav_skills:`技能`, nav_contact:`联系我`,
  qp_esp32:`ESP32-S3｜智能控制面板产品开发`,
  badge:`开放合作及咨询`,
  hero_title:`把前线能力，<br />做成<span class="hl">可复制的系统</span>。`,
  hero_role:`Sr. Training Manager｜零售营运与销售赋能｜人才发展`,
  hero_sub:`14 年以上消费品牌经验，从种子讲师与认证制度、LMS、门市 SOP 到大中华区与 APAC 跨市场培训策略；现在把 AI 导入带进零售现场与产品实作。`,
  cta_port:`浏览精选作品`, cta_more:`了解更多`, cta_resume:`下载简历`,
  photo_role:`Sr. Training Manager｜Taipei, Taiwan`,
  stat1:`年消费品牌经验`, stat2:`间门市培训与营运支持`, stat3:`人团队带领经验`, stat4:`大中华区与亚太跨市场`,
  p1t:`零售营运`, p1d:`门市 SOP、组织与激励制度、客服渠道与营运节奏，让标准在现场真的跑得动。`,
  p2t:`销售赋能`, p2d:`新品上市 GTM、销售话术与情境训练，把产品知识转成成交行为。`,
  p3t:`人才发展`, p3d:`种子讲师与认证制度、接班梯队、LMS 与数字学习生态，规模化培养前线。`,
  p4t:`AI 导入与产品实作`, p4d:`以 PM 角色推进 AI 辅助产品与能源项目，让非技术伙伴也能驾驭 AI 工作流。`,
  about_h:`关于我`,
  about_claim:`I speak Human, Business, and AI.<br />释放组织的「人」之潜能`,
  about_p1:`我深信，科技的终极价值在于让工作更有意义。过去 14 年，我致力于透过制度与工具「释放人才价值」——从 Samsung 的培训体系建构带动市占成长、Bose 的大中华区培训战略，到传统零售的组织与激励重塑，我深知真正的转型源于对「人」的深刻理解。`,
  about_p2:`我的核心是<b>零售营运、销售赋能与人才发展</b>：设计种子讲师与认证制度、建置 LMS、把门市 SOP 与培训连结到 KPI。现在我也以 PM 角色推进 AI 辅助产品与能源项目，设计流畅的<b>人机协作工作流</b>，让非技术伙伴也能自信驾驭 AI。`,
  about_p3:`我期待将「理性的系统架构」与「感性的人本思维」带入您的组织，共同打造高效且具温度的未来职场。`,
  about_link:`查看完整经历`,
  exp_h:`工作经历`,
  port_h:`精选项目与作品`, f_all:`全部`, f_retail:`Retail Operations｜零售营运`, f_hr:`HR / Talent Development｜人才发展`, f_pm:`PM｜项目管理`, f_ai:`AI｜AI 应用`, detail_btn:`查看详情`,
  pr1cap:`间门市`, pr1t:`传统零售组织与人才制度重塑`, pr1d:`七级职级、能力与薪酬制度设计。`,
  pr2t:`Bose 大中华区培训战略`, pr2d:`教材交付时间缩短 57%，支持业绩目标达成 103%。`,
  pr3t:`Samsung Master Trainer｜全台渠道认证制度`, pr3d:`全台渠道认证制度与首个零售 E-learning。`,
  pr4t:`Fossil PGP｜零售接班人才发展`, pr4d:`建立零售管理人才选拔与接班制度。`,
  pr5cap:`店导入进行中`, pr5t:`EMS 能源管理｜从商务开发到数字运营`, pr5d:`12 店完成现场勘查与数据收集，推动 EMS 导入。`,
  pr6t:`GCP Helper｜AI 云端学习助手`, pr6d:`AI 学习工具开发与代码商业化。`,
  skills_h:`核心职能`,
  s1t:`培训体系与人才发展`, s1d:`从需求洞察、种子讲师与认证制度，到接班梯队与学习成效追踪，建置可规模化的人才系统。`,
  s2t:`零售营运与销售赋能`, s2d:`门市 SOP、组织与激励制度、新品上市 GTM 与销售训练，让培训直接连结门市 KPI 与营收。`,
  s3t:`AI 导入与项目实作`, s3d:`以 PM 角色推进 AI 辅助产品与跨域项目，设计人机协作工作流，快速把想法落地为可用工具。`,
  notes_t:`新版预览说明（正式上线前移除）`,
  notes_intro:`这是新版预览，尚未取代正式站。旧版功能全数保留：三语切换、字级切换、顶部导航与页尾、作品筛选与详情、简历下载、回到顶部。`,
  notes_changed:`这版更新了什么`,
  n1:`定位改回 Sr. Training Manager 主轴：零售营运、销售赋能、人才发展，AI 导入为差异化。`,
  n2:`新增鼎洰能源科技 PM（2025.09–Present），移除旧版「自由接案」与 52.5% 节能率说法。`,
  n3:`Triumph 更新为 7 人团队、192 间门市、2 人客服团队；Fossil 职称改为 Trainer, HR Training。`,
  n4:`三语改为切换显示，不再三语挤在同一页；版面改为数据条＋时间轴＋精选项目。`,
  n5:`配色已定版 C：浅暖灰＋酒红，沉稳正向；配色切换列已移除。`,
  n6:`排版已定版型一：宽松留白；排版切换列已移除。`,
  n7:`区块顺序定版：大 Hero（不放照片）→ 四大核心 → 关于我（照片在这里）→ 经历 → 作品集 → 技能。`,
  n8:`Hero 已整理：下方超大 RICK SUNG 字条移除，数据条更清楚。`,
  n9:`定位职称改为 Sr. Training Manager（Sr. 全名 Senior，资深）；Bose 两段经历维持当年实际职称，未加 Sr.。`,
  n10:`「开放合作及咨询」由 Hero 上方移到「下载履历」按钮旁，并改为可点击按钮，链接 email（mailto:ricksgtw@gmail.com）。`,
  n11:`Hero 四个按钮配色已定版 A 暖金：四颗全部满版实心暖金；配色挑选列已移除。`,
  n12:`Hero 加图片比较版：酒红底＋右侧金色光纹背景图，左侧压暗保标题清晰；右上角可切换「有图／无图」直接比较，定版后移除切换。`,
  n13:`95 分升级：编辑风衬线标题、Hero 图片压暗沉稳化＋数字计数动画、四大核心改编辑栏、经历改时间轴、作品封面统一酒红调、技能与页尾改深酒红收尾、滚动浮现动画；本说明框改为可收合。`,
  n14:`手机阅读版：Hero 不再强制满屏、标题整行放得下不再落单字、四颗按钮改 2×2 等高、行高与留白收紧、照片改横幅比例、选单与筛选等点击区放大；桌机版不变。`,
  notes_pending:`待你确认`,
  pnd2:`照片沿用旧站版本，是否换新照片？`,
  pnd3:`简历下载沿用旧站 Google Drive 链接，是否换最新版档案？`,
  pnd4:`项目页模板（Triumph 样本＋Bose 页）与底部快速导航是否定版？定版后套其余 10 个项目页。`,
  n15:`项目页样本完成一页：传统零售组织与人才制度重塑，套主页同模板（同顶部 nav＋回首页、较矮的酒红 Hero＋数据条、总览、主体模型互动、相关项目、Let's Connect 深酒红页尾）；主页与项目页底部都有同主题快速导航，连到主页各区块，点「项目」展开 12 个项目清单（样本可进，其余 10 页也已整合；PGP 已补进清单）。定版后依此模板套其余 11 页。`,
  back_home:`回首页`, sample_btn:`查看项目页样本`,
  qn_home:`首页`, qn_projects:`项目`,
  qp_title:`全部项目`, qp_note:`13 个项目 · 全部已整合，点哪个跳哪个`,
  qp_sample_tag:`项目页 · 点我进入`, qp_pending:`專案頁 · 點我進入`,
  qp_org:`传统零售组织与人才制度重塑`, qp_apac:`Bose｜亚太区领导力发展`, qp_npl:`Bose 大中华区培训战略`,
  qp_sss:`Samsung Master Trainer｜全台渠道认证制度`, qp_fossil:`Fossil｜智能穿戴市场导入`, qp_pgp:`Fossil PGP｜零售接班人才发展`,
   qp_ems:`EMS 能源管理｜从商务开发到数字运营`, qp_gcp:`GCP Helper｜AI 云端学习助手`,
  qp_galaxy:`Samsung｜三星学园`, qp_foundation:`Fossil Foundation｜公益与员工关系维护`, qp_resume:`Vibe Coding｜个人作品集实作教学`, qp_esp32:`ESP32-S3｜智能控制面板产品开发`,
  pj_title:`传统零售组织与人才制度重塑`,
  pj_lede:`当零售职级、薪资与能力缺乏联动，如何辨识并培养具管理潜力的人才？<br>我设计七级职级与能力评估制度，建立薪酬联动及接班依据。`,
  pj_related_btn:`看相关项目`, pj_related_h:`相关项目`,
  pj_stat1:`家门店及柜点支持`, pj_stat2:`级职级能力标准`,
  pj_stat3:`家门店完成试评`, pj_stat4:`学员培训规模`,
  pj_over_h:`项目总览`,
  pj_over_p1:`门店销售能力、店务规划及带人能力并不相同，年资与业绩也不等于管理能力。当职级与薪酬缺乏清楚的能力标准，如何辨识真正具备管理潜力的人才，建立持续接班的组织？`,
  pj_over_p2:`担任组织改造项目负责人，设计职级架构、能力标准及评分方式，与主管及 HR 讨论职级与薪酬，并与区域经理共同试评。`,
  pj_info_role_k:`Role`, pj_info_role:`Assistant Manager, Retail Sales`,
  pj_info_period_k:`Period`, pj_info_scope_k:`Scope`, pj_info_scope:`192 家门店及柜点 · 7 级职级 · 5 家门店试评`,
  pj_info_cat_k:`Category`,
  pj_appr_h:`战略与执行`,
  pj_s1t:`职级｜建立人才接班路径`, pj_s1d:`设计七级职级制度，区分销售专业、带教与店务管理责任，让具有管理潜力的人员有清楚的晋升方向。`,
  pj_s2t:`能力｜用证据辨识人才`, pj_s2d:`建立包含业绩规划、绩效分析、人员带教及店务分配的评核标准。盘点既有门店作为教学空间，通过分批实体课与 EdApp、区域经理及种子讲师完成培训。`,
  pj_s3t:`薪资｜让责任与报酬连动`, pj_s3d:`提出让基本薪资、绩效奖金及职级责任清楚区分的制度设计，使能力成长与报酬方向一致。`,
  pj_model_h:`职级 × 能力 × 薪资 连动模型`,
  pj_model_intro:`先定义职级，再评估及培养能力，最后让薪酬与职级责任联动。三个元素构成同一套人才制度。`,
  pj_sim_h:`互动模拟：不同职级的能力与薪酬`,
  pj_sim_intro:`选择职级，查看该职级的核心职责、能力分布与薪酬结构如何连动。本演练为制度示意。`,
  pj_m1t:`职级`, pj_m2t:`能力`, pj_m3t:`薪资`,
  pj_m1h:`职级：看得见的晋升路径`, pj_m1d:`清楚定义各级职位、责任范围与期待行为，建立透明的晋升标准。`,
  pj_m2h:`能力：培训对准缺口`, pj_m2d:`以职级能力要求设计评估、培训及带教，让人才发展与晋升条件一致。`,
  pj_m3h:`薪资：诱因与成长绑定`, pj_m3d:`规划基本薪资、绩效奖金与职级责任联动，让能力成长有明确的报酬方向。`,
  pj_out_h:`成果`,
  pj_o1h:`制度建构`, pj_o2h:`人才评估`, pj_o3h:`培训落地`,
  pj_o1:`完成七级职级、能力标准及薪酬联动规划，提供一致的人才评估与接班依据。`,
  pj_o2:`选定五家门店，与区域经理共同试评，验证评估方式与实践适用性。`,
  pj_o3:`通过分批实体及数字学习支持 400 多位学员。职级制度仍在试评阶段，未全台正式导入。`,
  pj_rel_h:`相关项目`,
  view_project_btn:`查看项目页`, qp_done_tag:`项目页 · 点我进入`,
  n16:`第二页项目页完成：Bose 大中华区培训战略，套主页与 Triumph 样本同模板（较矮酒红 Hero＋数据条、总览、做法、战略模型互动、成果、相关项目、Let's Connect 深酒红页尾）；可从作品集 Bose 卡片、Triumph 页相关项目、或底部快速导航「项目」清单进入。其余 10 页待套用。`,
  bx_title:`Bose 大中华区<br />培训战略`,
  bx_lede:`四位培训讲师，如何支撑大中华区不同市场的新品上市？<br>我以跨市场协作、人才培育及上市治理，让培训成为可复制的商业能力。`,
  bx_stat1:`年度业绩目标达成率`, bx_stat2:`培训人次`, bx_stat3:`教材交付时间缩短`, bx_stat4:`经销商门店网络规模`,
  bx_over_p1:`大中华区培训的难题，不在课程不够多，而在<b>各市场节奏不同、各渠道有自己的问题、上市时程紧，培训若跟不上商业目标，就难以转化为实际的业务成果。</b>真正的挑战，是让一线销售人员在新品上市前掌握产品知识与销售技巧，并将两者转化为实际销售行动。`,
  bx_over_p2:`管理四位直属讲师，统筹中国及台港澳的直营、经销与电商培训，并亲自教授销售技巧及进行门店带教。以人才培育与绩效追踪经验为基础，重新设计区域培训的分工与执行标准。`,
  bx_over_p3:`更重要的是把一线变成洞察来源：整理业绩与现场观察，作为区域销售策略、教材更新与总部市场反馈的依据。这套战略建立在先前台港澳市场的实作基础上，包括新人 Onboarding、教练制度、软技能与 TTT 课程，以及门店绩效追踪。进一步依各渠道需求培养店长与经销商讲师，并将亚洲未上市新品信息依 NDA、各市场上市进度分阶段披露，让区域策略有现场方法与执行制度支撑。`,
  bx_info_scope:`大中华区 · NPL 与培训战略 · Content Team / LMS`,
  bx_role_val:`Training Manager, Greater China · Project Owner & Training Lead`,
  bx_comp_k:`核心能力`, bx_tag1:`#新品上市`, bx_tag2:`#赋能规划`, bx_tag3:`#跨部门领导`, bx_tag4:`#市场分析`, bx_tag5:`#NPL`,
  bx_challenge_h:`挑战`,
  bx_strategy_h:`我的责任`,
  bx_foundation_h:`实作基础`,
  bx_s1t:`先对齐商业目标，再排培训`, bx_s1d:`培训先对齐业绩与上市节奏。以重要性和紧迫性排序项目，删减低效益工作，并用仪表板让责任人、进度与成果透明。`,
  bx_s2t:`一线洞察，带回区域与总部`, bx_s2d:`以各市场的业绩与现场观察决定新品教材及带教重点；三区共制 Product Overview 与影片，各自依语言与文化本地化，兼顾标准与顾客需求。`,
  bx_s3t:`上市准备度与渠道赋能`, bx_s3d:`依市场铺货与上市时程规划未上市新品培训，并以店长能力标准、TTT、经销商讲师制度及评核，让一线与渠道具备自行落地的能力。`,
  bx_model_h:`战略与执行`,
  bx_model_intro:`战略对齐 × 学习生态 × 上市检核`,
  bx_m1t:`战略对齐`, bx_m2t:`学习生态`, bx_m3t:`上市检核`,
  bx_m1h:`战略对齐｜让四人团队发挥更大效益`, bx_m1d:`以业绩、重要性与紧迫性排序项目，透过仪表板整合进度及成果。新品简报（Product Overview）与影片改为共同制作、各市场本地化，交付由约七周缩至三周。`,
  bx_m2h:`学习生态｜让渠道自己具备培训能力`, bx_m2d:`整合内容团队与 LMS，建立店长能力标准、个别辅导及种子讲师培育（TTT）。协助拥有 400 多家门店的经销商建立讲师、教材与评核制度，原厂由直接授课转向辅导与品质监督。`,
  bx_m3h:`上市检核｜让各市场在正确时间前做好准备`, bx_m3d:`统筹亚洲市场未上市新品培训，依保密协议（NDA）、信息披露权限及各市场铺货时程安排培训。追踪讲师与渠道准备度，将一线业绩和顾客反馈带回教材及区域决策。`,
  bx_o1:`疫情期间，大中华区达成年度业绩目标，团队完成 132 堂课，支持各市场销售。`,
  bx_o2b:`7 → 3 周`, bx_o2:`教材与影片交付周期由约七周缩短至三周，并保留各市场本地化弹性。`,
  bx_o3:`协助大型经销商建立自主培训体系，原厂团队从直接授课转向人才培育与品质监督。`,
  bx_radar_h:`产品组合管理`, bx_radar_d:`同一套销售方式无法适用所有产品。选择品类，探索如何依产品特色、客群与使用情境设计试听、展示和带教。雷达数值为策略示意。`,
  bx_weight:`示意策略权重`, bx_flow_h:`NPL 项目管理路径`, bx_adv_h:`核心竞争优势`,
  bx_out_business:`业绩支援`,
  bx_out_efficiency:`营运效率`,
  bx_out_talent:`人才与渠道发展`,
  bx_flow_intro:`从产品规划到各市场上市`,
  bx_sim_h:`如果你是区域培训主管？`, bx_sim_sub:`选择一个市场情境，再决定培训与销售策略，看看不同决策的可能影响。本演练为示意，非实际绩效。`,
  bx_insight_h:`我的管理信念`,
  bx_insight:`产品力即战略：把技术转化为顾客真正能感受的价值，让讲师培养管理者，让管理者带出更强的一线。`,
  n18:`12 个项目页逐页对照旧版补齐：每页右侧导航（本页章节＋Created By＋Project Info＋核心能力＋策略洞察）与原模拟器／互动（ORID、领导力自测、ESCO 精算、Wear OS 手表、同理心、GSP 展示、S Pen 画布、Prompt／协作回放、限时话术、Learning ROI 等）全部整合，手机改上方换行导航。`,
  n17:`Bose 页补完整：参考 GitHub 原站模拟器（project_npl_sound）移植产品组合雷达图（四品类切换）、NPL 项目管理路径五步骤、竞争优势八项、NPL 落地模拟器（市场情报 → 战略部署 → 商务结果，三情境双选项）与策略洞察，套酒红＋暖金同模板、三语同步；原站绿色改暖金。`,
  foot_h:`与我联系`,
  foot_p:`如果您有任何合作机会、咨询需求，或只是想聊聊培训、零售营运与 AI 导入，欢迎随时联系我。`,
  foot_email:`点击寄信`,
  foot_built:`本网站以 AI 人机协作的方式完成。`
}
};

var PROJECTS = {
  pr1:{tag:"Org Transformation",
    "zh-TW":[`門市銷售能力、店務規劃及帶人能力並不相同，年資與業績也不等於管理能力。我擔任組織改造專案負責人，設計職級架構、能力標準及評分方式，與主管及 HR 討論職級與薪酬，並與區域經理共同試評。`,`完成七級職級與能力標準及薪酬連動規劃，選定五間門市試評，透過分批實體及數位學習支援 400 多位學員，支援 192 間門市及櫃點。職級制度仍在試評階段，未全台正式導入。`],
    "en":[`Strong sales performance, store operations and people leadership are different capabilities. I led the organization redesign project, designed the grading structure, competency standards and assessment criteria, discussed grades and compensation with leadership and HR, and conducted pilot evaluations with regional managers.`,`Seven competency grades and compensation alignment were designed, five pilot stores were assessed, and over 400 learners were supported through classroom and digital learning across 192 stores and counters. The grading system remained at pilot stage; it was not rolled out nationwide.`],
    "zh-CN":[`门店销售能力、店务规划及带人能力并不相同，年资与业绩也不等于管理能力。我担任组织改造项目负责人，设计职级架构、能力标准及评分方式，与主管及 HR 讨论职级与薪酬，并与区域经理共同试评。`,`完成七级职级与能力标准及薪酬连动规划，选定五家门店试评，透过分批实体及数字学习支持 400 多位学员，支持 192 家门店及柜点。职级制度仍在试评阶段，未全台正式导入。`]},
  pr2:{"tag":"GC Strategy","zh-TW":["把跨市場培訓整合為可複製的銷售賦能體系：共用教材、在地化執行、培養通路自主訓練能力，加快新品上市準備。","大中華區團隊共完成 132 堂課、4,467 人次培訓。 新品教材與影片交付週期由約 7 週降至 3 週，時間縮短約 57%；各市場仍可因文化差異調整。"],"en":["Built a scalable sales enablement system across Greater China through shared content, local adaptation and distributor training capabilities, accelerating launch readiness.","The Greater China team delivered 132 courses and 4,467 participant instances. Launch materials and videos moved from about seven weeks to three, a roughly 57% shorter delivery cycle, while maintaining local adaptation."],"zh-CN":["将跨市场培训整合为可复制的销售赋能体系：共用教材、本地化执行、培养渠道自主培训能力，加快新品上市准备。","大中华区团队共完成 132 堂课、4,467 人次培训。 新品教材与影片交付周期由约 7 周降至 3 周，时间缩短约 57%；各市场仍可因文化差异调整。"]},
  pr3:{tag:"Training System",
    "zh-TW":[`取得 Country Master Trainer 認證，創立全台 Master Trainer 訓練與認證制度，並建置首個零售 LMS 平台，超過 1,500 名前線人員完成訓練。`,`建立亞洲首個產品認證制度，覆蓋智慧型手機與平板上市；以訓練支援市佔成長，協助市佔率由 17% 提升至 47%。`],
    "en":[`Earned Country Master Trainer certification and established Taiwan's Master Trainer training and certification system, alongside the first retail LMS platform training over 1,500 frontline staff.`,`Established Asia's first product certification system covering smartphone and tablet launches; training supported market-share growth from 17% to 47%.`],
    "zh-CN":[`取得 Country Master Trainer 认证，创立全台 Master Trainer 训练与认证制度，并建置首个零售 LMS 平台，超过 1,500 名前线人员完成训练。`,`建立亚洲首个产品认证制度，覆盖智慧型手机与平板上市；以训练支持市占成长，协助市占率由 17% 提升至 47%。`]},
  pr4:{tag:"Talent Pipeline",
    "zh-TW":[`打造跨品牌領導力與營運訓練體系，涵蓋 Fossil、Michael Kors、Emporio Armani、Skagen，支援多品牌營運與管理需求。`,`主導 Potential Group Program，整合門市至高階主管的培訓體系，結合能力評估與讀書會，系統性強化管理梯隊；穿戴式產品上市訓練推動單日銷售達 NT$500,000，成為 APAC 標竿案例。`],
    "en":[`Built leadership and operations training across Fossil, Michael Kors, Emporio Armani and Skagen, supporting varied multi-brand needs.`,`Led the Potential Group Program integrating training from store level to executives with competency assessment and study groups; wearable launch training drove NT$500,000 in single-day sales, an APAC benchmark.`],
    "zh-CN":[`打造跨品牌领导力与营运训练体系，涵盖 Fossil、Michael Kors、Emporio Armani、Skagen，支持多品牌营运与管理需求。`,`主导 Potential Group Program，整合门市至高阶主管的培训体系，结合能力评估与读书会，系统性强化管理梯队；穿戴式产品上市训练推动单日销售达 NT$500,000，成为 APAC 标竿案例。`]},
  pr5:{tag:"Project Mgmt",
    "zh-TW":[`以 PM 角色推進鼎洰能源科技的 AI 輔助產品與能源專案：三項 AI 輔助產品推進中，其中兩項已有銷售實績。`,`12 店能源專案已完成現場勘查與數據蒐集，安裝與上線預計 2027 年 1 月。導入流程對齊門市營運節奏，讓技術方案在零售現場真正落地。`],
    "en":[`Driving AI-assisted products and energy projects at Dingju Energy Technology as PM: three AI-assisted products in progress, two already with sales.`,`The 12-store energy project has completed site surveys and data collection, with installation and go-live expected in January 2027. Rollout is aligned with store operating rhythm so the technology lands on the retail floor.`],
    "zh-CN":[`以 PM 角色推进鼎洰能源科技的 AI 辅助产品与能源项目：三项 AI 辅助产品推进中，其中两项已有销售实绩。`,`12 店能源项目已完成现场勘查与数据搜集，安装与上线预计 2027 年 1 月。导入流程对齐门市营运节奏，让技术方案在零售现场真正落地。`]},
  pr6:{tag:"AI Adoption",
    "zh-TW":[`實踐人機協作模式，指揮 AI 代理人快速構建學習工具與知識庫 Web App，跨越技術鴻溝，將創意即時轉化為互動產品。`,`重點不在工具本身，而是讓非技術夥伴也能自信駕馭 AI 工作流，從繁瑣中解放，專注於創造與溝通。`],
    "en":[`Practicing human–agent collaboration: directing AI agents to rapidly build learning tools and knowledge-base web apps, turning ideas into interactive products.`,`The point is not the tool itself, but enabling non-technical partners to work confidently with AI workflows and focus on creation and communication.`],
    "zh-CN":[`实践人机协作模式，指挥 AI 代理人快速构建学习工具与知识库 Web App，跨越技术鸿沟，将创意即时转化为互动产品。`,`重点不在工具本身，而是让非技术伙伴也能自信驾驭 AI 工作流，从繁琐中解放，专注于创造与沟通。`]}
};

/* ---------- shared navigation state (single source of truth) ----------
   preferredLang / fontScale / currentProject persist in localStorage.
   The URL mirrors currentProject: canonical project-file path plus
   #project/<id> hash, so refresh reloads the project on screen instead
   of falling back to the loaded file's default project. */
var NAV_STATE_KEYS = { lang: "preferredLang", font: "fontScale", project: "currentProject" };
function navStateGet(key){ try { return window.localStorage.getItem(key); } catch(e){ return null; } }
function navStateSet(key, value){
  try {
    if(value == null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch(e){}
}
var SUPPORTED_LANGS = ["zh-TW", "zh-CN", "en"];
var SUPPORTED_FONTS = ["s", "m", "l"];
function savedLang(){ var v = navStateGet(NAV_STATE_KEYS.lang); return SUPPORTED_LANGS.indexOf(v) >= 0 ? v : "zh-TW"; }
function savedFont(){ var v = navStateGet(NAV_STATE_KEYS.font); return SUPPORTED_FONTS.indexOf(v) >= 0 ? v : "m"; }

var currentLang = "zh-TW";
function setLang(lang){
  if(SUPPORTED_LANGS.indexOf(lang) < 0) lang = "zh-TW";
  currentLang = lang;
  navStateSet(NAV_STATE_KEYS.lang, lang);
  document.documentElement.lang = lang;
  var dict = I18N[lang] || I18N["zh-TW"];
  // Project Hero titles are authoritative for all cards and quick navigation.
  var titleLang = lang === "en" ? "en" : lang === "zh-CN" ? "cn" : "zh";
  var projectTitleKeys = {
    sss_master_trainer: ["pr3t","qp_sss"], pgp_retail: ["pr4t","qp_pgp"],
    apac_leadership: ["c_apac_leadershipt","qp_apac"],
    foundation: ["c_foundationt","qp_foundation"],
    learn_with_galaxy: ["c_learn_with_galaxyt","qp_galaxy"],
    ems_retail: ["pr5t","qp_ems"], fossil_q: ["c_fossil_qt","qp_fossil"],
    esp32_panel: ["c_esp32_panelt","qp_esp32"],
    gcp_learner: ["pr6t","qp_gcp"],
    resume_creation: ["c_resume_creationt","qp_resume"], anan: ["c_anant","qp_anan"]
  };
  if (typeof PROJECT_DATA !== "undefined") PROJECT_DATA.forEach(function(project){
    var keys = projectTitleKeys[project.id];
    var title = project.title && project.title[titleLang];
    if(keys && title) keys.forEach(function(key){dict[key] = title;});
  });
  dict.pr1t = dict.qp_org = dict.pj_title;
  dict.pr2t = dict.qp_npl = dict.bx_title.replace(/<br\s*\/?>/gi, lang === "en" ? " " : "");
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var key = el.getAttribute("data-i18n");
    if(dict[key] != null) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
  if(typeof renderBose === "function") renderBose();
  if(typeof renderRail === "function"){ renderRail("triumph"); renderRail("bose"); }
  if(typeof PROJECT_RAIL !== "undefined" && PROJECT_RAIL && PROJECT_RAIL.triumph){
    var triFacts = document.querySelector("#project-view .facts-comp");
    var triLang = lang === "en" ? "en" : lang === "zh-CN" ? "cn" : "zh";
    var triPack = PROJECT_RAIL.triumph[triLang].sidebar;
    if(triFacts && triPack.coreTags){
      var label = triFacts.querySelector("span"), tags = triFacts.querySelector("b");
      if(label) label.textContent = triPack.brand;
      if(tags){
        tags.classList.add("comp-tags");tags.textContent="";
        triPack.coreTags.forEach(function(t){var tag=document.createElement("span");tag.className="comp-tag";tag.textContent="#"+t;tags.appendChild(tag);});
      }
    }
  }
  if(typeof renderTriumphSim === "function") renderTriumphSim();
  if(!document.getElementById("project-view").hidden) document.title = "Rick Sung | " + dict.pj_title;
  if(typeof renderGeneric === "function" && currentGeneric && !document.getElementById("project-view-generic").hidden) renderGeneric(currentGeneric);
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ setLang(b.getAttribute("data-lang")); });
});

function setFont(size){
  if(SUPPORTED_FONTS.indexOf(size) < 0) size = "m";
  navStateSet(NAV_STATE_KEYS.font, size);
  document.documentElement.classList.remove("fs-s","fs-l");
  if(size === "s") document.documentElement.classList.add("fs-s");
  if(size === "l") document.documentElement.classList.add("fs-l");
  document.querySelectorAll("[data-font]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-font") === size);
  });
}
document.querySelectorAll("[data-font]").forEach(function(b){
  b.addEventListener("click", function(){ setFont(b.getAttribute("data-font")); });
});



var menuBtn = document.getElementById("mobile-menu-btn");
var mobileMenu = document.getElementById("mobile-menu");
menuBtn.addEventListener("click", function(){
  var open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
mobileMenu.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click", function(){ mobileMenu.classList.remove("open"); });
});

document.querySelectorAll("[data-filter]").forEach(function(b){
  b.addEventListener("click", function(){
    document.querySelectorAll("[data-filter]").forEach(function(x){ x.classList.toggle("on", x === b); });
    var f = b.getAttribute("data-filter");
    document.querySelectorAll("#portfolio-grid .card").forEach(function(card){
      card.hidden = !(f === "all" || (card.getAttribute("data-cat") || "").split(/\s+/).indexOf(f) >= 0);
    });
  });
});

var modal = document.getElementById("project-modal");
function openProject(id){
  var p = PROJECTS[id]; if(!p) return;
  var dict = I18N[currentLang] || I18N["zh-TW"];
  document.getElementById("modal-tag").textContent = p.tag;
  document.getElementById("modal-title").textContent = dict[id + "t"] || "";
  document.getElementById("modal-body").innerHTML =
    (p[currentLang] || p["zh-TW"]).map(function(t){ return "<p>" + t + "</p>"; }).join("");
  modal.classList.add("open");
  document.getElementById("modal-close").focus();
}
function closeProject(){ modal.classList.remove("open"); }
document.querySelectorAll("[data-project]").forEach(function(b){
  b.addEventListener("click", function(){ openProject(b.getAttribute("data-project")); });
});
document.getElementById("modal-close").addEventListener("click", closeProject);
modal.addEventListener("click", function(e){ if(e.target === modal) closeProject(); });
document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeProject(); });

var progress = document.getElementById("scroll-progress");
var backTop = document.getElementById("backToTop");
function onScroll(){
  var h = document.documentElement;
  var max = h.scrollHeight - h.clientHeight;
  progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  backTop.classList.toggle("show", h.scrollTop > 600);
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
backTop.addEventListener("click", function(){ window.scrollTo({top:0, behavior:"smooth"}); });

document.documentElement.classList.add("js");

/* count-up hero stats */
(function(){
  var nums = document.querySelectorAll("[data-count]");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced || !("requestAnimationFrame" in window)) return;
  nums.forEach(function(el){
    var target = parseInt(el.getAttribute("data-count"), 10);
    var start = null, dur = 1400;
    el.textContent = "0";
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
})();

if("IntersectionObserver" in window){
  var revealIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add("in"); revealIO.unobserve(en.target); }
    });
  }, {threshold:.08, rootMargin:"0px 0px 10% 0px"});
  document.querySelectorAll(".reveal").forEach(function(el){ revealIO.observe(el); });
  /* safety: never leave content hidden */
  setTimeout(function(){
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
  }, 4000);

  var navIO = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        document.querySelectorAll("nav.main a").forEach(function(a){
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
        });
      }
    });
  }, {rootMargin:"-40% 0px -55% 0px"});
  ["about","experience","portfolio","skills"].forEach(function(id){
    var el = document.getElementById(id); if(el) navIO.observe(el);
  });
} else {
  document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
}

var PROJECT_DATA = [{"id":"pgp_retail","title":{"zh":"Fossil PGP｜零售接班人才發展","en":"Fossil PGP | Retail Leadership Succession","cn":"Fossil PGP｜零售接班人才发展"},"subtitle":{"zh":"當升遷缺乏一致的能力評估標準，如何辨識真正具有管理潛力的人才？<br>我重整 PGP，為人才選拔、培育與職涯發展提供共同標準。","en":"How can organizations identify genuine leadership potential without consistent promotion criteria?<br>I redesigned PGP to establish a common standard for talent selection, development and career progression.","cn":"当升迁缺乏一致的能力评估标准，如何辨识真正具有管理潜力的人才？<br>我重整 PGP，为人才选拔、培养与职业发展提供共同标准。"},"badge":{"zh":"Talent Development · Succession Planning · Retail Leadership","en":"Talent Development · Succession Planning · Retail Leadership","cn":"Talent Development · Succession Planning · Retail Leadership"},"category":"Talent Development · Succession Planning · Retail Leadership","overview":{"zh":"既有升遷機制缺乏一致的能力評估與培育標準，使得選才、職級與薪酬難以有效連動。真正的挑戰，是如何建立透明、客觀的評鑑機制，辨識具備管理潛力的同仁，並根據能力缺口培養未來的店長與副店長。 重新規劃 Potential Group Program（PGP），制定人才評鑑標準、筆試與口試題庫、體驗式培訓及年度執行計畫，協助跨品牌零售團隊建立主管接班與發展的依據。","en":"Existing promotion practices lacked consistent competency assessment and development criteria, making it difficult to align talent selection, job grades and compensation. The challenge was to identify management potential through a transparent, evidence-based assessment process and develop future store managers and assistant managers based on capability gaps. Redesigned the Potential Group Program (PGP), including competency standards, written and oral assessment materials, experiential learning and annual execution plans to support succession and development across retail brands.","cn":"既有晋升机制缺乏一致的能力评估与培养标准，使得选才、职级与薪酬难以有效连动。真正的挑战，是如何建立透明、客观的评估机制，辨识具备管理潜力的同仁，并根据能力缺口培养未来的店长与副店长。 重新规划 Potential Group Program（PGP），制定人才评估标准、笔试与口试题库、体验式培训及年度执行计划，协助跨品牌零售团队建立主管接班与发展的依据。"},"sections":[{"heading":{"zh":"選才｜建立客觀評鑑基準","en":"Selection | Evidence-Based Assessment","cn":"选才｜建立客观评估基准"},"body":{"zh":"以年度筆試及口試建立客觀的升等評鑑標準，通過考核的潛力人才才取得 PGP 培育資格，避免僅以年資或個人業績判斷管理潛力。","en":"Establish objective promotion criteria through annual written and oral assessments. High-potential employees enter PGP training only after passing, rather than being selected solely on tenure or individual sales.","cn":"以年度笔试及口试建立客观的晋升评估标准，通过考核的潜力人才才取得 PGP 培育资格，避免仅以年资或个人业绩判断管理潜力。"}},{"heading":{"zh":"培育｜將能力缺口轉成學習設計","en":"Development | Close Capability Gaps","cn":"培育｜将能力缺口转成学习设计"},"body":{"zh":"透過跨品牌體驗式培訓與 ORID 焦點討論法，設計 GPS 尋寶、室內工坊、Build a Bridge 等情境，練習團隊溝通、資源分配、策略判斷及執行。","en":"Design cross-brand experiential learning using ORID, GPS Hunt, workshops and Build a Bridge to practice communication, resource allocation, strategic judgment and execution.","cn":"透过跨品牌体验式培训与 ORID 焦点讨论法，设计 GPS 寻宝、室内工坊、Build a Bridge 等场景，练习团队沟通、资源分配、策略判断及执行。"}},{"heading":{"zh":"接班｜讓職涯發展有能力依據","en":"Succession | Competency-Based Progression","cn":"接班｜让职业发展有能力依据"},"body":{"zh":"將評鑑結果與主管培育方向連結，區分潛力人才培訓及既有店長、副店長複訓，為後續升遷與薪酬制度提供可參考的能力基礎。","en":"Connect assessment results with manager development, distinguishing high-potential training from refresher training for current store managers and assistant managers. Establish a competency foundation for future promotion and compensation decisions.","cn":"将评估结果与主管培养方向连接，区分潜力人才培训及既有店长、副店长复训，为后续晋升与薪酬制度提供可参考的能力基础。"}},{"heading":{"zh":"人才評鑑與培育流程","en":"Assessment & Development Process","cn":"人才评估与培育流程"},"body":{"zh":"人才盤點 → 筆試與口試 → 通過升等考核 → PGP 體驗式培育 → ORID 反思及回饋 → 主管發展與複訓規劃。","en":"Talent identification → written and oral assessment → pass promotion assessment → PGP experiential learning → ORID reflection and feedback → leadership development and refresher planning.","cn":"人才盘点 → 笔试与口试 → 通过晋升考核 → PGP 体验式培育 → ORID 反思及反馈 → 主管发展与复训规划。"}},{"heading":{"zh":"成果","en":"Outcomes","cn":"成果"},"body":{"zh":"建立潛力人才評鑑、培育及主管複訓的年度流程，讓接班發展有共同的能力標準。；首年計畫成功，其他國家團隊來台學習籌辦方式。；第二年在預算限制下將兩天課程調整為一天，持續推動評鑑及主管複訓規劃。","en":"Established an annual process for high-potential assessment, development and manager refresher training. The successful first year drew teams from other countries to Taiwan to learn the program approach. Adapted the second-year program from two days to one under budget constraints while continuing assessment and manager refresher planning.","cn":"建立潜力人才评估、培养及主管复训的年度流程，让接班发展有共同的能力标准。；首年计划成功，其他国家团队来台学习筹办方式。；第二年在预算限制下将两天课程调整为一天，持续推动评估及主管复训规划。"}}],"stats":[{"value":"93","label":{"zh":"累計培育人次","en":"Total training participant instances","cn":"累计培育人次"}},{"value":"45","label":{"zh":"累計考核通過人次","en":"Total confirmed assessment passes","cn":"累计考核通过人次"}},{"value":"45%","label":{"zh":"考試時間縮短","en":"Reduction in exam duration","cn":"考试时间缩短"}},{"value":"46%","label":{"zh":"每人考核成本降低","en":"Reduction in exam cost per participant","cn":"人均考核成本降低"}}],"interactive":{"type":"simulator","title":{"zh":"ORID 零售領導力模擬器","en":"ORID Retail Leadership Simulator","cn":"ORID 零售领导力模拟器"},"description":{"zh":"以 ORID（Objective、Reflective、Interpretive、Decisional）探索主管面對的溝通與決策情境。雷達圖的培訓前後數值及情境屬示意，非歷史實測成果。","en":"Explore manager communication and decision scenarios using ORID (Objective, Reflective, Interpretive, Decisional). Radar values and scenarios are illustrative rather than measured historical outcomes.","cn":"以 ORID（Objective、Reflective、Interpretive、Decisional）探索主管面对的沟通与决策场景。雷达图的培训前后数值及场景属示意，非历史实测成果。"},"logic":["10 scenarios; each has 3 options typed standard/empathy/bad with immediate feedback, then ORID (O/R/I/D) analysis, intuitive-reaction contrast, strategy and quote.","Radar chart toggles Pre-PGP (match 45%) / Post-PGP (match 90%) across Leadership, Communication, Cohesion, Strategy, Execution, Empathy (fullMark 100)."],"chart":{"type":"radar","title":{"zh":"核心職能模型 (Core Competencies)","en":"Core Competency Model","cn":"核心职能模型 (Core Competencies)"},"series":[{"name":{"zh":"培訓前（示意）","en":"Pre-Training (Illustrative)","cn":"培训前（示意）"},"match":"45%","data":{"Leadership":40,"Communication":50,"Cohesion":40,"Strategy":30,"Execution":70,"Empathy":50}},{"name":{"zh":"培訓後（示意）","en":"Post-Training (Illustrative)","cn":"培训后（示意）"},"match":"90%","data":{"Leadership":85,"Communication":90,"Cohesion":95,"Strategy":80,"Execution":90,"Empathy":85}}],"labels":{"Leadership":{"zh":"領導力","en":"Leadership","cn":"领导力"},"Communication":{"zh":"溝通技巧","en":"Communication","cn":"沟通技巧"},"Cohesion":{"zh":"團隊凝聚","en":"Cohesion","cn":"团队凝聚"},"Strategy":{"zh":"策略思考","en":"Strategy","cn":"策略思考"},"Execution":{"zh":"執行力","en":"Execution","cn":"执行力"},"Empathy":{"zh":"同理心","en":"Empathy","cn":"同理心"}}},"scenarios":[{"scenario":{"zh":"情境 1：向上彙報 (Superior) - 區經理 (DM) 詢問為何本週業績達成率僅 85%，並要求立刻改進。","en":"Scenario 1: Reporting Up (Superior) - The DM asks why this week's sales reached only 85% and demands an immediate fix.","cn":"情景 1：向上汇报 (Superior) - 区经理 (DM) 询问为何本周业绩达成率仅 85%，并要求立刻改进。"},"options":[{"text":{"zh":"「這週人潮真的很少，大家已經盡力了，下週會好轉。」","en":"\"Foot traffic was low this week. We did our best; it should improve next week.\"","cn":"“这周人潮真的很少，大家已经尽力了，下周会好转。”"},"type":"standard","feedback":{"zh":"這是直覺的「感受反映 (R)」，缺乏客觀事實支撐。","en":"This is a 'Reflective (R)' excuse based on feelings. It lacks objective evidence.","cn":"这是直觉的“感受反映 (R)”，缺乏客观事实支撑。"}},{"text":{"zh":"「本週進店數下降 15%，但平均客單價上升 10%，顯示成交率是關鍵。」","en":"\"Traffic dropped 15% (O), but our average transaction value rose 10% (I). Conversion is the key focus.\"","cn":"“本周进店数下降 15%，但平均客单价上升 10%，显示成交率是关键。”"},"type":"empathy","feedback":{"zh":"正確！客觀層次 (O) 應首要回答「看到了什麼」、「發生了什麼事」，即具體的數據事實。","en":"Correct! The Objective (O) layer should lead with 'What did you see?' (data), not feelings.","cn":"正确！客观層次 (O) 应首要回答“看到了什么”、“发生了什么事”，即具体的数字事实。"}},{"text":{"zh":"「我感到壓力很大，這週狀況確實超乎預期地糟糕。」","en":"\"I feel a lot of pressure. This week was unexpectedly tough.\"","cn":"“我感到压力很大，这周状况确实超乎预期地糟糕。”"},"type":"bad","feedback":{"zh":"這過於陷在情緒性的「感受反映 (R)」中，無法引導至後續的意義分析。","en":"This is purely emotional 'Reflective (R)' and fails to move towards meaningful analysis.","cn":"这过于陷在情绪性的“感受反映 (R)”中，无法引导至后续的意义分析。"}}],"result":{"standard":{"zh":"直覺反應：防衛或推託 「這週人潮少，下週我們會多加油。」","en":"Reckless Response: Defensiveness \"Traffic was low, we'll try harder next week.\"","cn":"直觉反应：防卫或推托 “这周人潮少，下周我们会多加油。”"},"strategy":{"zh":"ORID 應用：專業彙報 (O->I)","en":"ORID: Professional Reporting (O->I)","cn":"ORID 应用：专业汇报 (O->I)"},"quote":{"zh":"「本週業績落後 15% (O)。觀察發現，主力新品 A 系列的試穿成交率低於平均 (I)，我正重新調整陳列位 (D)。」","en":"\"Sales are at 85% (O). Observation shows the new A-series has lower conversion (I). I'm adjusting the display (D).\"","cn":"“本周业绩落后 15% (O)。观察发现，主力新品 A 系列的试穿成交率低于平均 (I)，我正重新调整陈列位 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「看到了什麼？」——達成率 85%、進店數下降 15% 的感官原始數據。","en":"Objective, Fact: Answer 'What did you see?' — 85% achievement, 15% traffic drop raw data.","cn":"客观、事实：回答“看到了什么？”——达成率 85%、进店数下降 15% 的感官原始数据。"},"r":{"zh":"感受、反應：回答「有什麼地方讓你驚訝？」——體認到 DM 的焦慮與自己的壓力，但轉化為動力。","en":"Reflective, Response: Answer 'What surprised you?' — Acknowledging the DM's urgency while maintaining composure.","cn":"感受、反应：回答“有什么地方让你惊讶？”——体认到 DM 的焦虑与自己的压力，但转化为动力。"},"i":{"zh":"意義、價值：回答「對你而言，重要的意義是什麼？」——將數據解讀為新品陳列與話術的優化空間。","en":"Interpretive, Value: Answer 'What is the significance?' — Linking the gap to specific variables like product conversion.","cn":"意义、价值：回答“对你而言，重要的意义是什么？”——将数据解读为新品陈列与话术的优化空间。"},"d":{"zh":"決定、行動：回答「未來的行動計劃是什麼？」——提出具體的陳列調整策略。","en":"Decisional, Action: Answer 'What is the next step?' — Proposing a specific display change or staff briefing.","cn":"决定、行动：回答“未来的行动计划是什么？”——提出具体的陈列调整策略。"}}}},{"scenario":{"zh":"情境 2：部屬輔導 (Subordinate) - 店鋪的最佳銷售員最近頻繁遲到且工作表現起伏不定。","en":"Scenario 2: Staff Coaching (Subordinate) - Your top seller has been frequently late and showing inconsistent performance.","cn":"情景 2：部属辅导 (Subordinate) - 店铺的最佳销售员最近频繁迟到且工作表现起伏不定。"},"options":[{"text":{"zh":"「你最近表現很差，請立刻調整好狀態，不然會影響考核。」","en":"\"Your performance is slipping. Fix it immediately or it will affect your review.\"","cn":"“你最近表现很差，请立刻调整好状态，不然会影响考核。”"},"type":"standard","feedback":{"zh":"直接下「決定 (D)」，跳過了釐清事實 (O) 與情緒連結 (R) 的關鍵輔導步驟。","en":"Jumping directly to 'Decision (D)' without clarifying facts (O) or emotional connection (R) leads to turnover.","cn":"直接下“决定 (D)”，跳过了厘清事实 (O) 与情绪连接 (R) 的关键辅导步骤。"}},{"text":{"zh":"「我注意到你本週有三次晚到 (O)，有什麼事讓你感到困難或困擾嗎 (R)？」","en":"\"I've noticed you were late three times this week (O). Is something bothering you (R)?\"","cn":"“我注意到你本周有三次晚到 (O)，有什么事让你感到困难或困劳吗 (R)？”"},"type":"empathy","feedback":{"zh":"正確！優先確認「發生了什麼 (O)」並詢問「什麼讓你覺得比較困難 (R)」是轉向深度對話的入口。","en":"Correct! Clarifying 'What happened? (O)' and asking 'What was difficult? (R)' is the first step of coaching.","cn":"正确！优先确认“发生了什么 (O)”并询问“什么让你觉得比较困难 (R)”是转向深度对话的入口。"}},{"text":{"zh":"「遲到是公司的底線，你這樣讓我很難跟其他團隊成員交代。」","en":"\"Tardiness is against policy. It makes it hard for me to manage the rest of the team.\"","cn":"“迟到是公司的底线，你这样让我很难跟其他团队成员交代。”"},"type":"bad","feedback":{"zh":"這偏重於主管個人的「感受反映 (R)」，未能觸發部屬的自我察覺。","en":"This focuses on the manager's 'Reflective (R)' reaction rather than the staff's root issue.","cn":"这偏重于主管个人的“感受反映 (R)”，未能触发部属的自我察觉。"}}],"result":{"standard":{"zh":"直覺反應：強勢訓誡 「遲到就是不對，請你下不為例。」","en":"Reckless Response: Scripted Warning \"Tardiness is unacceptable. Don't let it happen again.\"","cn":"直觉反应：强势训诫 “迟到就是不对，请你下不为例。”"},"strategy":{"zh":"ORID 應用：發展型輔導 (O->R->I)","en":"ORID: Developmental Coaching (O->R->I)","cn":"ORID 应用：发展型辅导 (O->R->I)"},"quote":{"zh":"「這兩週你有三次遲到紀錄 (O)。你感覺目前的排班壓力是否太大 (R)？我們需要討論平衡點 (D)。」","en":"\"You've been late three times (O). Is the current shift schedule too stressful (R)? Let's find a balance (D).\"","cn":"“这两周你有三次迟到纪录 (O)。你感觉目前的排班压力是否太大 (R)？我们需要讨论平衡点 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「記得什麼？」——精確記錄遲到的日期與具體次數。","en":"Objective, Fact: Answer 'What do you remember?' — Precise dates and counts of tardiness.","cn":"客观、事实：回答“记得什么？”——精确记录迟到的日期与具体次数。"},"r":{"zh":"感受、反應：回答「令你覺得印象深刻的地方？」——引導部屬表達對目前生活或排班的感受。","en":"Reflective, Response: Answer 'What was the most impressive part?' — Understanding the staff's recent life stressors or burnout.","cn":"感受、反应：回答“令你觉得印象深刻的地方？”——引导部属表达对目前生活或排班的感受。"},"i":{"zh":"意義、價值：回答「學到了什麼？」——討論這種行為對職業形象與團隊合作的價值影響。","en":"Interpretive, Value: Answer 'What did you learn?' — Discussing how this behavior impacts team morale and store image.","cn":"意义、价值：回答“学到了什么？”——讨论这种行为对职业形象与团队合作的价值影响。"},"d":{"zh":"決定、行動：回答「接下來的行動會是什麼？」——達成調整排班或優化時間管理的共識。","en":"Decisional, Action: Answer 'What is the action plan?' — Adjusting schedules or providing a short break.","cn":"决定、行动：回答“接下来的行动会是什么？”——达成调整排班或优化时间管理的共识。"}}}},{"scenario":{"zh":"情境 3：同儕協作 (Peer) - 隔壁店的店長拒絕調撥熱賣商品，因為他也想達成自己的業績目標。","en":"Scenario 3: Peer Collaboration (Peer) - A neighboring SM refuses to transfer hot-selling stock because they want to hit their own targets.","cn":"情景 3：同僚协作 (Peer) - 隔壁店的店长拒绝调拨热卖商品，因为他也想达成自己的业绩目标。"},"options":[{"text":{"zh":"「大家都是同一家公司的，你這週業績已經達標了，為什麼不能幫忙？」","en":"\"We are in the same company. You already hit your target; why can't you help?\"","cn":"“大家都是同一家公司的，你这周业绩已经达标了，为什么不能帮忙？”"},"type":"standard","feedback":{"zh":"偏向情緒勒索式的「感受反映 (R)」，容易引發對立與防禦。","en":"This is an emotional 'Reflective (R)' demand that often triggers conflict.","cn":"偏向情绪勒索式的“感受反映 (R)”，容易引发对立与防御。"}},{"text":{"zh":"「理解你的庫存壓力 (R)。如果我用主力商品 B 與你交換 (D)，是否雙贏？」","en":"\"I understand your inventory pressure (R). If I swap my key Item B with you (D), is it a win-win?\"","cn":"“理解你的库存压力 (R)。如果我用主力商品 B 与你交换 (D)，是否双赢？”"},"type":"empathy","feedback":{"zh":"正確！先同理對方的「壓力感 (R)」，再建立雙贏的「行動決定 (D)」。","en":"Correct! Empathize with their 'feelings of pressure (R)' first, then propose mutual benefit (D).","cn":"正确！先同理对方的“压力感 (R)”，再建立双赢的“行动决定 (D)”。"}},{"text":{"zh":"「既然你不幫我，那我下次也不會幫你調撥任何商品。」","en":"\"Fine, if you won't help me, I won't help you with any future transfers.\"","cn":"“既然你不帮我，那我下次也不会帮你调拨任何商品。”"},"type":"bad","feedback":{"zh":"這屬於負面反饋引發的「決定行動 (D)」，破壞組織內的協作價值 (I)。","en":"Retaliatory 'Decision (D)' that destroys the interpretive value (I) of cross-store collaboration.","cn":"这属于负面反馈引发的“决定行动 (D)”，破坏组织内的协作价值 (I)。"}}],"result":{"standard":{"zh":"直覺反應：情緒勒索或爭執 「你這家店太自私了，大家都是為公司做事。」","en":"Reckless Response: Guilt-tripping \"You're being selfish; we all work for the same company.\"","cn":"直觉反应：情绪勒索或争执 “你这家店太自私了，大家都是为公司做事。”"},"strategy":{"zh":"ORID 應用：資源談判 (R->I->D)","en":"ORID: Resource Negotiation (R->I->D)","cn":"ORID 应用：资源谈判 (R->I->D)"},"quote":{"zh":"「我明白這批貨對你也很重要 (R)。但從分區角度看，此需求能極大化利潤 (I)，我們來談條件 (D)。」","en":"\"I know this stock is vital for you (R). But for the district, this move maximizes profit (I). Let's trade (D).\"","cn":"“我明白这批货对你也很重要 (R)。但从分区角度看，此需求能极大化利润 (I)，我们需要谈条件 (D)。”"},"orid":{"o":{"zh":"客觀、事實：描述雙方的庫存數據與分區銷售趨勢。","en":"Objective, Fact: Data on current inventory levels and sales velocity for both stores.","cn":"客观、事实：描述双方的库存数据与分区销售趋势。"},"r":{"zh":"感受、反應：回答「什麼是你覺得比較難處理的？」——感知對方對自己業績目標的防衛性心態。","en":"Reflective, Response: Answer 'What was difficult to handle?' — Sensing the other SM's defensive stance regarding their own KPIs.","cn":"感受、反应：回答“什么是你觉得比较难处理的？”——感知对方对自己业绩目标的防卫性心态。"},"i":{"zh":"意義、價值：回答「引發你心到了什麼？」——將單店利益拉升至區域資源分配的價值高度。","en":"Interpretive, Value: Answer 'What insight did you gain?' — Weighing single-store gain vs. total district profit value.","cn":"意义、价值：回答“引發你心到了什麼？”——将单店利益拉升至区域资源分配的价值高度。"},"d":{"zh":"決定、行動：回答「還需要什麼資源或支持才能完成目標？」——確立資源交換協議。","en":"Decisional, Action: Answer 'What resources are needed?' — Establishing a long-term mutual support mechanism.","cn":"决定、行动：回答“还需要什么资源或支持才能完成目标？”——确立资源交换协议。"}}}},{"scenario":{"zh":"情境 4：市場策略 (Market) - 對面百貨新開的一家競品正在進行「買一送一」的強勢促銷，導致我店客流驟降。","en":"Scenario 4: Market Strategy (Market) - A competitor across the street launched a 'Buy 1 Get 1' promo, causing your traffic to plummet.","cn":"情景 4：市场策略 (Market) - 对面百货新开的一家竞品正在进行“买一送一”的强势促销，导致我店客流骤降。"},"options":[{"text":{"zh":"「他們這是在破壞市場，我們也應該立刻跟總部申請更強的折扣。」","en":"\"They are ruining the market. We should immediately ask HQ for deeper discounts.\"","cn":"“他们这是在破坏市场，我们也应该立刻跟总部申请更强的折扣。”"},"type":"standard","feedback":{"zh":"直接跳到「決定行動 (D)」，缺乏對市場現狀 (O) 的深度詮釋 (I)。","en":"A reactive 'Decision (D)' that skips the 'Interpretive (I)' analysis of market reality (O).","cn":"直接跳到“决定行动 (D)”，缺乏对市场现状 (O) 的深度诠释 (I)。"}},{"text":{"zh":"「觀察到流失的是價格敏感客群 (O)，這正是我們拉開服務差異化的時機 (I)。」","en":"\"I see we're losing price-sensitive shoppers (O). Let's focus on deep CRM service for VIPs (D).\"","cn":"“观察到流失的是价格敏感客群 (O)，这正是我们拉开服务差异化的时机 (I) (D)。”"},"type":"empathy","feedback":{"zh":"正確！基於「看到了什麼 (O)」轉向「重要的領悟是什麼 (I)」，引導出更高層次的決策。","en":"Correct! Move from 'What did you see? (O)' to 'What is the realization? (I)' to form a high-level strategy.","cn":"正确！基于“看到了什么 (O)”转向“重要的领悟是什么 (I)”，引导出更高层次的决策。"}},{"text":{"zh":"「市場景氣不好加上競品競爭，這個月業績注定會很慘。」","en":"\"The market is bad and competitors are aggressive. This month is going to be a disaster.\"","cn":"“市场景气不好加上竞品竞争，这个月业绩注定会很惨。”"},"type":"bad","feedback":{"zh":"這僅是失敗主義的「感受反映 (R)」，沒有任何建設性的意義價值分析。","en":"Pessimistic 'Reflective (R)' response that offers no strategic meaning (I).","cn":"这仅是失败主义的“感受反映 (R)”，没有任何建设性的意义价值分析。"}}],"result":{"standard":{"zh":"直覺反應：跟風降價 「他們打折我們就跟著打折，不然客人全跑了。」","en":"Reckless Response: Copy-cat Discounting \"If they discount, we discount, or we'll lose everyone.\"","cn":"直觉反应：跟风降价 “他们打折我们就跟着打折，不然客人全跑了。”"},"strategy":{"zh":"ORID 應用：策略判斷 (O->I->D)","en":"ORID: Strategic Judgment (O->I->D)","cn":"ORID 应用：策略判断 (O->I->D)"},"quote":{"zh":"「競品目前主攻快銷客群 (O)。這正是我們強化高端認證服務、拉開差異化的時機 (I)。」","en":"\"Competitors are targeting mass-market crowds (O). This is our time to highlight our premium service (I).\"","cn":"“竞品目前主攻快销客群 (O)。这正是我们强化高端认证服务、拉开差异化的时机 (I)。”"},"orid":{"o":{"zh":"客觀、事實：觀察對手的折扣強度、入店客流變化及我方進店率數據。","en":"Objective, Fact: Answer 'What did you see?' — Discount rates, traffic loss, and audience overlap data.","cn":"客观、事实：观察对手的折扣幅度、入店客流变化及我方进店率数据。"},"r":{"zh":"感受、反應：察覺團隊內部的普遍焦慮感（什麼讓你驚訝？）。","en":"Reflective, Response: Gauging team anxiety regarding the sudden traffic drop.","cn":"感受、反应：察觉团队内部的普遍焦虑感（什么让你惊讶？）。"},"i":{"zh":"意義、價值：回答「對你而言，重要的意義是什麼？」——辨識品牌定位的獨特性與護城河所在。","en":"Interpretive, Value: Answer 'What is the core significance?' — Recognizing the unique value of premium service (e.g., PGP certification).","cn":"意义、价值：回答“对你而言，重要的意义是什么？”——辨识品牌定位的独特之处与护城河所在。"},"d":{"zh":"決定、行動：回答「接下來的計劃會是什麼？」——啟動專業化服務升級方案。","en":"Decisional, Action: Answer 'What is the future plan?' — Launching VIP-only events or professional workshops.","cn":"决定、行动：回答“接下来的计划会是什么？”——启动专业化服务升级方案。"}}}},{"scenario":{"zh":"情境 5：團隊衝突 (Mediation) - 銷售人員抱怨後勤人員理貨慢，後勤抱怨銷售人員弄亂排面不收拾。","en":"Scenario 5: Team Mediation (Mediation) - Sales staff complain that backroom staff are slow, while backroom staff complain sales staff leave the floor messy.","cn":"情景 5：团队冲突 (Mediation) - 销售人员抱怨后勤人员理货慢，后勤抱怨销售人员弄乱排面不收拾。"},"options":[{"text":{"zh":"「每個人都做好自己的工作，不要互相推諉，晚上沒弄好不准下班。」","en":"\"Everyone just do your job and stop blaming each other. No one leaves until it's fixed.\"","cn":"“每个人都做好自己的工作，不要互相推诿，晚上没弄好不准下班。”"},"type":"standard","feedback":{"zh":"權力導向的「決定行動 (D)」，忽略了釐清衝突關鍵路徑 (O) 與價值共識 (I)。","en":"Power-based 'Decision (D)' that ignores the 'Objective (O)' bottleneck or shared 'Value (I)'.","cn":"权力导向的“决定行动 (D)”，忽略了厘清冲突关键路径 (O) 与价值共识 (I)。"}},{"text":{"zh":"「我們先釐清尖峰時段的作業流程 (O) 與具體的收納空間職責 (D)。」","en":"\"Let's clarify the SOP for peak hours (O) and assign specific tidying roles (D).\"","cn":"“我们先厘清尖峰时段的作业流程 (O) 与具体的收纳空间职责 (D)。”"},"type":"empathy","feedback":{"zh":"正確！回歸「發生了什麼事 (O)」的事實層面，是解決模糊職責 (I) 並做出具體行動 (D) 的唯一途徑。","en":"Correct! Returning to 'What happened? (O)' is the only way to fix workflow loopholes (I) and set clear actions (D).","cn":"正确！回归“发生了什么事 (O)”的事实层面，是解决模糊职责 (I) 并做出具体行动 (D) 的唯一途径。"}},{"text":{"zh":"「大家都辛苦了，大家各退一步，和氣生財。」","en":"\"Everyone is working hard. Let's all just get along for the sake of the store.\"","cn":"“大家都辛苦了，大家各退一步，和气生财。”"},"type":"bad","feedback":{"zh":"模糊焦點的「感受反映 (R)」，無法建立可持續的系統性意義與標準化流程。","en":"Vague 'Reflective (R)' peacemaking that fails to build a sustainable system or standard (I).","cn":"模糊焦点的“感受反映 (R)”，无法建立可持续的系统性意义与标准化流程。"}}],"result":{"standard":{"zh":"直覺反應：各打五十板 「大家都有錯，回去工作，不要再吵了。」","en":"Reckless Response: Blaming Both Sides \"You're both wrong. Get back to work and stop fighting.\"","cn":"直觉反应：各打五十板 “大家都有错，回去工作，不要再吵了。”"},"strategy":{"zh":"ORID 應用：工作流調解 (O->I->D)","en":"ORID: Workflow Mediation (O->I->D)","cn":"ORID 应用：工作流调解 (O->I->D)"},"quote":{"zh":"「目前交接處確實存在灰色地帶 (O)。我們將流程重新定義為 A-B-C (I)，並簽署確認 (D)。」","en":"\"There's a grey area in the hand-over process (O). We're re-defining it as A-B-C (I) and signing off (D).\"","cn":"“目前交接处确实存在灰色地带 (O)。我们将流程重新定义为 A-B-C (I)，并签署确认 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「發生了什麼事？」——定位具體的流程斷點、時間延誤與實體混亂點。","en":"Objective, Fact: Answer 'What happened?' — Pinpointing the specific times and locations of delays and mess.","cn":"客观、事实：回答“发生了什么事？”——定位具体的流程断点、时间延误与实体混乱点。"},"r":{"zh":"感受、反應：回答「有什麼地方讓你很不舒服？」——釋放員工在各司其職下的孤島感與壓力情緒。","en":"Reflective, Response: Answer 'What made you uncomfortable?' — Releasing feelings of siloed stress from both sides.","cn":"感受、反应：回答“有什么地方让你很不舒服？”——释放员工在各司其職下的孤岛感與壓力情緒。"},"i":{"zh":"意義、價值：回答「學到了什麼？」——解讀流程流暢對整體零售指標 (KPI) 的正面意義。","en":"Interpretive, Value: Answer 'What did you learn?' — Interpreting smooth workflow as a driver for store KPIs.","cn":"意义、价值：回答“学到了什么？”——解读流程流畅对整体零售指标 (KPI) 的正面意义。"},"d":{"zh":"決定、行動：回答「未來的行動計劃是什麼？」——更新職責矩陣 (R&R) 並納入晨會檢核。","en":"Decisional, Action: Answer 'What are the next steps?' — Updating the R&R matrix and morning ritual check-ins.","cn":"决定、行动：回答“未来的行动计划是什么？”——更新职责矩阵 (R&R) 并纳入晨会检核。"}}}},{"scenario":{"zh":"情境 6：新品發表 (Product) - 公司推出具備新科技功能的智慧錶，員工抱怨產品太複雜，不知如何向客人推銷。","en":"Scenario 6: New Launch (Product) - The company launches a smartwatch with new tech features. Staff complain it's too complex and don't know how to sell it.","cn":"情景 6：新品发布 (Product) - 公司推出具备新科技功能的智能表，员工抱怨产品太复杂，不知如何向客人推销。"},"options":[{"text":{"zh":"「這是趨勢，你們多看說明書就會了，不要一直抱怨。」","en":"\"This is the trend; just read the manual. Stop complaining and do your job.\"","cn":"“这是趋势，你们多看说明书就会了，不要一直抱怨。”"},"type":"standard","feedback":{"zh":"這是直覺的「決定行動 (D)」，缺乏對員工能力的支撐 (I)。","en":"This is a reactive 'Decision (D)' that fails to support staff capability (I).","cn":"这是直觉的“决定行动 (D)”，缺乏对员工能力的支撑 (I)。"}},{"text":{"zh":"「我們先找出新功能的 3 個核心利益 (O)，練習用一句話打動客人 (D)。」","en":"\"Let's identify 3 core benefits (O) and practice a 'one-sentence pitch' to hook customers (D).\"","cn":"“我们先找出新功能的 3 个核心利益 (O)，练习用一句话打动客人 (D)。”"},"type":"empathy","feedback":{"zh":"正確！回歸「看到了什麼 (O)」的產品事實，並引導至具體的銷售行動 (D)。","en":"Correct! Returning to the 'Product Facts (O)' and guiding them to a specific 'Sales Action (D)' is effective.","cn":"正确！回归“看到了什么 (O)”的产品事实，并引导至具体的销售行动 (D)。"}},{"text":{"zh":"「我也覺得很難賣，我再去跟總部反應產品設計問題。」","en":"\"I agree, it's poorly designed. I'll report these issues back to HQ.\"","cn":"“我也觉得很难卖，我再去跟总部反应产品设计问题。”"},"type":"bad","feedback":{"zh":"這是負面的「感受反映 (R)」，會削弱團隊信心。","en":"This is a negative 'Reflective (R)' response that undermines team confidence.","cn":"这是负面的“感受反映 (R)”，会削弱团队信心。"}}],"result":{"standard":{"zh":"直覺反應：強迫接受 「公司發什麼就賣什麼，不要找理由。」","en":"Reckless Response: Forced Acceptance \"Sell what the company gives you. No excuses.\"","cn":"直觉反应：强迫接受 “公司发什么就卖什么，不要找理由。”"},"strategy":{"zh":"ORID 應用：技術轉譯 (O->I->D)","en":"ORID: Tech Translation (O->I->D)","cn":"ORID 应用：技术转译 (O->I->D)"},"quote":{"zh":"「這款錶具備 A/B/C 三項新技術 (O)。這能幫我們解決客人的時間管理痛點 (I)，我們來練習銷售話術 (D)。」","en":"\"This watch has technologies A/B/C (O). These solve customer time-management pain points (I). Let's practice (D).\"","cn":"“这款表具备 A/B/C 三项新技术 (O)。这能帮我们解决客人的时间管理痛点 (I)，我们来练习销售话术 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「看到了什麼？」——盤點新產品的功能規格與銷售說明書內容。","en":"Objective, Fact: Answer 'What did you see?' — Inventorying product specs and the sales manual content.","cn":"客观、事实：回答“看到了什么？”——盘点新产品的功能规格与销售说明书内容。"},"r":{"zh":"感受、反應：回答「什麼讓你印象深刻？」——察覺員工面對科技產品的焦慮感。","en":"Reflective, Response: Answer 'What impressed you?' — Sensing staff anxiety regarding new technology.","cn":"感受、反应：回答“什么让你印象深刻？”——察觉员工面对科技产品的焦虑感。"},"i":{"zh":"意義、價值：回答「對你而言，重要的領悟是什麼？」——理解科技轉型對品牌溢價的意義。","en":"Interpretive, Value: Answer 'What is the significance?' — Understanding how tech adds value to the brand.","cn":"意义、价值：回答“对你而言，重要的领悟是什么？”——理解科技转型对品牌溢价的意义。"},"d":{"zh":"決定、行動：回答「未來的行動計劃是什麼？」——建立「一句話銷售法」工作坊。","en":"Decisional, Action: Answer 'What is the plan?' — Launching a 'One-Sentence Pitch' workshop.","cn":"决定、行动：回答“未来的行动计划是什么？”——建立“一句话销售法”工作坊。"}}}},{"scenario":{"zh":"情境 7：營運稽核 (Audit) - 公司稽核發現店內帳務處理有小瑕疵，員工認為「只是小事」且以前都這樣做。","en":"Scenario 7: Audit (Compliance) - An internal audit finds minor bookkeeping errors. Staff argue it's 'no big deal' and they've always done it this way.","cn":"情景 7：营运稽核 (Audit) - 公司稽核发现店内账务处理有小瑕疵，员工认为“只是小事”且以前都这样做。"},"options":[{"text":{"zh":"「以前是以前，現在稽核很嚴，以後不准再犯。」","en":"\"The past is the past; audits are strict now. Don't let it happen again.\"","cn":"“以前是以前，现在稽核很严，以后不准再犯。”"},"type":"standard","feedback":{"zh":"權威式的「決定行動 (D)」，未解釋合規背後的邏輯意義 (I)。","en":"Authoritarian 'Decision (D)' without explaining the logical significance (I) of compliance.","cn":"权威式的“决定行动 (D)”，未解释合规背后的逻辑意义 (I)。"}},{"text":{"zh":"「小瑕疵背後反映的是系統性漏洞 (I)，我們來重建標準作業程序 (D)。」","en":"\"Minor errors often reflect systemic gaps (I). Let's rebuild the SOP (D).\"","cn":"“小瑕疵背后反映的是系统性漏洞 (I)，我们来重建标准作业程序 (D)。”"},"type":"empathy","feedback":{"zh":"正確！從「瑕疵事實 (O)」引導至「價值意義 (I)」與「行動改善 (D)」。","en":"Correct! Moving from 'Fact of Errors (O)' to 'Value of Logic (I)' and 'Action Improvement (D)'.","cn":"正确！从“瑕疵事实 (O)”引导至“价值意义 (I)”与“行动改善 (D)”。"}},{"text":{"zh":"「這確實是小事，我會去跟稽核溝通看看能不能通融。」","en":"\"You're right, it's a small thing. I'll try to talk the auditors out of it.\"","cn":"“这确实是小事，我会去跟稽核沟通看看能不能通融。”"},"type":"bad","feedback":{"zh":"這是不負責任的「決定行動 (D)」，會導致店鋪營運風險增加。","en":"Irresponsible 'Decision (D)' that increases store operational risk.","cn":"这是不负责任的“决定行动 (D)”，会导致店铺营运风险增加。"}}],"result":{"standard":{"zh":"直覺反應：口頭警告 「下次注意一點，不要被稽核抓到就好。」","en":"Reckless Response: Verbal Warning \"Just be careful next time. Don't get caught by the auditors.\"","cn":"直觉反应：口头警告 “下次注意一点，不要被稽核抓到就好。”"},"strategy":{"zh":"ORID 應用：合規內化 (O->I->D)","en":"ORID: Compliance Internalization (O->I->D)","cn":"ORID 应用：合规内化 (O->I->D)"},"quote":{"zh":"「這次稽核指出了 3 處帳務不符 (O)。這關係到營運的精準度與誠信 (I)，我們需更新對帳流程 (D)。」","en":"\"The audit found 3 discrepancies (O). This impacts our accuracy and integrity (I). We need to update the process (D).\"","cn":"“这次稽核指出了 3 处账务不符 (O)。这关系到营运的精准度与诚信 (I)，我们需要更新对账流程 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「發生了什麼事？」——回顧稽核報告中提到的具體數據錯誤。","en":"Objective, Fact: Answer 'What happened?' — Reviewing specific data errors in the audit report.","cn":"客观、事实：回答“发生了什么事？”——回顾稽核报告中提到的具体数据错误。"},"r":{"zh":"感受、反應：回答「有什麼讓你驚訝的地方？」——察覺員工對細節要求的排斥情緒。","en":"Reflective, Response: Answer 'What surprised you?' — Sensing staff resistance to changing habits.","cn":"感受、反应：回答“有什么让你惊讶的地方？”——察觉员工对细节要求的排斥情绪。"},"i":{"zh":"意義、價值：回答「學到了什麼？」——解讀合規對公司商譽與各店運作風險的價值。","en":"Interpretive, Value: Answer 'What did you learn?' — Interpreting compliance as a safeguard for brand reputation.","cn":"意义、价值：回答“学到了什么？”——解读合规对公司商誉与各店运作风险的价值。"},"d":{"zh":"決定、行動：回答「接下來的行動會是什麼？」——修訂營運手冊並進行全店帳務複測。","en":"Decisional, Action: Answer 'What is the next step?' — Revising the manual and conducting an audit drill.","cn":"决定、行动：回答“接下来的行动会是什么？”——修订营运手册并进行全店账务复测。"}}}},{"scenario":{"zh":"情境 8：緊急狀況 (Crisis) - 店內發生電力系統故障導致無法收銀，且現場有大量排隊客群，員工開始慌亂。","en":"Scenario 8: Emergency (Crisis) - A power outage disables POS systems during a peak hour with long queues. Staff are panicking.","cn":"情景 8：紧急状况 (Crisis) - 店内发生电力系统故障导致无法收银，且现场有大量排队客群，员工开始慌乱。"},"options":[{"text":{"zh":"「不要慌！手動開收據，大家動作快一點。」","en":"\"Don't panic! Switch to manual receipts; everyone move faster!\"","cn":"“不要慌！手动开收据，大家动作快一点。”"},"type":"standard","feedback":{"zh":"匆忙的「決定行動 (D)」，缺乏對現場掌握度 (O) 的冷靜宣示。","en":"Hasty 'Decision (D)' without a calm declaration of situational awareness (O).","cn":"匆忙的“决定行动 (D)”，缺乏对现场掌握度 (O) 的冷静宣示。"}},{"text":{"zh":"「現在立刻啟動手動收銀流程 (D)，優先處理已排隊客人 (O)。」","en":"\"Let's activate manual checkout now (D). Focus on helping the queued customers first (O).\"","cn":"“现在立刻启动手动收银流程 (D)，优先处理已排队客人 (O)。”"},"type":"empathy","feedback":{"zh":"正確！在混亂中先建立「客觀事實 (O)」的優先級，並給出清晰的「行動決定 (D)」。","en":"Correct! In chaos, prioritize 'Objective Facts (O)' and give clear 'Action Decisions (D)'.","cn":"正确！在混乱中先建立“客观事实 (O)”的优先级，并给出清晰的“行动决定 (D)”。"}},{"text":{"zh":"「這電力系統太爛了，今天可能沒辦法營業了。」","en":"\"This building's power is terrible. Maybe we should just close for the day.\"","cn":"“这电力系统太烂了，今天可能没办法营业了。”"},"type":"bad","feedback":{"zh":"傳播負面的「感受反映 (R)」，會引發現場大規模混亂。","en":"Spreading negative 'Reflective (R)' feelings triggers larger-scale panic.","cn":"传播负面的“感受反映 (R)”，会引发现场大规模混乱。"}}],"result":{"standard":{"zh":"直覺反應：情緒化指揮 「怎麼會這時候停電！快點手寫單據，快點！」","en":"Reckless Response: Emotional Panic \"Why did it cut out now! Fast, write it down manually!\"","cn":"直觉反应：情绪化指挥 “怎么会这时候停电！快点手写单据，快点！”"},"strategy":{"zh":"ORID 應用：危機管控 (O->R->D)","en":"ORID: Crisis Control (O->R->D)","cn":"ORID 应用：危机管控 (O->R->D)"},"quote":{"zh":"「目前系統斷電，有 10 位客人等待 (O)。大家深呼吸，我們啟動手動流程並向客人致歉 (D)。」","en":"\"Systems are down, 10 customers waiting (O). Take a breath; we start manual flow and apologize (D).\"","cn":"“目前系统断电，有 10 位客人等待 (O)。大家深呼吸，我们启动手动流程并向客人致歉 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「看到了什麼？」——確認目前受影響設備、排隊人數與恢復預計時間。","en":"Objective, Fact: Answer 'What did you see?' — Confirming affected devices, queue length, and recovery time.","cn":"客观、事实：回答“看到了什么？”——确认目前受影响设备、排队人数与恢复预计时间。"},"r":{"zh":"感受、反應：回答「什麼讓你覺得困難？」——接納員工與客人的集體焦慮氛圍。","en":"Reflective, Response: Answer 'What was difficult?' — Accepting the collective anxiety of staff and customers.","cn":"感受、反应：回答“什么让你觉得困难？”——接纳员工与客人的集体焦虑氛围。"},"i":{"zh":"意義、價值：回答「引發你想到什麼？」——意識到危機處理能力是品牌信任的關鍵亮點。","en":"Interpretive, Value: Answer 'What insight did you gain?' — Realizing crisis management is a 'Moment of Truth' for trust.","cn":"意义、价值：回答“引发你想到什么？”——意识到危机处理能力是品牌信任的关键亮点。"},"d":{"zh":"決定、行動：回答「未來的行動計劃是什麼？」——執行分線作業：安撫與引導客、手動收銀、聯繫報修。","en":"Decisional, Action: Answer 'What is the plan?' — Executing task-splitting: explaining, manual cashiering, and repair contact.","cn":"决定、行动：回答“未来的行动计划是什么？”——执行分线作业：安抚与引导客、手动收银、联系报修。"}}}},{"scenario":{"zh":"情境 9：人才階梯 (Succession) - 店內優秀副店長向你提出想調往新店擔任店長，但你擔心目前店內人力會因此出現斷層。","en":"Scenario 9: Succession (Talent Flow) - Your star Assistant Manager asks to transfer to a new store as SM, but you fear a leadership gap.","cn":"情景 9：人才阶梯 (Succession) - 店内优秀副店长向你提出想调往新店担任店长，但你担心目前店内人力会因此出现断层。"},"options":[{"text":{"zh":"「現在店裡很忙，你現在走很不負責，等下半年再說。」","en":"\"We are too busy. Leaving now is irresponsible. Let's revisit this in six months.\"","cn":"“现在店里很忙，你现在走很不负责，等下半年再说。”"},"type":"standard","feedback":{"zh":"情緒化的「感受反映 (R)」，會澆熄優秀人才的熱忱。","en":"Emotional 'Reflective (R)' response that kills talent enthusiasm.","cn":"情绪化的“感受反映 (R)”，会浇熄优秀人才的热忱。"}},{"text":{"zh":"「看到你的成長很高興 (R)，我們來規劃未來三個月的人才接班 (D)。」","en":"\"I'm proud of your growth (R). Let's plan the next 3 months for a smooth succession (D).\"","cn":"“看到你的成长很高兴 (R)，我们来规划未来三个月的人才接班 (D)。”"},"type":"empathy","feedback":{"zh":"正確！先給予積極的「情緒反饋 (R)」，再建立具體的「人才發展計畫 (D)」。","en":"Correct! Give positive 'Emotional Feedback (R)' first, then build a 'Development Plan (D)'.","cn":"正确！先给予积极的“情绪反馈 (R)”，再建立具体的“人才发展计划 (D)”。"}},{"text":{"zh":"「你想去就去吧，反正我也留不住你。」","en":"\"Go if you want. I clearly can't keep you here anyway.\"","cn":"“你想去就去吧，反正我也留不住你。”"},"type":"bad","feedback":{"zh":"消極負面的「決定行動 (D)」，對團隊凝聚力是極大打擊。","en":"Passive-aggressive 'Decision (D)' that hurts team morale.","cn":"消极负面的“决定行动 (D)”，对团队凝聚力是极大打击。"}}],"result":{"standard":{"zh":"直覺反應：拖延或拒絕 「店裡現在人手不夠，你不能這時候走。」","en":"Reckless Response: Delay or Denial \"We're shorthanded; you can't leave now.\"","cn":"直觉反应：拖延或拒绝 “店里现在人手不够，你不能这时候走。”"},"strategy":{"zh":"ORID 應用：傳承領導力 (R->I->D)","en":"ORID: Legacy Leadership (R->I->D)","cn":"ORID 应用：传承领导力 (R->I->D)"},"quote":{"zh":"「我為你的進步感到自豪 (R)。雖然店務有壓力，但培養出店長是我的榮幸 (I)，我們來談接班規劃 (D)。」","en":"\"I'm proud of your progress (R). Growing a new SM is an honor (I). Let's talk about the transition (D).\"","cn":"“我为你的进步感到自豪 (R)。虽然店务有压力，但培养出店长是我的荣幸 (I)，我们来谈接班规划 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「記得什麼？」——檢視目前店內各職位的考核紀錄與接班人成熟度。","en":"Objective, Fact: Answer 'What do you remember?' — Reviewing performance records and successor readiness.","cn":"客观、事实：回答“记得什么？”——检视目前店内各职业的考核记录与接班人成熟度。"},"r":{"zh":"感受、反應：回答「有什麼讓你驚訝？」——表達對人才晉升的欣慰與對工作量分配的現實考量。","en":"Reflective, Response: Answer 'What surprised you?' — Expressing joy for them vs. anxiety for the workload.","cn":"感受、反应：回答“有什么让你惊讶？”——表达对人才晋升的欣慰与对工作量分配的现实考量。"},"i":{"zh":"意義、價值：回答「學到了什麼？」——理解人才流動對組織活力的意義與培育成就感。","en":"Interpretive, Value: Answer 'What did you learn?' — Understanding that talent flow energizes the organization.","cn":"意义、价值：回答“学到了什么？”——理解人才流动对组织活力的意义与培育成就感。"},"d":{"zh":"決定、行動：回答「接下來的行動會是什麼？」——制訂導師計畫並完成交接清單。","en":"Decisional, Action: Answer 'What is the next step?' — Creating a mentoring plan and transition checklist.","cn":"决定、行动：回答“接下来的行动会是什么？”——制订导师计划并完成交接清单。"}}}},{"scenario":{"zh":"情境 10：數位轉型 (Digital Tools) - 公司要求全面改用新的 CRM 系統記錄客人數據，資深員工拒絕使用，堅持用手記。","en":"Scenario 10: Digital Tools (Change) - HQ mandates a new CRM system. A veteran staff member refuses to use it, insisting on their old notebook.","cn":"情景 10：数字化转型 (Digital Tools) - 公司要求全面改用新的 CRM 系统记录客人数据，资深员工拒绝使用，坚持用手记。"},"options":[{"text":{"zh":"「這是公司規定，不用的人業績考評會不合格。」","en":"\"This is company policy. If you don't use it, your performance review will suffer.\"","cn":"“这是公司规定，不用的人业绩考评会不合格。”"},"type":"standard","feedback":{"zh":"威壓式的「決定行動 (D)」，完全忽略了心裡層面 (R) 與轉型意義 (I)。","en":"Coercive 'Decision (D)' that ignores the 'Reflective (R)' and 'Interpretive (I)' layers.","cn":"威压式的“决定行动 (D)”，完全忽略了心理层面 (R) 与转型意义 (I)。"}},{"text":{"zh":"「手寫筆記雖然親切 (R)，但數位化能幫你更精準記住客人特殊的紀念日 (I)。」","en":"\"Handwritten notes feel personal (R), but digital data helps you track specific anniversaries perfectly (I).\"","cn":"“手写笔记虽然亲切 (R)，但数字化能帮你更精准记住客人特殊的纪念日 (I)。”"},"type":"empathy","feedback":{"zh":"正確！先肯定過往做法的「價值 (R)」，再引導至新科技帶來的「優化意義 (I)」。","en":"Correct! Validate the 'Value (R)' of their old way before guiding them to the 'Meaning (I)' of the new tech.","cn":"正确！先肯定过往做法的“价值 (R)”，再引导至新科技带来的“优化意义 (I)”。"}},{"text":{"zh":"「如果你真的不習慣，就繼續用手寫吧，我幫你打字進去。」","en":"\"If you really aren't comfortable, keep using the notebook. I'll type it in for you.\"","cn":"“如果你真的不习惯，就继续用手写吧，我帮你打字进去。”"},"type":"bad","feedback":{"zh":"放棄原則的「決定行動 (D)」，會阻礙團隊的數位轉型進程。","en":"Giving up on principles (D) blocks the team's digital transformation.","cn":"放弃原则的“决定行动 (D)”，会阻碍团队的数字化转型进程。"}}],"result":{"standard":{"zh":"直覺反應：強制執行 「現在都要數位化了，不會用也要學，這是命令。」","en":"Reckless Response: Mandatory Enforcement \"We're digital now. Use it learn it; it's an order.\"","cn":"直觉反应：强制执行 “现在都要数字化了，不会用也要学，这是命令。”"},"strategy":{"zh":"ORID 應用：變革管理 (R->I->D)","en":"ORID: Change Management (R->I->D)","cn":"ORID 应用：变革管理 (R->I->D)"},"quote":{"zh":"「我理解手寫的情感連結 (R)。但 CRM 能讓數據資產化，極大化你的回購率 (I)，我們分階段學習 (D)。」","en":"\"I value the connection in hand-writing (R). But CRM saves that asset and boosts your RPV (I). Let's learn in steps (D).\"","cn":"“我理解手写的情感连结 (R)。但 CRM 能让数据资产化，极大化你的回购率 (I)，我们分阶段学习 (D)。”"},"orid":{"o":{"zh":"客觀、事實：回答「看到了什麼？」——觀察資深員工目前的作業時數與數據遺漏率。","en":"Objective, Fact: Answer 'What did you see?' — Observing current workload vs. data completeness.","cn":"客观、事实：回答“看到了什么？”——观察资深员工目前的作业时数与数据遗漏率。"},"r":{"zh":"感受、反應：回答「什麼讓你覺得困難？」——理解員工對新工具的陌生感與對效率降低的恐懼。","en":"Reflective, Response: Answer 'What was difficult?' — Understanding fear of efficiency loss with new tools.","cn":"感受、反应：回答“什么让你觉得困难？”——理解员工对新工具的陌生感与对效率降低的恐惧。"},"i":{"zh":"意義、價值：回答「引發你想到什麼？」——領悟數據資產對精準行銷與顧客關係管理的長遠貢獻。","en":"Interpretive, Value: Answer 'What insight did you gain?' — Recognizing data assets as key to precision marketing.","cn":"意义、价值：回答“引发你想到什么？”——领悟数据资产对精准营销与顾客关系管理的长远贡献。"},"d":{"zh":"決定、行動：回答「未來的行動計劃是什麼？」——分階段教學，從最簡單的查詢功能開始。","en":"Decisional, Action: Answer 'What is the plan?' — Gradual teaching, starting with simple search functions.","cn":"决定、行动：回答“未来的行动计划是什么？”——分阶段教学，从最简单的查询功能开始。"}}}}]},"story":{"challenge":{"zh":"既有升遷機制缺乏一致的能力評估與培育標準，使得選才、職級與薪酬難以有效連動。真正的挑戰，是如何建立透明、客觀的評鑑機制，辨識具備管理潛力的同仁，並根據能力缺口培養未來的店長與副店長。","en":"Existing promotion practices lacked consistent competency assessment and development criteria, making it difficult to align talent selection, job grades and compensation. The challenge was to identify management potential through a transparent, evidence-based assessment process and develop future store managers and assistant managers based on capability gaps.","cn":"既有晋升机制缺乏一致的能力评估与培养标准，使得选才、职级与薪酬难以有效连动。真正的挑战，是如何建立透明、客观的评估机制，辨识具备管理潜力的同仁，并根据能力缺口培养未来的店长与副店长。"},"responsibility":{"zh":"重新規劃 Potential Group Program（PGP），制定人才評鑑標準、筆試與口試題庫、體驗式培訓及年度執行計畫，協助跨品牌零售團隊建立主管接班與發展的依據。","en":"Redesigned the Potential Group Program (PGP), including competency standards, written and oral assessment materials, experiential learning and annual execution plans to support succession and development across retail brands.","cn":"重新规划 Potential Group Program（PGP），制定人才评估标准、笔试与口试题库、体验式培训及年度执行计划，协助跨品牌零售团队建立主管接班与发展的依据。"},"strategy":[{"heading":{"zh":"選才｜建立客觀評鑑基準","en":"Selection | Evidence-Based Assessment","cn":"选才｜建立客观评估基准"},"body":{"zh":"以年度筆試及口試建立客觀的升等評鑑標準，通過考核的潛力人才才取得 PGP 培育資格，避免僅以年資或個人業績判斷管理潛力。","en":"Establish objective promotion criteria through annual written and oral assessments. High-potential employees enter PGP training only after passing, rather than being selected solely on tenure or individual sales.","cn":"以年度笔试及口试建立客观的晋升评估标准，通过考核的潜力人才才取得 PGP 培育资格，避免仅以年资或个人业绩判断管理潜力。"}},{"heading":{"zh":"培育｜將能力缺口轉成學習設計","en":"Development | Close Capability Gaps","cn":"培育｜将能力缺口转成学习设计"},"body":{"zh":"透過跨品牌體驗式培訓與 ORID 焦點討論法，設計 GPS 尋寶、室內工坊、Build a Bridge 等情境，練習團隊溝通、資源分配、策略判斷及執行。","en":"Design cross-brand experiential learning using ORID, GPS Hunt, workshops and Build a Bridge to practice communication, resource allocation, strategic judgment and execution.","cn":"透过跨品牌体验式培训与 ORID 焦点讨论法，设计 GPS 寻宝、室内工坊、Build a Bridge 等场景，练习团队沟通、资源分配、策略判断及执行。"}},{"heading":{"zh":"接班｜讓職涯發展有能力依據","en":"Succession | Competency-Based Progression","cn":"接班｜让职业发展有能力依据"},"body":{"zh":"將評鑑結果與主管培育方向連結，區分潛力人才培訓及既有店長、副店長複訓，為後續升遷與薪酬制度提供可參考的能力基礎。","en":"Connect assessment results with manager development, distinguishing high-potential training from refresher training for current store managers and assistant managers. Establish a competency foundation for future promotion and compensation decisions.","cn":"将评估结果与主管培养方向连接，区分潜力人才培训及既有店长、副店长复训，为后续晋升与薪酬制度提供可参考的能力基础。"}}],"flow":{"zh":"人才盤點 → 筆試與口試 → 通過升等考核 → PGP 體驗式培育 → ORID 反思及回饋 → 主管發展與複訓規劃。","en":"Talent identification → written and oral assessment → pass promotion assessment → PGP experiential learning → ORID reflection and feedback → leadership development and refresher planning.","cn":"人才盘点 → 笔试与口试 → 通过晋升考核 → PGP 体验式培育 → ORID 反思及反馈 → 主管发展与复训规划。"},"flowTitle":{"zh":"人才評鑑與培育流程","en":"Assessment & Development Process","cn":"人才评估与培育流程"},"outcomes":[{"heading":{"zh":"制度建構","en":"Succession Framework","cn":"制度建构"},"body":{"zh":"建立潛力人才評鑑、培育及主管複訓的年度流程，讓接班發展有共同的能力標準。","en":"Established an annual process for high-potential assessment, development and manager refresher training.","cn":"建立潜力人才评估、培养及主管复训的年度流程，让接班发展有共同的能力标准。"}},{"heading":{"zh":"跨國經驗分享","en":"Cross-Market Learning","cn":"跨国经验分享"},"body":{"zh":"首年計畫成功，其他國家團隊來台學習籌辦方式。","en":"The successful first year drew teams from other countries to Taiwan to learn the program approach.","cn":"首年计划成功，其他国家团队来台学习筹办方式。"}},{"heading":{"zh":"持續人才培育","en":"Ongoing Talent Development","cn":"持续人才培育"},"body":{"zh":"2017 年在預算限制下將兩天課程調整為一天，持續推動評鑑及主管複訓規劃。","en":"In 2017, adapted the program from two days to one under budget constraints while continuing assessment and manager refresher planning.","cn":"2017 年在预算限制下将两天课程调整为一天，持续推动评估及主管复训规划。"}}]}},{"id":"apac_leadership","title":{"zh":"Bose｜亞太區領導力發展","en":"Bose | APAC Leadership Development","cn":"Bose｜亚太区领导力发展"},"subtitle":{"zh":"當主管跨越國界，如何降低文化差異、建立團隊信任？<br>我與 HR 合作推動亞太領導力培育，促進跨文化協作。","en":"How can leaders working across borders reduce cultural friction and build trust?<br>I partnered with HR on APAC leadership development to strengthen cross-cultural collaboration.","cn":"当主管跨越国界，如何降低文化差异、建立团队信任？<br>我与 HR 合作推动亚太领导力培养，促进跨文化协作。"},"badge":"Cross-Cultural Leadership · Talent Development","category":"Cross-Cultural Leadership · Talent Development","overview":{"zh":"跨市場調任的主管，面對的不只是新職務，而是不同文化下的溝通習慣、價值觀與工作期待。真正的挑戰，是如何降低文化差異帶來的誤解，讓同事彼此理解、信任，並更融洽地合作。 任職 Bose 大中華區培訓主管期間，身為跨市場調任的主管之一，我與 HR 合作推動亞太領導力發展，將自身的跨文化管理經驗融入培育方向。","en":"For leaders relocating across markets, the challenge goes beyond a new role: communication habits, values and workplace expectations differ. The real challenge is to reduce cultural misunderstandings and help colleagues understand, trust and work well with one another. As a Greater China training manager at Bose and a leader relocated across markets, I collaborated with HR on APAC leadership development, bringing firsthand cross-cultural management experience to the program.","cn":"跨市场调任的主管，面对的不只是新职务，而是不同文化下的沟通习惯、价值观与工作期待。真正的挑战，是如何降低文化差异带来的误解，让同事彼此理解、信任，并更融洽地合作。 任职 Bose 大中华区培训主管期间，身为跨市场调任的主管之一，我与 HR 合作推动亚太领导力发展，将自身的跨文化管理经验融入培养方向。"},"sections":[{"heading":{"zh":"文化解碼｜理解差異背後的原因","en":"Cultural Decoding | Understand the Context","cn":"文化解码｜理解差异背后的原因"},"body":{"zh":"從各市場的溝通方式、管理習慣及工作期待切入，練習辨識文化差異，避免用自己的習慣解讀他人的行為。","en":"Explore communication styles, management habits and workplace expectations across markets to recognize cultural differences without interpreting other people's behavior solely through one's own norms.","cn":"从各市场的沟通方式、管理习惯及工作期待切入，练习辨识文化差异，避免用自己的习惯解读他人的行为。"}},{"heading":{"zh":"信任建立｜讓同事願意交流與合作","en":"Trust Building | Strengthen Relationships","cn":"信任建立｜让同事愿意交流与合作"},"body":{"zh":"透過情境討論、同儕交流及衝突管理練習，理解彼此的需求與立場，建立更開放的溝通方式。","en":"Use scenario discussions, peer exchange and conflict-management practice to understand one another's needs and perspectives and build more open communication.","cn":"透过场景讨论、同侪交流及冲突管理练习，理解彼此的需求与立场，建立更开放的沟通方式。"}},{"heading":{"zh":"行動學習｜把共識帶回日常工作","en":"Action Learning | Put Understanding into Practice","cn":"行动学习｜把共识带回日常工作"},"body":{"zh":"以 70-20-10 學習架構連結知識、同儕回饋及實際管理情境，將跨文化理解轉化為可實踐的工作方式。","en":"Connect knowledge, peer feedback and real management situations through the 70-20-10 learning framework, translating cross-cultural understanding into everyday working practices.","cn":"以 70-20-10 学习架构连接知识、同侪反馈及实际管理场景，将跨文化理解转化为可实践的工作方式。"}},{"heading":{"zh":"領導力培育流程","en":"Leadership Development Process","cn":"领导力培育流程"},"body":{"zh":"理解文化差異 → 情境討論與同儕交流 → 練習信任與衝突管理 → 將共同理解落實於工作 → 回饋與持續調整。","en":"Understand cultural differences → discuss scenarios and exchange perspectives → practice trust-building and conflict management → apply shared understanding at work → reflect and adapt.","cn":"理解文化差异 → 场景讨论与同侪交流 → 练习信任与冲突管理 → 将共同理解落实于工作 → 反馈与持续调整。"}}],"stats":[{"value":"7","label":{"zh":"亞太區主管參與","en":"APAC leaders participating","cn":"亚太区主管参与"}},{"value":"3","label":{"zh":"跨文化市場","en":"Markets represented","cn":"跨文化市场"}},{"value":{"zh":"正向","en":"Positive","cn":"正向"},"label":{"zh":"計畫回饋","en":"Program feedback","cn":"计划反馈"}}],"interactive":{"type":"quiz","title":{"zh":"亞太區域領導力適配度自測","en":"APAC Leadership Readiness Diagnostic","cn":"亚太区域领导力适配度自测"},"description":{"zh":"透過六個管理情境探索跨文化領導力。角色分數及雷達圖為示意模型，自測結果僅供學習反思，並非歷史實測績效。","en":"Explore cross-cultural leadership through six management scenarios. Role scores and radar benchmarks are illustrative; self-assessment results support reflection and do not represent measured historical performance.","cn":"通过六个管理场景探索跨文化领导力。角色分数及雷达图为示意模型，自测结果仅供学习反思，并非历史实测绩效。"},"logic":["6 questions, one per dimension (cultural/collab/remote/resource/strategy/decision); each option scores 100/75/50/25 and sets that dimension's user radar value.","On completion the result shows the leadership alignment index and adds a 'User' series to the radar chart alongside Traditional (45%), HiPo (75%) and APAC Leader (98%) match benchmarks."],"result":{"title":{"zh":"測驗完成！","en":"Test Completed!","cn":"测验完成！"},"index":{"zh":"領導力對齊指標","en":"Leadership Alignment Index","cn":"领导力对齐指标"}},"chart":{"type":"radar","title":{"zh":"區域領導力維度對比（示意）","en":"Leadership Dimension Comparison (Illustrative)","cn":"区域领导力维度对比（示意）"},"labels":{"cultural":{"zh":"文化敏感度","en":"Cultural Sensitivity","cn":"文化敏感度"},"collab":{"zh":"跨國協作","en":"Cross-border Collab","cn":"跨国协作"},"remote":{"zh":"遠端管理","en":"Remote Mgmt","cn":"远程管理"},"resource":{"zh":"資源整合","en":"Resource Integration","cn":"资源整合"},"strategy":{"zh":"策略對齊","en":"Strategy Alignment","cn":"策略对齐"},"decision":{"zh":"決策品質","en":"Decision Quality","cn":"决策质量"}},"series":[{"name":{"zh":"在地主管","en":"Local Manager","cn":"在地主管"},"match":"45%","data":{"cultural":40,"collab":30,"remote":50,"resource":40,"strategy":60,"decision":70}},{"name":{"zh":"中高階潛力人才","en":"High Potential (HiPo)","cn":"中高阶潜力人才"},"match":"75%","data":{"cultural":70,"collab":75,"remote":65,"resource":70,"strategy":80,"decision":75}},{"name":{"zh":"亞太區域領導者","en":"Regional Leader","cn":"亚太区域领导者"},"match":"98%","data":{"cultural":95,"collab":92,"remote":90,"resource":95,"strategy":90,"decision":98}},{"name":{"zh":"您的測驗結果","en":"Your Results","cn":"您的测验结果"},"data":"quiz option scores per dimension"}]},"scenarios":[{"dimension":"cultural","dimensionLabel":{"zh":"文化敏感度","en":"Cultural Sensitivity","cn":"文化敏感度"},"question":{"zh":"當您發現某國團隊成員在會議中異常沈默時，您的第一個動作是？","en":"You notice a team member from another culture is unusually quiet in meetings. Your first action is?","cn":"当您发现某国团队成员在会议中异常沉默时，您的第一个动作是？"},"options":[{"text":{"zh":"會後私下溝通，了解文化背景或個人顧慮","en":"Private follow-up to understand cultural context or concerns","cn":"会后私下沟通，了解文化背景或个人顾虑"},"score":100},{"text":{"zh":"在會議中點名請他發言，確保參與感","en":"Ask them to speak publicly to ensure participation","cn":"在會議中點名請他發言，確保參與感"},"score":75},{"text":{"zh":"觀察一陣子，若不影響產出則不干涉","en":"Observe longer; no intervention if output is fine","cn":"觀察一陣子，若不影響產出則不干涉"},"score":50},{"text":{"zh":"提報上級，認為該成員溝通能力不足","en":"Report to leadership about their communication issues","cn":"提報上級，認為該成員溝通能力不足"},"score":25}]},{"dimension":"collab","dimensionLabel":{"zh":"跨國協作","en":"Cross-border Collab","cn":"跨国协作"},"question":{"zh":"跨國專案遇到資源衝突，其他國家的主管優先處理在地需求時？","en":"A cross-border project hits resource conflicts. Other managers prioritize local needs over yours?","cn":"跨國專案遇到資源衝突，其他國家的主管優先處理在地需求時？"},"options":[{"text":{"zh":"尋求雙贏策略，主動對齊雙方目標與資源優先順序","en":"Identify win-win strategies; align goals and priorities","cn":"尋求雙贏策略，主動對齊雙方目標與資源優先順序"},"score":100},{"text":{"zh":"尋求區域總部的協調與支持","en":"Seek coordination and support from Regional HQ","cn":"尋求區域總部的協調與支持"},"score":75},{"text":{"zh":"堅持己見，試圖說服對方服從專案需求","en":"Be firm; try to convince them to follow project needs","cn":"堅持己見，試圖說服對方服從專案需求"},"score":50},{"text":{"zh":"自行調整進度，不再與該團隊深入協作","en":"Adjust schedule; stop deep collaboration with that team","cn":"自行調整進度，不再與該團隊深入協作"},"score":25}]},{"dimension":"remote","dimensionLabel":{"zh":"遠端管理","en":"Remote Mgmt","cn":"远程管理"},"question":{"zh":"當遠端團隊成員因時差或文化差異導致進度落後時？","en":"When a remote member falls behind due to time zones or cultural gaps?","cn":"當遠端團隊成員因時差或文化差異導致進度落後時？"},"options":[{"text":{"zh":"建立更具彈性的同步機制，主動提供非同步支援工具","en":"Establish flexible syncs and provide async support tools","cn":"建立更具彈性的同步機制，主動提供非同步支援工具"},"score":100},{"text":{"zh":"嚴格要求其配合總部的工作時間","en":"Strictly require them to follow HQ working hours","cn":"嚴格要求其配合總部的工作時間"},"score":75},{"text":{"zh":"增加微管理頻率，確保每小時都有回報","en":"Increase micromanagement; hourly reporting","cn":"增加微管理頻率，確保每小時都有回報"},"score":50},{"text":{"zh":"考慮更換當地的執行團隊","en":"Consider replacing the local execution team","cn":"考慮更換當地的執行團隊"},"score":25}]},{"dimension":"resource","dimensionLabel":{"zh":"資源整合","en":"Resource Integration","cn":"资源整合"},"question":{"zh":"全球總部要求縮減區域預算，但會影響在地關鍵專案時？","en":"Global HQ cuts regional budgets, impacting a key local project?","cn":"全球總部要求縮減區域預算，但會影響在地關鍵專案時？"},"options":[{"text":{"zh":"提出數據化的價值報告，爭取部分保留或資源重分配","en":"Present data-driven value report; seek trade-offs","cn":"提出數據化的價值報告，爭取部分保留或資源重分配"},"score":100},{"text":{"zh":"完全遵循總部指示，停止受影響專案","en":"Follow instructions fully; stop the affected project","cn":"完全遵循總部指示，停止受影響專案"},"score":75},{"text":{"zh":"在在地團隊內私下抱怨，增加內部不滿","en":"Complain within the local team; increase discontent","cn":"在在地團隊內私下抱怨，增加內部不滿"},"score":50},{"text":{"zh":"繞過流程，使用其他隱藏預算繼續執行","en":"Bypass process; use hidden budgets to continue","cn":"繞過流程，使用其他隱藏預算繼續執行"},"score":25}]},{"dimension":"strategy","dimensionLabel":{"zh":"策略對齊","en":"Strategy Alignment","cn":"策略对齐"},"question":{"zh":"當在地市場趨勢與全球長期策略發生明顯偏離時？","en":"Local market trends significantly diverge from the global long-term strategy?","cn":"當在地市場趨勢與全球長期策略發生明顯偏離時？"},"options":[{"text":{"zh":"撰寫適配性提案，向上溝通在地化調整的必要性","en":"Write adaptation proposal; communicate need for local sync","cn":"撰寫適配性提案，向上溝通在地化調整的必要性"},"score":100},{"text":{"zh":"堅持全球策略，忽視在地市場變化","en":"Stick to global strategy; ignore local shifts","cn":"堅持全球策略，忽視在地市場變化"},"score":75},{"text":{"zh":"僅在口頭上對齊，實際操作仍依在地習慣","en":"Align verbally; follow local habits operationally","cn":"僅在口頭上對齊，實際操作仍依在地習慣"},"score":50},{"text":{"zh":"停止向總部回報真實的市場數據","en":"Stop reporting authentic market data to HQ","cn":"停止向總部回報真實的市場數據"},"score":25}]},{"dimension":"decision","dimensionLabel":{"zh":"決策品質","en":"Decision Quality","cn":"决策质量"},"question":{"zh":"在高度不確定的亞太新市場，您會如何做出關鍵商業決策？","en":"How do you make key business decisions in a highly uncertain APAC market?","cn":"在高度不確定的亞太新市場，您會如何做出關鍵商業決策？"},"options":[{"text":{"zh":"採取「小步快跑」試錯，根據迭代數據滾動決策","en":"Adopt 'fail fast' pilot; iterative decision making","cn":"採取「小步快跑」試錯，根據迭代數據滾動決策"},"score":100},{"text":{"zh":"等待完整的市場研究報告完成再行動","en":"Wait for comprehensive market research to complete","cn":"等待完整的市場研究報告完成再行動"},"score":75},{"text":{"zh":"憑藉過往在其他市場的成功經驗直接複製","en":"Copy-paste successful experiences from other markets","cn":"憑藉過往在其他市場的成功經驗直接複製"},"score":50},{"text":{"zh":"觀察競爭對手的動作後再被動跟進","en":"Observe competitor moves and follow passively","cn":"觀察競爭對手的動作後再被動跟進"},"score":25}]}]},"story":{"challenge":{"zh":"跨市場調任的主管，面對的不只是新職務，而是不同文化下的溝通習慣、價值觀與工作期待。真正的挑戰，是如何降低文化差異帶來的誤解，讓同事彼此理解、信任，並更融洽地合作。","en":"For leaders relocating across markets, the challenge goes beyond a new role: communication habits, values and workplace expectations differ. The real challenge is to reduce cultural misunderstandings and help colleagues understand, trust and work well with one another.","cn":"跨市场调任的主管，面对的不只是新职务，而是不同文化下的沟通习惯、价值观与工作期待。真正的挑战，是如何降低文化差异带来的误解，让同事彼此理解、信任，并更融洽地合作。"},"responsibility":{"zh":"任職 Bose 大中華區培訓主管期間，身為跨市場調任的主管之一，我與 HR 合作推動亞太領導力發展，將自身的跨文化管理經驗融入培育方向。","en":"As a Greater China training manager at Bose and a leader relocated across markets, I collaborated with HR on APAC leadership development, bringing firsthand cross-cultural management experience to the program.","cn":"任职 Bose 大中华区培训主管期间，身为跨市场调任的主管之一，我与 HR 合作推动亚太领导力发展，将自身的跨文化管理经验融入培养方向。"},"strategy":[{"heading":{"zh":"文化解碼｜理解差異背後的原因","en":"Cultural Decoding | Understand the Context","cn":"文化解码｜理解差异背后的原因"},"body":{"zh":"從各市場的溝通方式、管理習慣及工作期待切入，練習辨識文化差異，避免用自己的習慣解讀他人的行為。","en":"Explore communication styles, management habits and workplace expectations across markets to recognize cultural differences without interpreting other people's behavior solely through one's own norms.","cn":"从各市场的沟通方式、管理习惯及工作期待切入，练习辨识文化差异，避免用自己的习惯解读他人的行为。"}},{"heading":{"zh":"信任建立｜讓同事願意交流與合作","en":"Trust Building | Strengthen Relationships","cn":"信任建立｜让同事愿意交流与合作"},"body":{"zh":"透過情境討論、同儕交流及衝突管理練習，理解彼此的需求與立場，建立更開放的溝通方式。","en":"Use scenario discussions, peer exchange and conflict-management practice to understand one another's needs and perspectives and build more open communication.","cn":"透过场景讨论、同侪交流及冲突管理练习，理解彼此的需求与立场，建立更开放的沟通方式。"}},{"heading":{"zh":"行動學習｜把共識帶回日常工作","en":"Action Learning | Put Understanding into Practice","cn":"行动学习｜把共识带回日常工作"},"body":{"zh":"以 70-20-10 學習架構連結知識、同儕回饋及實際管理情境，將跨文化理解轉化為可實踐的工作方式。","en":"Connect knowledge, peer feedback and real management situations through the 70-20-10 learning framework, translating cross-cultural understanding into everyday working practices.","cn":"以 70-20-10 学习架构连接知识、同侪反馈及实际管理场景，将跨文化理解转化为可实践的工作方式。"}}],"flow":{"zh":"理解文化差異 → 情境討論與同儕交流 → 練習信任與衝突管理 → 將共同理解落實於工作 → 回饋與持續調整。","en":"Understand cultural differences → discuss scenarios and exchange perspectives → practice trust-building and conflict management → apply shared understanding at work → reflect and adapt.","cn":"理解文化差异 → 场景讨论与同侪交流 → 练习信任与冲突管理 → 将共同理解落实于工作 → 反馈与持续调整。"},"flowTitle":{"zh":"領導力培育流程","en":"Leadership Development Process","cn":"领导力培育流程"},"outcomes":[{"heading":{"zh":"文化理解","en":"Cultural Understanding","cn":"文化理解"},"body":{"zh":"以文化解碼建立共同理解，讓差異成為協作的起點。","en":"Use cultural decoding to build shared understanding and make differences a starting point for collaboration.","cn":"以文化解码建立共同理解，让差异成为协作的起点。"}},{"heading":{"zh":"團隊信任","en":"Team Trust","cn":"团队信任"},"body":{"zh":"將信任建立及跨文化溝通納入領導力發展；參與者的計畫回饋正向，支持更融洽的團隊合作。","en":"Integrated trust-building and cross-cultural communication into leadership development. Participants provided positive program feedback, supporting more harmonious teamwork.","cn":"将信任建立及跨文化沟通纳入领导力发展；参与者的计划反馈正向，支持更融洽的团队合作。"}},{"heading":{"zh":"跨市場管理能力","en":"Cross-Market Leadership","cn":"跨市场管理能力"},"body":{"zh":"以跨市場主管的實際經驗結合 HR 的人才發展視角，形成共同的培育方向。","en":"Combine firsthand cross-market leadership experience with HR's talent-development perspective to shape shared development priorities.","cn":"以跨市场主管的实际经验结合 HR 的人才发展视角，形成共同的培养方向。"}}]}},{"id":"ems_retail","title":{"zh":"EMS 能源管理｜從商務開發到數位營運","en":"EMS Energy Management | From Business Development to Digital Operations","cn":"EMS 能源管理｜从商务开发到数字运营"},"subtitle":{"zh":"當連鎖門市面臨能源成本與設備投資的雙重壓力，如何讓節能效益持續且可驗證？<br>我結合 ESCO 商業模式、PoC 與 AI 工作流，推動 EMS 導入。","en":"How can chain retailers verify lasting energy savings while managing energy and equipment costs?<br>I combine an ESCO business model, PoC and AI workflows to drive EMS adoption.","cn":"当连锁门店面临能源成本与设备投资的双重压力，如何让节能效益持续且可验证？<br>我结合 ESCO 商业模式、PoC 与 AI 工作流，推动 EMS 导入。"},"badge":"Business Development · EMS · AI Adoption","category":"Business Development · EMS · AI Adoption","overview":{"zh":"連鎖門市的店型、設備與用電習慣各異，單靠設備汰換難以持續掌握節能成效。真正的挑戰是降低客戶投資門檻、驗證節能方案，並透過 EMS 建立日常能源管理機制。 負責能源科技創業的商務開發、客戶需求分析、專案規劃及技術協調。結合零售營運經驗與 AI 工作流，推進首批 12 間門市的 EMS 導入，並依節能成效與營運需求規劃後續門市的分階段部署。","en":"Retail stores differ in layout, equipment and energy use. Replacing equipment alone cannot sustain visibility into energy savings. The challenge is to lower investment barriers, validate the solution and establish ongoing energy management through EMS. Lead business development, customer requirements analysis, project planning and technical coordination for an energy-tech venture. Combine retail operations experience and AI workflows to advance the initial 12-store EMS rollout and plan phased deployment to additional stores based on measured savings and operational needs.","cn":"连锁门市的店型、设备与用电习惯各异，单靠设备更换难以持续掌握节能成效。真正的挑战是降低客户投资门槛、验证节能方案，并通过 EMS 建立日常能源管理机制。 负责能源科技创业的商务开发、客户需求分析、项目规划及技术协调。结合零售运营经验与 AI 工作流，推进首批 12 间门市的 EMS 导入，并依节能成效与运营需求规划后续门市的分阶段部署。"},"sections":[{"heading":{"zh":"ESCO 商業模式｜降低投資門檻","en":"ESCO Business Model | Lower Investment Barriers","cn":"ESCO 商业模式｜降低投资门槛"},"body":{"zh":"從客戶需求、現場量測與設備規格出發，設計零前期資本支出的節能服務合作方案，透過節能效益與分潤機制，降低客戶初期設備投資壓力。","en":"Starting from customer needs, site measurements and equipment specifications, designed a zero-upfront-capital energy service proposal using shared energy savings to reduce the initial investment burden.","cn":"从客户需求、现场量测与设备规格出发，设计零前期资本支出的节能服务合作方案，通过节能效益与分润机制，降低客户初期设备投资压力。"}},{"heading":{"zh":"PoC 與 AI 資料工作流｜驗證可行性","en":"PoC & AI Data Workflow | Validate Feasibility","cn":"PoC 与 AI 数据工作流｜验证可行性"},"body":{"zh":"整理門市、坪數、電號及歷史用電資料，建立用電基準，運用 AI 協作製作分析儀表板與節能情境試算 Web App，作為 PoC 的方案評估及後續驗證基礎。","en":"Structured store, area, meter and historical consumption data into baselines; used AI-assisted development to build a dashboard and savings-scenario web app, supporting PoC assessment and subsequent verification.","cn":"整理门市、坪数、电号及历史用电资料，建立用电基准，运用 AI 协作制作分析仪表板与节能情境试算 Web App，作为 PoC 的方案评估及后续验证基础。"}},{"heading":{"zh":"EMS 導入｜從節能到能源營運管理","en":"EMS Implementation | From Savings to Energy Operations","cn":"EMS 导入｜从节能到能源运营管理"},"body":{"zh":"規劃能源管理系統（EMS），整合用電監測、智慧照明與空調控制、異常通報及跨店儀表板，讓管理者掌握各店用電趨勢與設備狀態。統籌首批 12 間門市的現場勘查、資料蒐集、設備安裝及上線規劃。","en":"Planned an energy management system (EMS) combining consumption monitoring, smart lighting and HVAC control, anomaly alerts and a multi-store dashboard to give managers visibility into energy trends and equipment status. Coordinated surveys, data collection and installation and go-live planning for the initial 12 stores.","cn":"规划能源管理系统（EMS），整合用电监测、智能照明与空调控制、异常通报及跨店仪表板，让管理者掌握各店用电趋势与设备状态。统筹首批 12 间门市的现场勘查、资料收集、设备安装及上线规划。"}}],"stats":[{"value":"12","label":{"zh":"首批導入門市","en":"Initial rollout stores","cn":"首批导入门市"}},{"value":"100%","label":{"zh":"場勘與資料蒐集完成","en":"Site surveys & data collection","cn":"场勘与资料收集完成"}},{"value":"10","label":{"zh":"前期儀表板試作門市","en":"Early dashboard prototype stores","cn":"前期仪表板试作门市"}},{"value":"2027.01","label":{"zh":"預計安裝與上線","en":"Planned installation & go-live","cn":"预计安装与上线"}}],"interactive":{"type":"overview","title":{"zh":"ESCO × EMS 能源效益試算","en":"ESCO × EMS Energy Benefits Simulator","cn":"ESCO × EMS 能源效益试算"},"description":{"zh":"以下為能源、財務及 ESG 情境試算。門市數據、分潤、費率與節能比例為模型參數，非客戶實際合約或已實現節能；導入後仍須依實測驗證。","en":"Illustrative energy, financial and ESG scenarios. Store data, sharing ratios, tariffs and savings percentages are model assumptions, not signed terms or realized savings; verify actual outcomes after rollout.","cn":"以下为能源、财务及 ESG 情境试算。门市数据、分润、费率与节能比例为模型参数，非客户实际合同或已实现节能；导入后仍须依实测验证。"}},"story":{"challenge":{"zh":"連鎖門市的店型、設備與用電習慣各異，單靠設備汰換難以持續掌握節能成效。真正的挑戰是降低客戶投資門檻、驗證節能方案，並透過 EMS 建立日常能源管理機制。","en":"Retail stores differ in layout, equipment and energy use. Replacing equipment alone cannot sustain visibility into energy savings. The challenge is to lower investment barriers, validate the solution and establish ongoing energy management through EMS.","cn":"连锁门市的店型、设备与用电习惯各异，单靠设备更换难以持续掌握节能成效。真正的挑战是降低客户投资门槛、验证节能方案，并通过 EMS 建立日常能源管理机制。"},"responsibility":{"zh":"負責能源科技創業的商務開發、客戶需求分析、專案規劃及技術協調。結合零售營運經驗與 AI 工作流，推進首批 12 間門市的 EMS 導入，並依節能成效與營運需求規劃後續門市的分階段部署。","en":"Lead business development, customer requirements analysis, project planning and technical coordination for an energy-tech venture. Combine retail operations experience and AI workflows to advance the initial 12-store EMS rollout and plan phased deployment to additional stores based on measured savings and operational needs.","cn":"负责能源科技创业的商务开发、客户需求分析、项目规划及技术协调。结合零售运营经验与 AI 工作流，推进首批 12 间门市的 EMS 导入，并依节能成效与运营需求规划后续门市的分阶段部署。"},"strategy":[{"heading":{"zh":"ESCO 商業模式｜降低投資門檻","en":"ESCO Business Model | Lower Investment Barriers","cn":"ESCO 商业模式｜降低投资门槛"},"body":{"zh":"從客戶需求、現場量測與設備規格出發，設計零前期資本支出的節能服務合作方案，透過節能效益與分潤機制，降低客戶初期設備投資壓力。","en":"Starting from customer needs, site measurements and equipment specifications, designed a zero-upfront-capital energy service proposal using shared energy savings to reduce the initial investment burden.","cn":"从客户需求、现场量测与设备规格出发，设计零前期资本支出的节能服务合作方案，通过节能效益与分润机制，降低客户初期设备投资压力。"}},{"heading":{"zh":"PoC 與 AI 資料工作流｜驗證可行性","en":"PoC & AI Data Workflow | Validate Feasibility","cn":"PoC 与 AI 数据工作流｜验证可行性"},"body":{"zh":"整理門市、坪數、電號及歷史用電資料，建立用電基準，運用 AI 協作製作分析儀表板與節能情境試算 Web App，作為 PoC 的方案評估及後續驗證基礎。","en":"Structured store, area, meter and historical consumption data into baselines; used AI-assisted development to build a dashboard and savings-scenario web app, supporting PoC assessment and subsequent verification.","cn":"整理门市、坪数、电号及历史用电资料，建立用电基准，运用 AI 协作制作分析仪表板与节能情境试算 Web App，作为 PoC 的方案评估及后续验证基础。"}},{"heading":{"zh":"EMS 導入｜從節能到能源營運管理","en":"EMS Implementation | From Savings to Energy Operations","cn":"EMS 导入｜从节能到能源运营管理"},"body":{"zh":"規劃能源管理系統（EMS），整合用電監測、智慧照明與空調控制、異常通報及跨店儀表板，讓管理者掌握各店用電趨勢與設備狀態。統籌首批 12 間門市的現場勘查、資料蒐集、設備安裝及上線規劃。","en":"Planned an energy management system (EMS) combining consumption monitoring, smart lighting and HVAC control, anomaly alerts and a multi-store dashboard to give managers visibility into energy trends and equipment status. Coordinated surveys, data collection and installation and go-live planning for the initial 12 stores.","cn":"规划能源管理系统（EMS），整合用电监测、智能照明与空调控制、异常通报及跨店仪表板，让管理者掌握各店用电趋势与设备状态。统筹首批 12 间门市的现场勘查、资料收集、设备安装及上线规划。"}}],"flowTitle":{"zh":"EMS 導入流程","en":"EMS Implementation Workflow","cn":"EMS 导入流程"},"flow":{"zh":"客戶需求 → ESCO 商業方案 → PoC 與用電基準 → EMS 安裝與上線 → 持續監測、設備控制及節能效益驗證。","en":"Customer needs → ESCO commercial model → PoC & energy baseline → EMS installation & go-live → Continuous monitoring, equipment control and savings verification.","cn":"客户需求 → ESCO 商业方案 → PoC 与用电基准 → EMS 安装与上线 → 持续监测、设备控制及节能效益验证。"},"outcomes":[{"heading":{"zh":"EMS 導入進度","en":"EMS Rollout Progress","cn":"EMS 导入进度"},"body":{"zh":"完成首批 12 間門市場勘與資料蒐集，將 ESCO 商業方案及 PoC 規劃推進至 EMS 導入階段，預計 2027 年 1 月安裝設備及系統上線。","en":"Completed surveys and data collection for 12 initial stores, advancing the ESCO proposal and PoC planning to the EMS implementation stage. Installation and go-live are planned for January 2027.","cn":"完成首批 12 间门市场勘与资料收集，将 ESCO 商业方案及 PoC 规划推进至 EMS 导入阶段，预计 2027 年 1 月安装设备及系统上线。"}},{"heading":{"zh":"數據決策基礎","en":"Data for Decision-Making","cn":"数据决策基础"},"body":{"zh":"建立前期多店用電基準與 10 店儀表板試作，支援用電趨勢比較、設備規劃與節能情境分析。","en":"Established early multi-store consumption baselines and a 10-store dashboard prototype for trend comparisons, equipment planning and savings scenarios.","cn":"建立前期多店用电基准与 10 店仪表板试作，支持用电趋势比较、设备规划与节能情境分析。"}},{"heading":{"zh":"後續效益驗證","en":"Future Benefit Verification","cn":"后续效益验证"},"body":{"zh":"規劃上線後的量測與驗證、財務效益及減碳評估，以實際數據支持後續擴大導入決策。","en":"Planned post-launch measurement and verification, financial benefit and carbon assessment to support decisions about future expansion based on actual data.","cn":"规划上线后的量测验证、财务效益及减碳评估，以实际数据支持后续扩大导入决策。"}}]}},{"id":"fossil_q","title":{"zh":"Fossil｜智慧穿戴市場導入","en":"Fossil | Wearables Market Entry","cn":"Fossil｜智能穿戴市场导入"},"subtitle":{"zh":"當時尚零售走進智慧穿戴，如何讓第一線既能銷售科技，也能即時解決顧客問題？<br>我建立上市培訓、實機考核及區域客服機制。","en":"How can fashion retail teams sell smart wearables and resolve customer issues on the spot?<br>I built launch training, hands-on assessments and regional customer support.","cn":"当时尚零售走进智能穿戴，如何让一线既能销售科技，也能即时解决顾客问题？<br>我建立上市培训、实机考核及区域客服机制。"},"badge":"GTM · Sales Enablement · Retail Training","category":"GTM · Sales Enablement · Retail Training","overview":{"zh":"智慧穿戴進入時尚零售時，第一線熟悉的是設計、配戴與品牌故事，卻需要在短時間內理解科技功能及售後操作。真正的挑戰，是讓顧客感受到科技如何融入日常生活，而不只是聽到一串規格。 負責台灣智慧穿戴上市培訓、實機操作考核及售後支援流程；將產品功能轉譯成顧客生活情境，支援門市、批發通路與客服，並向亞太訓練團隊分享上市經驗及帶領 TTT。","en":"When smart wearables entered fashion retail, frontline staff knew design, styling and brand stories but had to learn technology and after-sales procedures quickly. The challenge was to show how technology fits into customers' daily lives, rather than simply list specifications. Led Taiwan wearable launch training, hands-on assessment and after-sales support processes; translated product features into customer lifestyle scenarios, supported retail, wholesale and CS teams, and shared launch experience through APAC Train-the-Trainer sessions.","cn":"智能穿戴进入时尚零售时，一线熟悉的是设计、佩戴与品牌故事，却需要在短时间内理解科技功能及售后操作。真正的挑战，是让顾客感受到科技如何融入日常生活，而不只是听到一串规格。 负责台湾智能穿戴上市培训、实机操作考核及售后支持流程；将产品功能转译成顾客生活场景，支持门店、批发渠道与客服，并向亚太培训团队分享上市经验及带领 TTT。"},"sections":[{"heading":{"zh":"降低科技門檻｜先讓員工敢用","en":"Build Tech Confidence | Learn by Doing","cn":"降低科技门槛｜先让员工敢用"},"body":{"zh":"設計實機操作與標準流程，要求同仁每次回辦公室時立即演示，將操作視為能力考核，確保第一線真正會使用、能向顧客解說及排除基本問題。","en":"Designed hands-on operating procedures and required staff to demonstrate them whenever they returned to the office. Treated each demonstration as a practical assessment of product use, customer explanation and basic troubleshooting.","cn":"设计实机操作与标准流程，要求同仁每次回办公室时立即演示，将操作视为能力考核，确保一线真正会使用、能向顾客解说及排除基本问题。"}},{"heading":{"zh":"轉譯產品價值｜從科技規格到生活情境","en":"Translate Product Value | From Specs to Lifestyle","cn":"转译产品价值｜从科技规格到生活场景"},"body":{"zh":"根據品牌定位及客群需求設計銷售情境，讓不同品牌的智慧穿戴產品以符合顧客習慣的方式展示功能、風格及配戴價值。","en":"Design sales scenarios around brand positioning and customer needs, demonstrating functionality, style and wearability in ways that resonate with different audiences.","cn":"根据品牌定位及客群需求设计销售场景，让不同品牌的智能穿戴产品以符合顾客习惯的方式展示功能、风格及佩戴价值。"}},{"heading":{"zh":"區域支援｜讓問題在第一線解決","en":"Regional Support | Resolve Issues at the Frontline","cn":"区域支持｜让问题在一线解决"},"body":{"zh":"指定全台 11 個區域客服窗口，由重點門市副店長擔任，即時透過電話指導同仁解決顧客問題；無法處理的個案再升級至我，我也與客服（CS）共同完成複雜、難以解決的客訴。讓門市、區域及總部形成分層支援機制。","en":"Established 11 regional customer-service contacts across Taiwan, staffed by selected assistant store managers providing immediate telephone support. Unresolved cases were escalated to me, and I partnered with Customer Service (CS) to resolve complex complaints.","cn":"指定全台 11 个区域客服窗口，由重点门店副店长担任，即时透过电话指导同仁解决顾客问题；无法处理的个案再升级至我，我也与客服（CS）共同完成复杂、难以解决的客诉。让门店、区域及总部形成分层支持机制。"}},{"heading":{"zh":"新品上市與銷售賦能流程","en":"Launch & Sales Enablement Process","cn":"新品上市与销售赋能流程"},"body":{"zh":"產品功能與品牌定位 → 實機操作與能力考核 → 生活情境展示及銷售演練 → 區域副店長電話支援 → 複雜個案升級與客服協作 → 亞太 TTT 經驗分享。","en":"Product features and brand positioning → hands-on assessment → lifestyle demonstrations and sales practice → regional assistant manager phone support → escalation and CS coordination → APAC Train-the-Trainer sharing.","cn":"产品功能与品牌定位 → 实机操作与能力考核 → 生活场景展示及销售演练 → 区域副店长电话支持 → 复杂个案升级与客服协作 → 亚太 TTT 经验分享。"}}],"stats":[{"value":"1,000+","label":{"zh":"單季銷售件數","en":"Quarterly unit sales","cn":"单季销售件数"}},{"value":"NT$500K","label":{"zh":"單店單日智慧穿戴銷售額","en":"Single-store daily wearable sales","cn":"单店单日智能穿戴销售额"}},{"value":"6%","label":{"zh":"首年達成台灣市佔（GfK）","en":"First-year Taiwan market share (GfK)","cn":"首年达成台湾市占（GfK）"}},{"value":"11","label":{"zh":"全台區域客服窗口","en":"Regional customer service contacts across Taiwan","cn":"全台区域客服窗口"}}],"interactive":{"type":"simulator","title":{"zh":"Wear OS 實境展示","en":"Wear OS Simulator","cn":"Wear OS 实境展示"},"description":{"zh":"直接在此體驗 Wear OS 的互動功能。包含多語系切換、通知模擬與硬體按鍵操作。","en":"Experience Fossil Q features directly. Includes multilingual support, notification simulation, and hardware buttons.","cn":"直接在此体验 Wear OS 的互动功能。包含多语系切换、通知模拟与硬体按键操作。"},"logic":["Wear OS watch simulator: top button triggers Google Pay, middle crown toggles watch face / app menu, bottom button starts workout tracking.","App menu opens heart rate, messages, weather, music and navigation screens with the original sample notifications, playlist and map directions below.","Brand matrix selector switches among Fossil Q / Skagen / Michael Kors / Emporio Armani, showing each brand's title, goal, description and 3 features (see options)."],"options":[{"value":"top","label":{"zh":"上鍵 (G-Pay)","en":"Top Button","cn":"上键 (G-Pay)"},"result":{"zh":"啟動 Google Pay 支付","en":"Trigger Google Pay","cn":"启动 Google Pay 支付"}},{"value":"mid","label":{"zh":"中冠 (Home)","en":"Middle Crown","cn":"中冠 (Home)"},"result":{"zh":"切換錶面 / 應用選單","en":"Home / Menu Toggle","cn":"切换表面 / 应用选单"}},{"value":"bot","label":{"zh":"下鍵 (Sport)","en":"Bottom Button","cn":"下键 (Sport)"},"result":{"zh":"快速啟動運動追蹤","en":"Start Workout","cn":"快速启动运动追踪"}}],"scenarios":{"menu":{"back":{"zh":"返回","en":"Back","cn":"返回"},"hr":{"zh":"心率","en":"HR","cn":"心率"},"msg":{"zh":"訊息","en":"Messages","cn":"讯息"},"weather":{"zh":"天氣","en":"Weather","cn":"天气"},"music":{"zh":"音樂","en":"Music","cn":"音乐"},"map":{"zh":"導航","en":"Nav","cn":"导航"}},"messages":[{"sender":{"zh":"Line","en":"Line","cn":"Line"},"text":{"zh":"媽: 今晚回家吃飯嗎？","en":"Mom: Dinner tonight?","cn":"妈: 今晚回家吃饭吗？"}},{"sender":{"zh":"行事曆","en":"Calendar","cn":"行事历"},"text":{"zh":"3:00 PM 專案會議","en":"3:00 PM Project Meeting","cn":"3:00 PM 专案会议"}},{"sender":{"zh":"Instagram","en":"Instagram","cn":"Instagram"},"text":{"zh":"Rick 開始追蹤你","en":"Rick started following you","cn":"Rick 开始追踪你"}}],"music":{"title":{"zh":"播放中","en":"Now Playing","cn":"播放中"},"playlist":["Shape of You","Despacito","See You Again","Uptown Funk"]},"map":{"dist":{"zh":"50公尺後","en":"50m","cn":"50米后"},"dir":{"zh":"向右轉","en":"Turn Right","cn":"向右转"},"dest":{"zh":"目的地: 台北101","en":"Dest: Taipei 101","cn":"目的地: 台北101"}},"brands":[{"name":"Fossil Q","title":{"zh":"復古靈魂，現代科技","en":"Vintage Soul, Modern Tech","cn":"复古灵魂，现代科技"},"goal":{"zh":"目標：學生 / 新鮮人","en":"Target: Students / Fresh Grads","cn":"目标：学生 / 新鲜人"},"description":{"zh":"強調高 CP 值與多樣化快拆錶帶，將科技融入美式復古情懷。","en":"High value proposition with interchangeable straps. Tech meets vintage soul.","cn":"强调高 CP 值与多样化快拆表带，将科技融入美式复古情怀。"},"scale":"Scale","features":[{"label":{"zh":"戰術","en":"Strategy","cn":"战术"},"value":{"zh":"套裝組合","en":"Bundle Kits","cn":"套装组合"}},{"label":{"zh":"演示","en":"Demo","cn":"演示"},"value":{"zh":"10秒換錶帶＋快速配對","en":"Swap + Fast Pair","cn":"10秒换表带＋快速配对"}},{"label":{"zh":"社群","en":"Community","cn":"社群"},"value":{"zh":"#MySmartStyle","en":"#MySmartStyle","cn":"#MySmartStyle"}}]},{"name":"Skagen","title":{"zh":"極簡美學，少即是多","en":"Minimalist Aesthetics","cn":"北欧极简，少即是多"},"goal":{"zh":"目標：設計師 / 極簡主義者","en":"Target: Designers / Minimalists","cn":"目标：设计师 / 极简主义者"},"description":{"zh":"針對追求身心平衡的族群。以北歐極簡設計與「不打擾」的智慧通知為核心。","en":"Focus on wellness and balance. Nordic design with non-intrusive notifications.","cn":"针对追求身心平衡的族群。以北欧极简设计与「不打扰」的智慧通知为核心。"},"scale":"Niche","features":[{"label":{"zh":"產品","en":"Product","cn":"产品"},"value":{"zh":"指針智慧錶","en":"Hybrid Smartwatch","cn":"指针智慧表"}},{"label":{"zh":"價值","en":"Value","cn":"价值"},"value":{"zh":"身心平衡","en":"Wellness","cn":"身心平衡"}},{"label":{"zh":"通路","en":"Channel","cn":"通路"},"value":{"zh":"誠品書店","en":"Eslite Bookstore","cn":"诚品书店"}}]},{"name":"Michael Kors","title":{"zh":"奢華隨行","en":"Luxury on the Go","cn":"奢华随行"},"goal":{"zh":"目標：時尚 KOL / 名媛","en":"Target: Fashion KOLs / Socialites","cn":"目标：时尚 KOL / 名媛"},"description":{"zh":"將智慧錶打造為派對焦點與自拍神器。","en":"Making the smartwatch the center of attention at parties. The ultimate selfie tool.","cn":"将智慧表打造为派对焦点与自拍神器。"},"scale":"Premium","features":[{"label":{"zh":"設計","en":"Design","cn":"设计"},"value":{"zh":"水鑽","en":"Crystal / Pavé","cn":"水钻"}},{"label":{"zh":"社群","en":"Social","cn":"社群"},"value":{"zh":"自拍遙控","en":"Selfie Remote","cn":"自拍遥控"}},{"label":{"zh":"促銷","en":"Promotion","cn":"促销"},"value":{"zh":"限量版","en":"Limited Edition","cn":"限量版"}}]},{"name":"Emporio Armani","title":{"zh":"動態優雅","en":"Dynamic Elegance","cn":"动态优雅"},"goal":{"zh":"目標：商務菁英","en":"Target: Business Elite","cn":"目标：商务菁英"},"description":{"zh":"針對商務人士。強調與西裝的完美契合及高效能商務輔助 (支付、時區)。","en":"For business pros. Perfectly matches suits with high-efficiency tools (Pay, Time Zones).","cn":"针对商务人士。强调与西装的完美契合及高效能商务辅助 (支付、时区)。"},"scale":"Elite","features":[{"label":{"zh":"功能","en":"Function","cn":"功能"},"value":{"zh":"行程管理","en":"Smart Agenda","cn":"行程管理"}},{"label":{"zh":"旅行","en":"Travel","cn":"旅行"},"value":{"zh":"雙時區","en":"Dual Time Zone","cn":"双时区"}},{"label":{"zh":"商務","en":"Business","cn":"商务"},"value":{"zh":"隱私","en":"Privacy","cn":"隐私"}}]}]}},"story":{"challenge":{"zh":"智慧穿戴進入時尚零售時，第一線熟悉的是設計、配戴與品牌故事，卻需要在短時間內理解科技功能及售後操作。真正的挑戰，是讓顧客感受到科技如何融入日常生活，而不只是聽到一串規格。","en":"When smart wearables entered fashion retail, frontline staff knew design, styling and brand stories but had to learn technology and after-sales procedures quickly. The challenge was to show how technology fits into customers' daily lives, rather than simply list specifications.","cn":"智能穿戴进入时尚零售时，一线熟悉的是设计、佩戴与品牌故事，却需要在短时间内理解科技功能及售后操作。真正的挑战，是让顾客感受到科技如何融入日常生活，而不只是听到一串规格。"},"responsibility":{"zh":"負責台灣智慧穿戴上市培訓、實機操作考核及售後支援流程；將產品功能轉譯成顧客生活情境，支援門市、批發通路與客服，並向亞太訓練團隊分享上市經驗及帶領 TTT。","en":"Led Taiwan wearable launch training, hands-on assessment and after-sales support processes; translated product features into customer lifestyle scenarios, supported retail, wholesale and CS teams, and shared launch experience through APAC Train-the-Trainer sessions.","cn":"负责台湾智能穿戴上市培训、实机操作考核及售后支持流程；将产品功能转译成顾客生活场景，支持门店、批发渠道与客服，并向亚太培训团队分享上市经验及带领 TTT。"},"strategy":[{"heading":{"zh":"降低科技門檻｜先讓員工敢用","en":"Build Tech Confidence | Learn by Doing","cn":"降低科技门槛｜先让员工敢用"},"body":{"zh":"設計實機操作與標準流程，要求同仁每次回辦公室時立即演示，將操作視為能力考核，確保第一線真正會使用、能向顧客解說及排除基本問題。","en":"Designed hands-on operating procedures and required staff to demonstrate them whenever they returned to the office. Treated each demonstration as a practical assessment of product use, customer explanation and basic troubleshooting.","cn":"设计实机操作与标准流程，要求同仁每次回办公室时立即演示，将操作视为能力考核，确保一线真正会使用、能向顾客解说及排除基本问题。"}},{"heading":{"zh":"轉譯產品價值｜從科技規格到生活情境","en":"Translate Product Value | From Specs to Lifestyle","cn":"转译产品价值｜从科技规格到生活场景"},"body":{"zh":"根據品牌定位及客群需求設計銷售情境，讓不同品牌的智慧穿戴產品以符合顧客習慣的方式展示功能、風格及配戴價值。","en":"Design sales scenarios around brand positioning and customer needs, demonstrating functionality, style and wearability in ways that resonate with different audiences.","cn":"根据品牌定位及客群需求设计销售场景，让不同品牌的智能穿戴产品以符合顾客习惯的方式展示功能、风格及佩戴价值。"}},{"heading":{"zh":"區域支援｜讓問題在第一線解決","en":"Regional Support | Resolve Issues at the Frontline","cn":"区域支持｜让问题在一线解决"},"body":{"zh":"指定全台 11 個區域客服窗口，由重點門市副店長擔任，即時透過電話指導同仁解決顧客問題；無法處理的個案再升級至我，我也與客服（CS）共同完成複雜、難以解決的客訴。讓門市、區域及總部形成分層支援機制。","en":"Established 11 regional customer-service contacts across Taiwan, staffed by selected assistant store managers providing immediate telephone support. Unresolved cases were escalated to me, and I partnered with Customer Service (CS) to resolve complex complaints.","cn":"指定全台 11 个区域客服窗口，由重点门店副店长担任，即时透过电话指导同仁解决顾客问题；无法处理的个案再升级至我，我也与客服（CS）共同完成复杂、难以解决的客诉。让门店、区域及总部形成分层支持机制。"}}],"flowTitle":{"zh":"新品上市與銷售賦能流程","en":"Launch & Sales Enablement Process","cn":"新品上市与销售赋能流程"},"flow":{"zh":"產品功能與品牌定位 → 實機操作與能力考核 → 生活情境展示及銷售演練 → 區域副店長電話支援 → 複雜個案升級與客服協作 → 亞太 TTT 經驗分享。","en":"Product features and brand positioning → hands-on assessment → lifestyle demonstrations and sales practice → regional assistant manager phone support → escalation and CS coordination → APAC Train-the-Trainer sharing.","cn":"产品功能与品牌定位 → 实机操作与能力考核 → 生活场景展示及销售演练 → 区域副店长电话支持 → 复杂个案升级与客服协作 → 亚太 TTT 经验分享。"},"outcomes":[{"heading":{"zh":"新品上市銷售成果","en":"Launch Sales Results","cn":"新品上市销售成果"},"body":{"zh":"Fossil Q 與 Michael Kors Access 於 2016 年第四季合計銷售逾 1,000 件；智慧穿戴產品首年達成台灣市佔目標 6%。 市佔數據來源：GfK。","en":"Combined Fossil Q and Michael Kors Access sales exceeded 1,000 units in Q4 2016; the Taiwan wearables business achieved its 6% market-share target in the first year. Market-share source: GfK.","cn":"Fossil Q 与 Michael Kors Access 于 2016 年第四季合计销售逾 1,000 件；智能穿戴产品首年达成台湾市占目标 6%。 市占数据来源：GfK。"}},{"heading":{"zh":"單店銷售標竿","en":"Single-Store Sales Benchmark","cn":"单店销售标杆"},"body":{"zh":"台南新光三越單一門市智慧穿戴產品單日銷售達 NT$500,000，成為亞太標竿案例。","en":"A Tainan Shin Kong Mitsukoshi store recorded NT$500,000 in wearable sales in one day, becoming an APAC benchmark case.","cn":"台南新光三越单一门店智能穿戴产品单日销售达 NT$500,000，成为亚太标杆案例。"}},{"heading":{"zh":"服務能力與跨區複製","en":"Service Capability & Regional Knowledge Sharing","cn":"服务能力与跨区复制"},"body":{"zh":"建立實機考核與全台 11 個區域客服窗口，協助 CS 處理複雜客訴；同時將台灣上市經驗與產品培訓做法分享至亞太團隊，帶領 TTT。","en":"Established practical assessment and 11 regional service contacts across Taiwan, worked with CS to resolve complex complaints, and shared Taiwan launch training practices with APAC teams through TTT.","cn":"建立实机考核与全台 11 个区域客服窗口，协助 CS 处理复杂客诉；同时将台湾上市经验与产品培训做法分享至亚太团队，带领 TTT。"}}]}},{"id":"foundation","title":{"zh":"Fossil Foundation｜公益與員工關係維護","en":"Fossil Foundation | Social Impact & Employee Relations","cn":"Fossil Foundation｜公益与员工关系维护"},"subtitle":{"zh":"如何讓公益不只是捐款，而是深化員工關係的機會？<br>我結合基金會資源與全台員工參與，將關懷融入日常服務。","en":"How can corporate giving go beyond donations to strengthen employee relationships?<br>I connected foundation resources with employee volunteering across Taiwan to embed empathy in everyday service.","cn":"如何让公益不只是捐款，而是深化员工关系的机会？<br>我结合基金会资源与全台员工参与，将关怀融入日常服务。"},"badge":"CSR · Employee Engagement · Talent Development","category":"CSR · Employee Engagement · Talent Development","overview":{"zh":"零售第一線每天面對高度情緒勞動，但公益活動如果只停留在捐款，就很難讓同仁親身理解企業的社會責任。真正的挑戰是如何讓辦公室與門市同仁都能參與，把關懷人的理念帶回日常服務。 負責台灣 Fossil Foundation 公益專案，爭取基金會資源、協調公益夥伴並規劃員工活動。透過不同形式的參與，連結企業社會責任、員工凝聚力與服務培育。","en":"Frontline retail teams face demanding interpersonal situations. Donations alone do not give employees a personal connection to corporate social responsibility. The challenge was to engage both office and store teams and translate that experience into everyday service. Led Taiwan Fossil Foundation initiatives, secured foundation resources, coordinated nonprofit partners and planned employee engagement activities. Connected corporate social responsibility, team cohesion and service development through different forms of participation.","cn":"零售一线每天面对高度情绪劳动，但公益活动如果只停留在捐款，就很难让同事亲身理解企业的社会责任。真正的挑战是如何让办公室与门店同事都能参与，把关怀人的理念带回日常服务。 负责台湾 Fossil Foundation 公益项目，争取基金会资源、协调公益伙伴并规划员工活动。通过不同形式的参与，连接企业社会责任、员工凝聚力与服务培育。"},"sections":[{"heading":{"zh":"核心目標","en":"Core Objectives","cn":"核心目标"},"body":{"zh":"壓力釋放：提供非工作場域的交流機會，緩解前線人員的工作壓力。；DEI 文化培養：透過與喜憨兒的互動，學習面對神經多樣性 (Neurodiversity) 的包容與耐心。；ESG 社會影響力：結合員工培訓與社會責任，具體實踐品牌對社會的關懷。","en":"Stress Relief：Providing a non-work environment to alleviate frontline stress.；DEI Cultivation：Learning patience and inclusivity globally through interaction with Neurodiversity individuals.；ESG Social Impact：Combining staff training with social responsibility.","cn":"压力释放：提供非工作场域的交流机会，缓解前线人员的工作压力。；DEI 文化培养：透过与喜憨儿的互动，学习面对神经多样性 (Neurodiversity) 的包容与耐心。；ESG 社会影响力：结合员工培训与社会责任，具体实践品牌对社会的关怀。"}},{"heading":{"zh":"總部辦公室：節慶互動與環境打造","en":"Back Office: Holiday Engagement","cn":"总部办公室：节庆互动与环境打造"},"body":{"zh":"將公益融入日常辦公環境，透過節慶活動強化內部凝聚力與對企業價值的認同。 節慶工作坊：中秋、端午、聖誕及過年期間，邀請喜憨兒走入辦公室，帶領員工動手包粽子、裝飾聖誕樹，建立溫暖的互動場景。；公益餐敘 (Catering)：各大部門餐敘優先採購「喜憨兒餐廳」餐點，在公司內部進行餐敘 (Employee Bonding)，將消費轉化為社會正向力。；社會融入：讓辦公室同仁在忙碌之餘，與憨兒們共同建立良好感情。","en":"Integrating social values into daily environment to strengthen internal identity. Workshops：Holiday events (CNY, Dragon Boat/Zongzi, Christmas) involving direct interaction with Careus Foundation members.；Conscious Catering：Prioritizing Careus Restaurant for internal departmental gatherings (Employee Bonding) to support social welfare.；Integration：Enabling staff to build genuine connections with Careus members during office hours.","cn":"将公益融入日常办公环境，透过节庆活动强化内部凝聚力与对企业价值的认同。 节庆工作坊：中秋、端午、圣诞及过年期间，邀请喜憨儿走入办公室，带领员工动手包粽子、装饰圣诞树，建立温暖的互动场景。；公益餐叙 (Catering)：各大部门餐叙优先采购“喜憨儿餐厅”餐点，在公司内部进行餐叙 (Employee Bonding)，将消费转化为社会正向力。；社会融入：让办公室同仁在忙碌之余，与憨儿们共同建立良好感情。"}},{"heading":{"zh":"前線櫃位：同理心賦能計畫","en":"Frontline: Empathy Empowerment","cn":"前线柜位：同理心赋能计画"},"body":{"zh":"針對高壓勞動的第一線同仁，透過深度體驗轉化服務心態，提升對人的親和力。 喜憨兒基金會天鵝堡參訪：於銷售淡季，挑選各櫃點「影響力者」及「業績冠軍」前往喜憨兒基金會天鵝堡深度參訪。；生命教育體驗：與憨兒共同生活與勞作，讓同仁有更多的感官體悟，學習非語言的深度溝通。；親和力提升：將在基地獲得的感動轉化為櫃檯服務動能，增加對多元客群的同理心與服務韌性。","en":"Transforming service mindsets for frontline staff through deep immersive experiences. Children Are Us Foundation’s Swan Castle Retreat：Selecting 'Influencers' and 'Sales Champions' for multi-day visits to Children Are Us Foundation’s Swan Castle during off-peak seasons.；Life Education：Living and working alongside Careus members to gain deeper sensory insights and non-verbal skills.；Affinity Boost：Translating base experiences into counter-service energy, boosting resilience and empathy for diverse customers.","cn":"针对高压劳动的第一线同仁，透过深度体验转化服务心态，提升对人的亲和力。 喜憨儿基金会天鹅堡参访：于销售淡季，挑选各柜点“影响力者”及“业绩冠军”前往喜憨儿基金会天鹅堡深度参访。；生命教育体验：与憨儿共同生活与劳作，让同仁有更多的感官体悟，学习非语言的深度沟通。；亲和力提升：将在基地获得的感动转化为柜台服务动能，增加对多元客群的同理心与服务韧性。"}},{"heading":{"zh":"由內而外的正向循環","en":"Positive Cycle from Within","cn":"由内而外的正向循环"},"body":{"zh":"這不僅是一次公益活動，更是一場關於「人」的深層培訓。當員工的心被溫暖了，傳遞出去的服務才會有溫度。 同理心 (Empathy)：面對憨兒的天真與直接，員工學會放下防備，用更單純的心去感受與回應。；韌性 (Resilience)：看見憨兒努力生活的態度，激勵員工面對工作挑戰時的正向心態。；凝聚力 (Cohesion)：共同完成任務的過程，強化了團隊成員間的連結與歸屬感。","en":"This was not just charity, but deep training about 'people'. When staff hearts are warmed, their service becomes warmer. Empathy：Learning to drop defenses and respond with a pure heart.；Resilience：Inspired by the children's attitude towards life.；Cohesion：Strengthening team belonging through shared tasks.","cn":"这不仅是一次公益活动，更是一场关于“人”的深层培训。当员工的心被温暖了，传递出去的服务才会有温度。 同理心 (Empathy)：面对憨儿的天真与直接，员工学会放下防备，用更单纯的心去感受与回应。；韧性 (Resilience)：看见憨儿努力生活的态度，激励员工面对工作挑战时的正向心态。；凝聚力 (Cohesion)：共同完成任务的过程，强化了团队成员间的连结与归屬感。"}}],"stats":[{"value":"US$60K","label":{"zh":"爭取喜憨兒基金會公益資金","en":"Funding secured for Children Are Us Foundation","cn":"争取喜憨儿基金会公益资金"}},{"value":"574","label":{"zh":"累計公益活動參與人次","en":"Cumulative event participations","cn":"累计公益活动参与人次"}},{"value":"921","label":{"zh":"公益活動累計時數（小時）","en":"Total volunteer activity hours","cn":"公益活动累计时数（小时）"}},{"value":{"zh":"全球第 3","en":"Global #3","cn":"全球第 3"},"label":{"zh":"2017 台灣基金會績效","en":"2017 Taiwan foundation performance","cn":"2017 台湾基金会绩效"}}],"interactive":{"type":"simulator","title":{"zh":"零售同理心轉化模擬器","en":"Retail Empathy Transformation Simulator","cn":"零售同理心转化模拟器"},"intro":{"zh":"以下 10 個零售服務示意情境，練習如何把壓力與衝突轉化為理解顧客的機會。分數僅供情境比較，非實際員工或顧客評量。","en":"Practice responses to 10 illustrative retail scenarios. Scores are illustrative comparisons, not measured employee or customer outcomes.","cn":"以下 10 个零售服务示意场景，练习如何把压力与冲突转化为理解顾客的机会。分数仅供场景比较，并非实际员工或顾客评量。"},"metrics":{"zh":{"stress":"心理壓力","warmth":"品牌溫度"},"en":{"stress":"Stress","warmth":"Warmth"},"cn":{"stress":"心理压力","warmth":"品牌温度"}},"logic":{"zh":"點選情境編號切換 10 個場景，每場景二選一（標準處理／同理轉化），選後顯示 impact 與心理壓力／品牌溫度數值。","en":"Select a scenario number to switch among 10 scenarios; each offers two options (standard vs. empathy), then shows the impact and stress/warmth values.","cn":"点选情境编号切换 10 个场景，每场景二选一（标准处理／同理转化），选后显示 impact 与心理压力／品牌温度数值。"},"scenarios":[{"question":{"zh":"情境 1：週年慶人潮爆滿，一位年長顧客排隊太久面露不悅。","en":"Scenario 1: Anniversary sale is packed. An elderly customer looks upset after waiting too long.","cn":"情境 1：周年庆人潮爆满，一位年长顾客排队太久面露不悦。"},"options":[{"label":{"zh":"標準處理：告知進度","en":"Standard: Inform Policy","cn":"标准处理：告知进度"},"text":{"zh":"「不好意思現在人比較多，請您耐心等候。」","en":"Sorry, it's busy right now. Please wait patiently.","cn":"“不好意思现在人比较多，请您耐心等候。”"},"impact":{"zh":"引發無力感：顧客感覺被敷衍，壓力指數上升。","en":"Helplessness: Customer feels dismissed; stress rises.","cn":"引发无力感：顾客感觉被敷衍，压力指数上升。"},"result":{"stress":70,"warmth":20}},{"label":{"zh":"同理轉化：感同身受","en":"Empathy: Acknowledge","cn":"同理转化：感同身受"},"text":{"zh":"「讓您久等了！我看您站了好一陣子，一定很累。我先幫您查詢需要的商品，加快流程。」","en":"Thanks for waiting! I see you've been standing for a while. Let me check what you need to speed this up.","cn":"“让您久等了！我看您站了好一阵子，一定很累。我先帮您查询需要的商品，加快流程。”"},"impact":{"zh":"建立連結：主動看見顧客的辛勞，化解焦慮。","en":"Connection: Validating their effort reduces anxiety.","cn":"建立连结：主动看见顾客的辛劳，化解焦虑。"},"result":{"stress":30,"warmth":90}}]},{"question":{"zh":"情境 2：孩童在櫃位好奇觸摸昂貴展示品，家長在旁滑手機。","en":"Scenario 2: A child touches expensive displays while parents are on their phones.","cn":"情境 2：孩童在柜位好奇触摸昂贵展示品，家长在旁滑手机。"},"options":[{"label":{"zh":"標準處理：制止行為","en":"Standard: Stop Behavior","cn":"标准处理：制止行为"},"text":{"zh":"「小朋友，請勿觸摸展品喔，這個很貴。」","en":"Kid, please don't touch that. It's expensive.","cn":"“小朋友，请勿触摸展品喔，这个很贵。”"},"impact":{"zh":"製造尷尬：家長感到防禦心，孩童感到受挫。","en":"Embarrassment: Defensive parents, frustrated child.","cn":"制造尴尬：家长感到防御心，孩童感到受挫。"},"result":{"stress":60,"warmth":10}},{"label":{"zh":"同理轉化：引導探索","en":"Empathy: Guide Exploration","cn":"同理转化：引导探索"},"text":{"zh":"「哇，你眼光很好喔！這是我們最新的設計。來，我示範給你看怎麼操作，我們一起愛惜它。」","en":"Wow, you have good taste! Let me show you how it works properly. Let's take care of it together.","cn":"“哇，你眼光很好喔！这是我们最新的设计。来，我示范给你看怎么操作，我们一起爱惜它。”"},"impact":{"zh":"寓教於樂：將破壞風險轉化為互動體驗。","en":"Edu-tainment: Transforming risk into interaction.","cn":"寓教于乐：将破坏风险转化为互动体验。"},"result":{"stress":20,"warmth":95}}]},{"question":{"zh":"情境 3：顧客想退貨但未帶發票，語氣開始急躁。","en":"Scenario 3: Customer returns item without receipt and gets impatient.","cn":"情境 3：顾客想退货但未带发票，语气开始急躁。"},"options":[{"label":{"zh":"標準處理：堅持規則","en":"Standard: Enforce Rule","cn":"标准处理：坚持规则"},"text":{"zh":"「沒有發票我們按照規定真的沒辦法處理退貨。」","en":"No return without a receipt. That's the rule.","cn":"“没有发票我们按照规定真的没办法处理退货。”"},"impact":{"zh":"設立高牆：顧客感到被刁難，衝突升溫。","en":"Wall-up: Customer feels blocked; conflict escalates.","cn":"设立高墙：顾客感到被刁难，冲突升温。"},"result":{"stress":80,"warmth":0}},{"label":{"zh":"同理轉化：尋求方案","en":"Empathy: Seek Solution","cn":"同理转化：寻求方案"},"text":{"zh":"「別急，我了解這造成您的困擾。如果您有會員卡，我試著幫您調閱購買紀錄看看能否協助。」","en":"Don't worry. If you have a membership, let me try to look up your purchase history.","cn":"“别急，我了解这造成您的困扰。如果您有会员卡，我试着帮您调閱购买纪录看看能否协助。”"},"impact":{"zh":"展現熱忱：即使結果未定，至少展現解決誠意。","en":"Sincerity: Showing effort to solve vs. blocking.","cn":"展现热忱：即使结果未定，至少展现解决诚意。"},"result":{"stress":40,"warmth":85}}]},{"question":{"zh":"情境 4：顾客指名要買的熱銷款剛好缺貨。","en":"Scenario 4: The hot item the customer wants is out of stock.","cn":"情境 4：顾客指名要买的热销款刚好缺货。"},"options":[{"label":{"zh":"標準處理：直接告知","en":"Standard: Direct Fact","cn":"标准处理：直接告知"},"text":{"zh":"「不好意思，這款目前全省缺貨喔。」","en":"Sorry, sold out nationwide.","cn":"“不好意思，这款目前全省缺货喔。”"},"impact":{"zh":"終止對話：直接切斷顧客的購物期待。","en":"Dead End: Cutting off the shopping expectation.","cn":"终止对话：直接切断顾客的购物期待。"},"result":{"stress":50,"warmth":10}},{"label":{"zh":"同理轉化：探索需求","en":"Empathy: Explore Needs","cn":"同理转化：探索需求"},"text":{"zh":"「這款真的很搶手！其實它有個兄弟款功能很接近，而且今天剛好有現貨，要不要試試看？」","en":"That one is popular! Actually, this other model is very similar and available. Want to try it?","cn":"“这款真的很抢手！其实它有个兄弟款功能很接近，而且今天刚好有现货，要不要试试看？”"},"impact":{"zh":"延續熱情：提供替代方案，維持購物興致。","en":"Momentum: Offering alternatives keeps interest alive.","cn":"延续热情：提供替代方案，维持购物兴致。"},"result":{"stress":20,"warmth":80}}]},{"question":{"zh":"情境 5：顧客拿著有瑕疵的商品回來換貨，表情憤怒。","en":"Scenario 5: Angry customer brings back a defective product.","cn":"情境 5：顾客拿着(zhe)有瑕疵的商品回来换货，表情愤怒。"},"options":[{"label":{"zh":"標準處理：檢查商品","en":"Standard: Inspect First","cn":"标准处理：检查商品"},"text":{"zh":"「請讓我檢查一下瑕疵在哪裡，確認是否為人為因素。」","en":"Let me check if this defect was caused by misuse.","cn":"“请让我检查一下瑕疵在哪里，确认是否为人为因素。”"},"impact":{"zh":"質疑開局：暗示顧客可能弄壞商品，火上加油。","en":"Distrust: Hinting customer blame fuels anger.","cn":"质疑开局：暗示顾客可能弄坏商品，火上加油。"},"result":{"stress":90,"warmth":0}},{"label":{"zh":"同理轉化：優先致歉","en":"Empathy: Apologize First","cn":"同理转化：优先致歉"},"text":{"zh":"「這真的不應該發生！讓您多跑一趟真的很抱歉。我們馬上為您更換新品。」","en":"This shouldn't happen! Sorry for the extra trip. We'll replace it for you immediately.","cn":"“这真的不应该发生！让您多跑一趟真的很抱歉。我们马上为您更换新品。”"},"impact":{"zh":"緩解情緒：先承認疏失，快速平息怒氣。","en":"Relief: Validating feelings calms anger fast.","cn":"缓解情绪：先承认疏失，快速平息怒气。"},"result":{"stress":10,"warmth":100}}]},{"question":{"zh":"情境 6：高齡顧客對電子支付操作感到困惑和焦慮。","en":"Scenario 6: Elderly customer confused by digital payment.","cn":"情境 6：高龄顾客对电子支付操作感到困惑和焦虑。"},"options":[{"label":{"zh":"標準處理：口頭指導","en":"Standard: Verbal Instruct","cn":"标准处理：口头指导"},"text":{"zh":"「您要先開藍牙，然後點那個掃描按鈕。」","en":"Turn on Bluetooth and hit the scan button there.","cn":"“您要先开蓝牙，然后点那个扫描按钮。”"},"impact":{"zh":"增加焦慮：專業術語形成數位落差壓力。","en":"Anxiety: Jargon creates a digital divide pressure.","cn":"增加焦虑：专业术语形成数字落差压力。"},"result":{"stress":70,"warmth":30}},{"label":{"zh":"同理轉化：手把手協助","en":"Empathy: Hands-on","cn":"同理转化：手把手协助"},"text":{"zh":"「沒關係，這介面改版常讓人搞混。我這樣拿著，您按這裡就好，我們一步步來。」","en":"It's okay, app updates can be confusing. I'll hold it, you just press here. Step by step.","cn":"“没关系，这界面改版常让人搞混。我这样拿着，您按这里就好，我们一步步来。”"},"impact":{"zh":"賦能體驗：消除科技恐懼，建立信任。","en":"Empowerment: Removing fear builds trust.","cn":"赋能体验：消除科技恐惧，建立信任。"},"result":{"stress":20,"warmth":90}}]},{"question":{"zh":"情境 7：打烊前 5 分鐘顧客衝進來挑選商品。","en":"Scenario 7: Customer rushes in 5 minutes before closing.","cn":"情境 7：打烊前 5 分钟顾客冲进来挑选商品。"},"options":[{"label":{"zh":"標準處理：提醒時間","en":"Standard: Time Warning","cn":"标准处理：提醒时间"},"text":{"zh":"「不好意思我們再 5 分鐘就打烊囉。」","en":"Excuse me, we close in 5 minutes.","cn":"“不好意思我们再 5 分钟就打烊啰。”"},"impact":{"zh":"驅趕感：暗示顧客造成困擾。","en":"Unwelcome: Making customer feel like a burden.","cn":"驱赶感：暗示顾客造成困扰。"},"result":{"stress":60,"warmth":10}},{"label":{"zh":"同理轉化：精準服務","en":"Empathy: Precise Aid","cn":"同理转化：精准服务"},"text":{"zh":"「歡迎光臨！請問您需要找什麼類型的商品？我直接帶您去，比較節省時間。」","en":"Welcome! What are you looking for? I'll lead you right to it to save time.","cn":"“欢迎光临！请问您需要找什么类型的商品？我直接带您去，比较节省时间。”"},"impact":{"zh":"高效協助：在有限時間內提供最大價值。","en":"Efficiency: Maximizing value in limited time.","cn":"高效协助：在有限时间内提供最大价值。"},"result":{"stress":30,"warmth":85}}]},{"question":{"zh":"情境 8：架上標價與結帳金額不符，顧客質疑欺騙。","en":"Scenario 8: Shelf price doesn't match register price.","cn":"情境 8：架上标价与结帐金额不符，顾客质颖欺骗。"},"options":[{"label":{"zh":"標準處理：解釋系統","en":"Standard: System Correct","cn":"标准处理：解释系统"},"text":{"zh":"「可能是系統還沒更新，我們以電腦刷出來的為主。」","en":"System wasn't updated. The computer price is correct.","cn":"“可能是系统还没更新，我们以电脑刷出来的为主。”"},"impact":{"zh":"推卸責任：讓顧客感覺商家不誠實。","en":"Deflect: Customer feels cheated.","cn":"推卸责任：让顾客感觉商家不诚实。"},"result":{"stress":85,"warmth":0}},{"label":{"zh":"同理轉化：承擔負責","en":"Empathy: Ownership","cn":"同理转化：承担负责"},"text":{"zh":"「很抱歉造成混淆，這是我們標籤更新的疏失。這次我們會以您看到的標價結帳。」","en":"Sorry for the confusion, that's our labeling error. We'll honor the price you saw.","cn":"“很抱歉造成混淆，这是我们标签更新的疏失。这次我们会以您看到的标价结帐。”"},"impact":{"zh":"負責擔當：小損失換取大信任。","en":"Integrity: Small loss for big trust.","cn":"负责担当：小损失换取大信任。"},"result":{"stress":10,"warmth":100}}]},{"question":{"zh":"情境 9：顧客不小心打翻飲料弄髒地板，顯得手足無措。","en":"Scenario 9: Customer spills drink on the floor, looks panicked.","cn":"情境 9：顾客不小心打翻饮料弄脏地板，显得手足无措。"},"options":[{"label":{"zh":"標準處理：呼叫清潔","en":"Standard: Call Cleaners","cn":"标准处理：呼叫清洁"},"text":{"zh":"（皺眉）「請清潔阿姨趕快來這裡拖地。」","en":"(Frowns) \"Clean up aisle 3 immediately.\"","cn":"（皱眉）“请清洁阿姨赶快来这里拖地。”"},"impact":{"zh":"羞辱感：公開放大顧客的失誤。","en":"Shame: Publicly amplifying the mistake.","cn":"羞辱感：公开放大顾客的失误。"},"result":{"stress":90,"warmth":0}},{"label":{"zh":"同理轉化：優先關懷","en":"Empathy: Care First","cn":"同理转化：优先关怀"},"text":{"zh":"「沒關係！您沒被噴到吧？小心地滑，我們來處理就好，需要紙巾擦手嗎？」","en":"It's okay! Did it get on you? Watch your step, we'll handle it. Need a napkin?","cn":"“没关系！您没被喷到吧？小心地滑，我们来处理就好，需要纸巾擦手吗？”"},"impact":{"zh":"溫暖解圍：化解尷尬，展現極致貼心。","en":"Warmth: Saving face creates loyalty.","cn":"温暖解围：化解尴尬，展现极致贴心。"},"result":{"stress":0,"warmth":100}}]},{"question":{"zh":"情境 10：外國顧客語言不通，比手畫腳顯得無助。","en":"Scenario 10: Foreign customer with language barrier.","cn":"情境 10：外国顾客语言不通，比手画脚显得无助。"},"options":[{"label":{"zh":"標準處理：搖頭表示","en":"Standard: Reject","cn":"标准处理：摇头表示"},"text":{"zh":"「Sorry, I don’t know.」","en":"Sorry, I don’t know.","cn":"“Sorry, I don’t know.”"},"impact":{"zh":"孤立感：拒絕溝通，讓顧客感到無助。","en":"Isolation: Refusal to communicate.","cn":"孤立感：拒绝沟通，让顾客感到无助。"},"result":{"stress":70,"warmth":10}},{"label":{"zh":"同理轉化：善用工具","en":"Empathy: Use Tools","cn":"同理转化：善用工具"},"text":{"zh":"（拿出翻譯App）「Let me help you. 您想找什麼呢？」","en":"(Opens App) \"Let me help you. What are you looking for?\"","cn":"（拿出翻译App）“Let me help you. 您想找什么呢？”"},"impact":{"zh":"跨越隔閡：展現溝通意願，打破語言障礙。","en":"Bridge: Willingness to connect breaks barriers.","cn":"跨越隔阂：展现沟通意愿，打破语言障碍。"},"result":{"stress":20,"warmth":95}}]}]},"story":{"challenge":{"zh":"零售第一線每天面對高度情緒勞動，但公益活動如果只停留在捐款，就很難讓同仁親身理解企業的社會責任。真正的挑戰是如何讓辦公室與門市同仁都能參與，把關懷人的理念帶回日常服務。","en":"Frontline retail teams face demanding interpersonal situations. Donations alone do not give employees a personal connection to corporate social responsibility. The challenge was to engage both office and store teams and translate that experience into everyday service.","cn":"零售一线每天面对高度情绪劳动，但公益活动如果只停留在捐款，就很难让同事亲身理解企业的社会责任。真正的挑战是如何让办公室与门店同事都能参与，把关怀人的理念带回日常服务。"},"responsibility":{"zh":"負責台灣 Fossil Foundation 公益專案，爭取基金會資源、協調公益夥伴並規劃員工活動。透過不同形式的參與，連結企業社會責任、員工凝聚力與服務培育。","en":"Led Taiwan Fossil Foundation initiatives, secured foundation resources, coordinated nonprofit partners and planned employee engagement activities. Connected corporate social responsibility, team cohesion and service development through different forms of participation.","cn":"负责台湾 Fossil Foundation 公益项目，争取基金会资源、协调公益伙伴并规划员工活动。通过不同形式的参与，连接企业社会责任、员工凝聚力与服务培育。"},"strategy":[{"heading":{"zh":"資源配置｜讓公益成為長期承諾","en":"Resource Allocation | Make Giving a Long-Term Commitment","cn":"资源配置｜让公益成为长期承诺"},"body":{"zh":"爭取 US$60,000 公益資金支持喜憨兒基金會，另統籌每年 US$6,000 員工活動預算。透過與喜憨兒及家扶基金會的合作，將資源分配到公益需求與員工參與，讓企業社會責任不只停留在捐款。","en":"Secured US$60,000 for the Children Are Us Foundation and managed a separate US$6,000 annual employee engagement budget. Worked with Children Are Us and the Taiwan Fund for Children and Families to connect charitable support with meaningful employee participation.","cn":"争取 US$60,000 公益资金支持喜憨儿基金会，另统筹每年 US$6,000 员工活动预算。通过与喜憨儿及家扶基金会的合作，将资源分配到公益需求与员工参与，让企业社会责任不只停留在捐款。"}},{"heading":{"zh":"全員參與｜把公益融入工作日常","en":"Company-wide Engagement | Make Giving Part of Everyday Work","cn":"全员参与｜把公益融入工作日常"},"body":{"zh":"與喜憨兒基金會及家扶基金會合作，讓同仁與喜憨兒共同完成活動及任務，從實際互動中培養理解、尊重與同理心。地球日串聯辦公室、倉庫與店櫃，以廢電池與發票兌換環保用品，兩年累計回收約 115 公斤廢電池。","en":"Partnered with Children Are Us and the Taiwan Fund for Children and Families. Employees worked alongside Children Are Us participants to build understanding, respect and empathy. Earth Day battery-and-receipt exchanges engaged office, warehouse and retail teams, collecting approximately 115 kg of used batteries over two years.","cn":"与喜憨儿基金会及家扶基金会合作，让同事与喜憨儿共同完成活动及任务，在实际互动中培养理解、尊重与同理心。地球日串联办公室、仓库与店柜，以废电池与发票兑换环保用品，两年累计回收约 115 公斤废电池。"}},{"heading":{"zh":"門市參與｜從公益體驗回到服務現場","en":"Retail Engagement | Translate Community Experience into Service","cn":"门店参与｜从公益体验回到服务现场"},"body":{"zh":"善用銷售淡季，安排具影響力的門市同仁參與喜憨兒基金會天鵝堡活動，2016–2017 年三次共 35 人次，2018 年延伸至南區十鼓活動。透過共同體驗，讓同仁練習耐心傾聽、尊重不同需求，將同理心運用於日常顧客服務。","en":"Used off-peak periods to engage influential retail employees in Children Are Us Foundation’s Swan Castle activities, with 35 participations across three events in 2016–2017. Expanded engagement to the Ten Drum activities in southern Taiwan in 2018. Shared experiences encouraged patient listening, respect for different needs and reflection on everyday customer service.","cn":"善用销售淡季，安排具有影响力的门店同事参与喜憨儿基金会天鹅堡活动，2016–2017 年三次共 35 人次，2018 年延伸至南区十鼓活动。通过共同体验，让同事练习耐心倾听、尊重不同需求，将同理心运用于日常顾客服务。"}}],"flowTitle":{"zh":"公益與員工參與流程","en":"Social Impact & Engagement Process","cn":"公益与员工参与流程"},"flow":{"zh":"辨識公益需求 → 爭取基金會資源 → 建立公益合作 → 設計辦公室及門市活動 → 體驗與反思 → 將同理心融入日常服務。","en":"Identify community needs → secure foundation resources → build nonprofit partnerships → design office and retail activities → experience and reflect → apply empathy in everyday service.","cn":"识别公益需求 → 争取基金会资源 → 建立公益合作 → 设计办公室及门店活动 → 体验与反思 → 将同理心融入日常服务。"},"outcomes":[{"heading":{"zh":"公益資金","en":"Charitable Funding","cn":"公益资金"},"body":{"zh":"為喜憨兒基金會爭取 US$60,000 公益資金，獨立於每年 US$6,000 員工公益活動預算。","en":"Secured US$60,000 in charitable funding for the Children Are Us Foundation, separate from the US$6,000 annual employee engagement budget.","cn":"为喜憨儿基金会争取 US$60,000 公益资金，独立于每年 US$6,000 员工公益活动预算。"}},{"heading":{"zh":"員工參與規模","en":"Employee Engagement at Scale","cn":"员工参与规模"},"body":{"zh":"2016–2018 年累計 574 參與人次、共 921 小時，累計志工參與率達 88.8%。","en":"574 participations and 921 total hours across 2016–2018, with an overall volunteer participation rate of 88.8%.","cn":"2016–2018 年累计 574 参与人次、共 921 小时，累计志愿者参与率达 88.8%。"}},{"heading":{"zh":"全球績效","en":"Global Recognition","cn":"全球绩效"},"body":{"zh":"2017 年台灣 Fossil Foundation 績效排名全球第三。","en":"Taiwan ranked third globally in Fossil Foundation performance in 2017.","cn":"2017 年台湾 Fossil Foundation 绩效排名全球第三。"}},{"heading":{"zh":"員工與公益連結","en":"Employee & Community Connections","cn":"员工与公益联系"},"body":{"zh":"讓辦公室與門市同仁透過不同參與方式，將企業公益從捐款延伸至日常交流及服務能力培育。","en":"Extended giving beyond donations through distinct office and retail engagement activities, creating opportunities for connection and service development.","cn":"让办公室与门店同事通过不同参与方式，将企业公益从捐款延伸至日常交流及服务能力培育。"}}]}},{"id":"gcp_learner","title":{"zh":"GCP Helper｜AI 雲端學習助理","en":"GCP Helper | AI Cloud Learning Assistant","cn":"GCP Helper｜AI 云端学习助手"},"subtitle":{"zh":"當雲端學習充滿技術門檻，如何讓初學者真正理解並運用所學？<br>我將教育訓練經驗融入 AI 工作流，開發 GCP Helper。","en":"How can beginners overcome technical barriers to understand and apply cloud concepts?<br>I applied my training experience to AI workflows and developed GCP Helper.","cn":"当云端学习充满技术门槛，如何让初学者真正理解并运用所学？<br>我将教育训练经验融入 AI 工作流，开发 GCP Helper。"},"badge":"AI Adoption · Product Development · Learning Enablement","category":"AI Adoption · Product Development · Learning Enablement","overview":{"zh":"Google Cloud 初學者常因技術名詞、語言差異與零散的解題資訊反覆卡關。完成 Lab 不代表真正理解；如何依學習者的需求提供清楚的引導，讓每次實作都能累積成可運用的能力，才是真正的挑戰。 以自身學習經驗為起點，運用多年教育訓練的專業，先理解使用者欠缺哪些知識、在哪些步驟遇到困難，再設計循序漸進的學習引導。將需求分析、概念解說、實作與複習整合成 AI 工作流，獨立開發 GCP Helper，讓 AI 成為輔助理解與知識累積的學習工具。","en":"Cloud beginners often struggle with technical vocabulary, language barriers and fragmented troubleshooting information. Completing a lab does not necessarily mean understanding it. The real challenge is to guide learners according to their needs so each practice session builds usable skills. Starting from my own learning experience, I applied years of training expertise: identify knowledge gaps and obstacles, then design guidance that builds understanding step by step. I integrated needs analysis, concept explanation, practice and review into an AI workflow and independently built GCP Helper to support understanding and knowledge retention.","cn":"Google Cloud 初学者常因技术名词、语言差异与零散的解题信息反复卡关。完成 Lab 不代表真正理解；如何依学习者的需求提供清楚的引导，让每次实作都能累积成可运用的能力，才是真正的挑战。 以自身学习经验为起点，运用多年教育训练的专业，先理解用户欠缺哪些知识、在哪些步骤遇到困难，再设计循序渐进的学习引导。将需求分析、概念解说、实作与复习整合成 AI 工作流，独立开发 GCP Helper，让 AI 成为辅助理解与知识积累的学习工具。"},"sections":[{"heading":{"zh":"人在迴路 (Human-in-the-loop)","en":"Human-in-the-loop","cn":"人在回路 (Human-in-the-loop)"},"body":{"zh":"利用 AI (Cursor/Replit) 作為我的雙手，我負責構思邏輯與架構。此專案展示了如何利用 AI 加速學習曲線，體現「指揮 AI」而非僅是工具使用的核心能力。","en":"Using AI (Cursor/Replit) as my hands, I focused on logic and architecture. This project demonstrates how to leverage AI to accelerate the learning curve, shifting from 'using' to 'orchestrating' AI.","cn":"利用 AI (Cursor/Replit) 作为我的双手，我负责构思逻辑與架构。此专案展示了如何利用 AI 加速学习曲线，体现「指挥 AI」而非仅是工具使用的核心能力。"}},{"heading":{"zh":"技術不再是阻礙","en":"Tech is No Barrier","cn":"技术不再是阻礙"},"body":{"zh":"這個 Web App 證明了在 AI 時代，技術門檻不再是阻礙求知的藉口。現在，我擁有的不只是一套筆記，而是一個能隨著我一起進化的雲端第二大腦。 「既然找不到完美的系統，那我就自己做一個。這不僅是工具的開發，更是一場關於學習如何學習的實驗。」","en":"This Web App proves that in the AI era, technical barriers are no excuse. Now, I have more than notes; I have a cloud second brain that evolves with me. \"Since I couldn't find the perfect system, I built one myself. It's not just tool development; it's an experiment on learning how to learn.\"","cn":"这个 Web App 證明了在 AI 时代，技术門檻不再是阻礙求知的藉口。现在，我拥有的不只是一套笔记，而是一个能随着我一起進化的云端第二大脑。 「既然找不到完美的系统，那我就自己做一个。这不仅是开发工具，更是一場关于学习如何學習的實驗。」"}},{"heading":{"zh":"開發與迭代歷程","en":"Development Journey","cn":"开发與迭代歷程"},"body":{"zh":"01 定義痛點：不想只是 copy-paste 指令，想要真正理解背後的邏輯與錯誤原因。；02 設計 Prompt：定義 AI 助手的角色：必須讀懂 GSP 錯誤碼，並能切換新手/專家模式。；03 AI協作開發：與 AI 協作串接 Gemini API，調整 UI/UX，實現多語系與主題切換。；04 迭代優化：加入 20 種風格主題 (Cyberpunk 等) 與多國語言，讓除錯變有趣。；05 價值驗證：成功打造個人化雲端大腦，大幅縮短查錯時間，提升學習留存率。","en":"01 Pain Point：Tired of copy-pasting commands without understanding the logic or errors.；02 Refining Prompt：Defining the AI role: Must parse GSP error codes and toggle Beginner/Expert modes.；03 AI Co-Dev：Collaborating with AI to integrate Gemini API, polish UI/UX, and enable themes.；04 Iteration：Added 20 themes (Cyberpunk, etc.) and multilingual support to make debugging fun.；05 Value：Created a personalized cloud brain, drastically reducing debugging time.","cn":"01 定义痛点：不想只是 copy-paste 指令，想要真正理解背後的分逻辑與错误原因。；02 设计 Prompt：定义 AI 助手的角色：必须读懂 GSP 錯誤码，并能切换新手/专家模式。；03 AI协作开发：與 AI 协作串接 Gemini API，调整 UI/UX，实现多语系與主題切换。；04 迭代优化：加入 20 种风格主題 (Cyberpunk 等) 與多国语言，讓除错变有趣。；05 价值验证：成功打造个人化云端大脑，大幅縮短查错時間，提升学习留存率。"}},{"heading":{"zh":"GSP Library 實機展示","en":"GSP Library Live Demo","cn":"GSP Library 实机展示"},"body":{"zh":"直接在此體驗 GCP AI 知識庫的互動功能。包含多語系切換、風格主題變換與 AI 診斷邏輯。","en":"Experience the GCP AI Knowledge Base directly here. Includes multilingual support, theme toggling, and AI diagnostics.","cn":"直接在此体验 GCP AI 知识库的互动功能。包含多语系切换、风格主题变换與 AI 诊断逻辑。"}}],"stats":[{"value":"20+","label":{"zh":"除錯學習筆記","en":"Troubleshooting notes","cn":"除错学习笔记"}},{"value":"7","label":{"zh":"介面語系","en":"Interface languages","cn":"界面语言"}},{"value":"20","label":{"zh":"介面主題","en":"Interface themes","cn":"界面主题"}},{"value":{"zh":"已商業化","en":"Commercialized","cn":"已商业化"},"label":{"zh":"程式碼售予教育機構","en":"Source code sold to training provider","cn":"源代码售予教育机构"}}],"interactive":{"type":"radar-chart + embedded-live-demo","title":{"zh":"GCP Helper 互動模擬","en":"GCP Helper Interactive Demo","cn":"GCP Helper 互动模拟"},"intro":{"zh":"以下為學習模式的示意比較及 GCP Helper 功能模擬，分數並非實測效率或客戶成效。","en":"Illustrative learning-mode comparison and GCP Helper feature demo. Scores are not measured efficiency or customer outcomes.","cn":"以下为学习模式的示意比较及 GCP Helper 功能模拟，分数并非实测效率或客户成效。"},"logic":{"zh":"切換「傳統學習／Vibe Coding」兩種模式，雷達圖顯示六維分數並更新模式效率指數（40%／98%）；下方另內嵌 GSP Library 實機展示（多語系切換、風格主題變換與 AI 診斷邏輯）。","en":"Toggle between Traditional and Vibe Coding modes; the radar chart shows six dimension scores and updates the efficiency index (40% / 98%). An embedded GSP Library live demo below offers multilingual support, theme toggling, and AI diagnostics.","cn":"切换「传统学习／Vibe Coding」两种模式，雷达图显示六维分数并更新模式效率指数（40%／98%）；下方另内嵌 GSP Library 实机展示（多语系切换、风格主题变换与 AI 诊断逻辑）。"},"options":[{"label":{"zh":"傳統學習","en":"Traditional","cn":"传统學習"},"efficiencyIndex":"40%","scores":{"Speed":30,"Creativity":40,"Accuracy":80,"Fun":40,"Logic":90,"Output":50}},{"label":{"zh":"Vibe Coding","en":"Vibe Coding","cn":"Vibe Coding"},"efficiencyIndex":"98%","scores":{"Speed":95,"Creativity":90,"Accuracy":85,"Fun":95,"Logic":90,"Output":98}}],"subjects":{"zh":{"Speed":"速度","Creativity":"創意","Accuracy":"準確度","Fun":"樂趣","Logic":"邏輯","Output":"產出"},"en":{"Speed":"Speed","Creativity":"Creativity","Accuracy":"Accuracy","Fun":"Fun","Logic":"Logic","Output":"Output"},"cn":{"Speed":"速度","Creativity":"创意","Accuracy":"准确性","Fun":"乐趣","Logic":"逻辑","Output":"产出"}},"demo":{"title":{"zh":"GCP Helper 功能展示","en":"GCP Helper Feature Demo","cn":"GCP Helper 功能展示"},"desc":{"zh":"選擇 Gemini 模型、輸入 GSP Lab 編號或問題，再選擇 Notion 或 Markdown 筆記。作品集展示使用實際學習筆記的三個範例，不呼叫即時 AI。","en":"Choose a Gemini model, enter a GSP lab ID or issue, then generate Notion or Markdown notes. This demo uses three examples from study notes, not a live AI service.","cn":"选择 Gemini 模型、输入 GSP Lab 编号或问题，再选择 Notion 或 Markdown 笔记。作品集展示使用实际学习笔记的三个范例，不调用实时 AI。"}}},"story":{"challenge":{"zh":"Google Cloud 初學者常因技術名詞、語言差異與零散的解題資訊反覆卡關。完成 Lab 不代表真正理解；如何依學習者的需求提供清楚的引導，讓每次實作都能累積成可運用的能力，才是真正的挑戰。","en":"Cloud beginners often struggle with technical vocabulary, language barriers and fragmented troubleshooting information. Completing a lab does not necessarily mean understanding it. The real challenge is to guide learners according to their needs so each practice session builds usable skills.","cn":"Google Cloud 初学者常因技术名词、语言差异与零散的解题信息反复卡关。完成 Lab 不代表真正理解；如何依学习者的需求提供清楚的引导，让每次实作都能累积成可运用的能力，才是真正的挑战。"},"responsibility":{"zh":"以自身學習經驗為起點，運用多年教育訓練的專業，先理解使用者欠缺哪些知識、在哪些步驟遇到困難，再設計循序漸進的學習引導。將需求分析、概念解說、實作與複習整合成 AI 工作流，獨立開發 GCP Helper，讓 AI 成為輔助理解與知識累積的學習工具。","en":"Starting from my own learning experience, I applied years of training expertise: identify knowledge gaps and obstacles, then design guidance that builds understanding step by step. I integrated needs analysis, concept explanation, practice and review into an AI workflow and independently built GCP Helper to support understanding and knowledge retention.","cn":"以自身学习经验为起点，运用多年教育训练的专业，先理解用户欠缺哪些知识、在哪些步骤遇到困难，再设计循序渐进的学习引导。将需求分析、概念解说、实作与复习整合成 AI 工作流，独立开发 GCP Helper，让 AI 成为辅助理解与知识积累的学习工具。"},"strategy":[{"heading":{"zh":"知識管理｜讓每次卡關成為學習資產","en":"Knowledge Management | Turn obstacles into reusable knowledge","cn":"知识管理｜让每次卡关成为学习资产"},"body":{"zh":"以問題、解法、注意事項建立 Notion 筆記模板，依雲端產品與技術概念雙軸分類，解決零散筆記難以查找的問題。","en":"Standardized Notion notes around problems, solutions and precautions, with cross-indexing by cloud product and technical concept to make past fixes easy to retrieve.","cn":"以问题、解法、注意事项建立 Notion 笔记模板，依云端产品与技术概念双轴分类，解决零散笔记难以查找的问题。"}},{"heading":{"zh":"AI 導入｜從解題到理解","en":"AI Adoption | Guide understanding, not just answers","cn":"AI 导入｜从解题到理解"},"body":{"zh":"以教學設計思維建立 AI 助教，串接 Gemini API；從 GSP Lab 編號或問題出發，提供概念說明、操作引導與除錯建議，讓學習者理解「為什麼」，再將實作經驗轉為 Notion 或 Markdown 筆記。","en":"Designed an AI teaching assistant around instructional design principles. Integrated Gemini API to turn a GSP lab ID or question into concept explanations, guided practice and troubleshooting, helping learners understand why before recording their experience as Notion or Markdown notes.","cn":"以教学设计思维建立 AI 助教，串接 Gemini API；从 GSP Lab 编号或问题出发，提供概念说明、操作引导与除错建议，让学习者理解“为什么”，再将实作经验转为 Notion 或 Markdown 笔记。"}},{"heading":{"zh":"產品化｜從自用工具到商業交付","en":"Productization | From personal tool to commercial delivery","cn":"产品化｜从自用工具到商业交付"},"body":{"zh":"透過 AI 協作開發，提供七種語系以降低語言門檻，並設計 20 種介面主題，讓學習者依個人喜好切換，增加學習樂趣。最終將程式碼出售予 GCP 教育機構。","en":"Developed with AI assistance, supporting seven languages to reduce language barriers and 20 interface themes to personalize the learning experience and make technical study more engaging. The source code was sold to a GCP training provider.","cn":"通过 AI 协作开发，提供七种语言以降低语言门槛，并设计 20 种界面主题，让学习者依个人喜好切换，增加学习乐趣。最终将源代码出售给 GCP 教育机构。"}}],"flowTitle":{"zh":"AI 學習工作流","en":"AI Learning Workflow","cn":"AI 学习工作流"},"flow":{"zh":"輸入 Lab 編號或問題 → AI 解釋與診斷 → 實作驗證 → 標準化筆記 → 知識庫檢索與複習。","en":"Enter a lab ID or question → AI explanation and troubleshooting → practical verification → structured notes → knowledge retrieval and review.","cn":"输入 Lab 编号或问题 → AI 解释与诊断 → 实作验证 → 标准化笔记 → 知识库检索与复习。"},"outcomes":[{"heading":{"zh":"學習工具","en":"Learning Tool","cn":"学习工具"},"body":{"zh":"將教育訓練經驗融入 AI 工作流，依學習者需求提供概念解說與實作引導。透過多語系及介面主題，降低學習門檻、增加學習樂趣。","en":"Integrated training expertise into an AI workflow that explains concepts and guides practice based on learner needs. Multiple languages and interface themes reduce barriers and make learning more engaging.","cn":"将教育训练经验融入 AI 工作流，依学习者需求提供概念解说与实作引导。通过多语言及界面主题，降低学习门槛、增加学习乐趣。"}},{"heading":{"zh":"知識管理","en":"Knowledge Management","cn":"知识管理"},"body":{"zh":"建立 Notion 學習模板，讓學習成果可以持續整理與複習。","en":"Created a Notion learning template to make learning outcomes easy to organize and review over time.","cn":"建立 Notion 学习模板，让学习成果可以持续整理与复习。"}},{"heading":{"zh":"產品商業化","en":"Commercialization","cn":"产品商业化"},"body":{"zh":"從自身的學習需求出發，獨立開發 GCP Helper，並成功將程式碼售予雲端教育機構。","en":"Independently developed GCP Helper around my own learning needs and successfully sold its source code to a cloud training provider.","cn":"从自身的学习需求出发，独立开发 GCP Helper，并成功将源代码售予云端教育机构。"}}]}},{"id":"learn_with_galaxy","title":{"zh":"Samsung｜三星學園","en":"Samsung Academy | Consumer Education","cn":"Samsung｜三星学园"},"subtitle":{"zh":"當消費者只需要知道怎麼用，而不是硬體規格，如何讓科技創造生活價值？<br>我規劃三星學園，將產品功能融入生活情境。","en":"How can consumers turn product features into everyday value rather than memorizing specifications?<br>I designed Samsung Academy around real-life use cases.","cn":"当消费者只需要知道怎么用，而不是硬件规格，如何让科技创造生活价值？<br>我规划三星学园，将产品功能融入生活场景。"},"badge":"Consumer Education · Product Experience · Program Management","category":"Consumer Education · Product Experience · Program Management","overview":{"zh":"消費者購買 Galaxy S、Note 系列後，不一定知道如何讓產品功能真正融入生活。與其教導硬體規格，更重要的是讓消費者能實際使用科技，例如拍出更好的照片、提升工作效率，讓產品創造生活價值。 獨立負責三星學園的課程規劃、執行及成效評估，將產品教育從門市員工延伸至消費者，建立完整的產品體驗學習流程。","en":"After purchasing Galaxy S or Note devices, consumers may not know how to integrate their features into everyday life. Rather than teaching hardware specifications, the priority was helping people actually use technology to take better photos, work more efficiently and improve daily life. I owned the planning, delivery and evaluation of Samsung Academy, extending product education from retail employees to consumers and establishing a hands-on product learning experience.","cn":"消费者购买 Galaxy S、Note 系列后，不一定知道如何让产品功能真正融入生活。与其教导硬件规格，更重要的是让消费者能实际使用科技，例如拍出更好的照片、提升工作效率，让产品创造生活价值。 独立负责三星学园的课程规划、执行及成效评估，将产品教育从门店员工延伸至消费者，建立完整的产品体验学习流程。"},"sections":[{"heading":{"zh":"基礎手機／平板操作","en":"Basic Mobile/Tablet Ops","cn":"基础手机／平板操作"},"body":{"zh":"介面與導覽（Level 1）：熟悉主畫面、常用應用程式與通知。；智慧裝置設定（Level 1）：練習基本安全設定、帳號設定與資料備份。；檔案傳輸（Level 1）：透過 USB 或藍牙傳輸照片及檔案。 熟悉新手機後，能獨立完成常見的日常操作。","en":"UI & Navigation（Level 1）：Learn the home screen, frequently used apps and notifications.；Device Setup（Level 1）：Practice basic security settings, account setup and data backup.；File Transfer（Level 1）：Transfer photos and files via USB or Bluetooth. Become familiar with a new phone and complete common daily tasks independently.","cn":"界面与导航（Level 1）：熟悉主屏幕、常用应用程序与通知。；智能设备设置（Level 1）：练习基本安全设置、账号设置与数据备份。；文件传输（Level 1）：通过 USB 或蓝牙传输照片及文件。 熟悉新手机后，能独立完成常见的日常操作。"}},{"heading":{"zh":"進階手機／平板操作","en":"Advanced Mobile/Tablet Ops","cn":"进阶手机／平板操作"},"body":{"zh":"多工操作（Level 2）：練習在不同應用程式之間切換，提高工作效率。；行事曆與提醒（Level 2）：安排工作、會議與生活行程。；行動郵件與文件（Level 3）：在手機上收發郵件、查看及整理文件。 在外也能處理郵件、行程及簡單的工作事項。","en":"Multitasking（Level 2）：Practice switching between apps to work more efficiently.；Calendar & Reminders（Level 2）：Organize work, meetings and daily appointments.；Mobile Email & Documents（Level 3）：Send and receive email, view and organize documents on a phone. Handle email, schedules and everyday work tasks on the go.","cn":"多任务操作（Level 2）：练习在不同应用程序之间切换，提高工作效率。；日历与提醒（Level 2）：安排工作、会议与生活行程。；移动邮件与文件（Level 3）：在手机上收发邮件、查看及整理文件。 在外也能处理邮件、行程及简单的工作事项。"}},{"heading":{"zh":"Note 使用與生產力","en":"Note & Productivity","cn":"Note 使用与生产力"},"body":{"zh":"S Pen 手寫筆記（Level 1）：使用手寫筆記錄靈感及工作重點。；文件註記（Level 2）：練習圈選重點及整理閱讀筆記。；錄音與會議筆記（Level 2）：運用錄音與筆記協助整理會議內容。 將會議紀錄與生活靈感整理成易於回顧的筆記。","en":"S Pen Handwritten Notes（Level 1）：Use the stylus to capture ideas and work notes.；Document Annotation（Level 2）：Practice marking key points and organizing reading notes.；Voice Recording & Meeting Notes（Level 2）：Use recordings and notes to organize meeting information. Organize meeting notes and everyday ideas for easy review.","cn":"S Pen 手写笔记（Level 1）：使用手写笔记录灵感及工作重点。；文件注记（Level 2）：练习圈选重点及整理阅读笔记。；录音与会议笔记（Level 2）：运用录音与笔记协助整理会议内容。 将会议记录与生活灵感整理成易于回顾的笔记。"}},{"heading":{"zh":"專業攝影課","en":"Professional Photography","cn":"专业摄影课"},"body":{"zh":"構圖與光線（Level 2）：練習取景、構圖與選擇適合的光線。；人像攝影（Level 1）：運用拍攝角度與光線拍出自然的人像。；基礎照片編修（Level 2）：練習裁切、旋轉及基本色彩調整，讓照片更符合想表達的畫面。 用手機拍出更有構圖與光線感的生活照片。","en":"Composition & Lighting（Level 2）：Practice framing, composition and choosing suitable lighting.；Portrait Photography（Level 1）：Use shooting angles and light to capture natural portraits.；Basic Photo Editing（Level 2）：Practice cropping, rotation and basic color adjustments to improve your photos. Capture better-composed everyday photos with thoughtful lighting.","cn":"构图与光线（Level 2）：练习取景、构图与选择适合的光线。；人像摄影（Level 1）：运用拍摄角度与光线拍出自然的人像。；基础照片编辑（Level 2）：练习裁切、旋转及基本色彩调整，让照片更符合想表达的画面。 用手机拍出更有构图与光线感的生活照片。"}},{"heading":{"zh":"參加三星學園","en":"Join Samsung Academy","cn":"参加三星学园"},"body":{"zh":"課程預約 → 現場體驗 → 實機操作 → 回饋與評估。","en":"Book a course → in-person experience → hands-on practice → feedback and evaluation.","cn":"课程预约 → 现场体验 → 实机操作 → 反馈与评估。"}}],"stats":[{"value":"10+","label":{"zh":"平日每日全台參與人數","en":"Daily weekday attendance, Taiwan","cn":"平日每日全台参与人数"}},{"value":"20+","label":{"zh":"週末每日全台參與人數","en":"Daily weekend attendance, Taiwan","cn":"周末每日全台参与人数"}},{"value":"240+","label":{"zh":"全台每月參與人次","en":"Nationwide monthly attendance","cn":"全台每月参与人次"}},{"value":"17% → 47%","label":{"zh":"台灣市佔率（GfK）","en":"Taiwan market share (GfK)","cn":"台湾市占率（GfK）"}}],"interactive":{"type":"drawing-canvas + course-category-tabs","title":{"zh":"數位體驗區","en":"Digital Experience Zone","cn":"数位体验区"},"intro":{"zh":"以當年 Galaxy S、Note 的生活應用為主題重現課程設計，數位畫布與課程內容為示意，非當年教材的逐字重製。","en":"Illustrative course design based on everyday uses of the Galaxy S and Note devices of that period. The digital canvas and course examples are demonstrations, not exact reproductions of the original materials.","cn":"以当年 Galaxy S、Note 的生活应用为主题重现课程设计，数字画布与课程内容为示意，非当年教材的逐字重制。"},"logic":{"zh":"數位體驗區為可書寫畫布：筆工具可切換筆色、橡皮擦工具清除筆跡，並有清除畫布按鈕；課程區以分頁切換基礎操作／進階應用／Note 專區／影像美學四類課程。","en":"The digital experience zone is a writable canvas: a pen tool with selectable pen colors, an eraser tool, and a clear-canvas button. The course area uses tabs to switch among Basic Ops, Advanced Ops, Note, and Photography.","cn":"数位体验区为可书写画布：笔工具可切换笔色、橡皮擦工具清除笔迹，并有清除画布按钮；课程区以分页切换基础操作／进阶应用／Note 专区／影像美学四类课程。"},"options":[{"label":{"zh":"基礎操作","en":"Basic Ops","cn":"基础操作"},"title":{"zh":"基礎手機／平板操作","en":"Basic Mobile/Tablet Ops","cn":"基础手机／平板操作"},"courses":[{"name":{"zh":"介面與導覽","en":"UI & Navigation","cn":"界面与导航"},"level":"Level 1","desc":{"zh":"熟悉主畫面、常用應用程式與通知。","en":"Learn the home screen, frequently used apps and notifications.","cn":"熟悉主屏幕、常用应用程序与通知。"}},{"name":{"zh":"智慧裝置設定","en":"Device Setup","cn":"智能设备设置"},"level":"Level 1","desc":{"zh":"練習基本安全設定、帳號設定與資料備份。","en":"Practice basic security settings, account setup and data backup.","cn":"练习基本安全设置、账号设置与数据备份。"}},{"name":{"zh":"檔案傳輸","en":"File Transfer","cn":"文件传输"},"level":"Level 1","desc":{"zh":"透過 USB 或藍牙傳輸照片及檔案。","en":"Transfer photos and files via USB or Bluetooth.","cn":"通过 USB 或蓝牙传输照片及文件。"}}],"scenario":{"zh":"熟悉新手機後，能獨立完成常見的日常操作。","en":"Become familiar with a new phone and complete common daily tasks independently.","cn":"熟悉新手机后，能独立完成常见的日常操作。"}},{"label":{"zh":"進階應用","en":"Advanced Ops","cn":"进阶应用"},"title":{"zh":"進階手機／平板操作","en":"Advanced Mobile/Tablet Ops","cn":"进阶手机／平板操作"},"courses":[{"name":{"zh":"多工操作","en":"Multitasking","cn":"多任务操作"},"level":"Level 2","desc":{"zh":"練習在不同應用程式之間切換，提高工作效率。","en":"Practice switching between apps to work more efficiently.","cn":"练习在不同应用程序之间切换，提高工作效率。"}},{"name":{"zh":"行事曆與提醒","en":"Calendar & Reminders","cn":"日历与提醒"},"level":"Level 2","desc":{"zh":"安排工作、會議與生活行程。","en":"Organize work, meetings and daily appointments.","cn":"安排工作、会议与生活行程。"}},{"name":{"zh":"行動郵件與文件","en":"Mobile Email & Documents","cn":"移动邮件与文件"},"level":"Level 3","desc":{"zh":"在手機上收發郵件、查看及整理文件。","en":"Send and receive email, view and organize documents on a phone.","cn":"在手机上收发邮件、查看及整理文件。"}}],"scenario":{"zh":"在外也能處理郵件、行程及簡單的工作事項。","en":"Handle email, schedules and everyday work tasks on the go.","cn":"在外也能处理邮件、行程及简单的工作事项。"}},{"label":{"zh":"Note 專區","en":"Note","cn":"Note 专區"},"title":{"zh":"Note 使用與生產力","en":"Note & Productivity","cn":"Note 使用与生产力"},"courses":[{"name":{"zh":"S Pen 手寫筆記","en":"S Pen Handwritten Notes","cn":"S Pen 手写笔记"},"level":"Level 1","desc":{"zh":"使用手寫筆記錄靈感及工作重點。","en":"Use the stylus to capture ideas and work notes.","cn":"使用手写笔记录灵感及工作重点。"}},{"name":{"zh":"文件註記","en":"Document Annotation","cn":"文件注记"},"level":"Level 2","desc":{"zh":"練習圈選重點及整理閱讀筆記。","en":"Practice marking key points and organizing reading notes.","cn":"练习圈选重点及整理阅读笔记。"}},{"name":{"zh":"錄音與會議筆記","en":"Voice Recording & Meeting Notes","cn":"录音与会议笔记"},"level":"Level 2","desc":{"zh":"運用錄音與筆記協助整理會議內容。","en":"Use recordings and notes to organize meeting information.","cn":"运用录音与笔记协助整理会议内容。"}}],"scenario":{"zh":"將會議紀錄與生活靈感整理成易於回顧的筆記。","en":"Organize meeting notes and everyday ideas for easy review.","cn":"将会议记录与生活灵感整理成易于回顾的笔记。"}},{"label":{"zh":"影像美學","en":"Photography","cn":"影像美学"},"title":{"zh":"專業攝影課","en":"Professional Photography","cn":"专业摄影课"},"courses":[{"name":{"zh":"構圖與光線","en":"Composition & Lighting","cn":"构图与光线"},"level":"Level 2","desc":{"zh":"練習取景、構圖與選擇適合的光線。","en":"Practice framing, composition and choosing suitable lighting.","cn":"练习取景、构图与选择适合的光线。"}},{"name":{"zh":"人像攝影","en":"Portrait Photography","cn":"人像摄影"},"level":"Level 1","desc":{"zh":"運用拍攝角度與光線拍出自然的人像。","en":"Use shooting angles and light to capture natural portraits.","cn":"运用拍摄角度与光线拍出自然的人像。"}},{"name":{"zh":"基礎照片編修","en":"Basic Photo Editing","cn":"基础照片编辑"},"level":"Level 2","desc":{"zh":"練習裁切、旋轉及基本色彩調整，讓照片更符合想表達的畫面。","en":"Practice cropping, rotation and basic color adjustments to improve your photos.","cn":"练习裁切、旋转及基本色彩调整，让照片更符合想表达的画面。"}}],"scenario":{"zh":"用手機拍出更有構圖與光線感的生活照片。","en":"Capture better-composed everyday photos with thoughtful lighting.","cn":"用手机拍出更有构图与光线感的生活照片。"}}],"canvas":{"clear":{"zh":"清除畫布","en":"Clear Canvas","cn":"清除画布"},"hint":{"zh":"試試看！就像真的在紙上書寫一樣。","en":"Give it a try! It feels just like writing on paper.","cn":"试试看！就像真的在纸上书写一样。"},"tools":["pen","eraser","clear"]},"description":{"zh":"以當年 Galaxy S、Note 的生活應用為主題重現課程設計，數位畫布與課程內容為示意，非當年教材的逐字重製。","en":"Illustrative course design based on everyday uses of the Galaxy S and Note devices of that period. The digital canvas and course examples are demonstrations, not exact reproductions of the original materials.","cn":"以当年 Galaxy S、Note 的生活应用为主题重现课程设计，数字画布与课程内容为示意，非当年教材的逐字重制。"}},"story":{"challenge":{"zh":"消費者購買 Galaxy S、Note 系列後，不一定知道如何讓產品功能真正融入生活。與其教導硬體規格，更重要的是讓消費者能實際使用科技，例如拍出更好的照片、提升工作效率，讓產品創造生活價值。","en":"After purchasing Galaxy S or Note devices, consumers may not know how to integrate their features into everyday life. Rather than teaching hardware specifications, the priority was helping people actually use technology to take better photos, work more efficiently and improve daily life.","cn":"消费者购买 Galaxy S、Note 系列后，不一定知道如何让产品功能真正融入生活。与其教导硬件规格，更重要的是让消费者能实际使用科技，例如拍出更好的照片、提升工作效率，让产品创造生活价值。"},"responsibility":{"zh":"獨立負責三星學園的課程規劃、執行及成效評估，將產品教育從門市員工延伸至消費者，建立完整的產品體驗學習流程。","en":"I owned the planning, delivery and evaluation of Samsung Academy, extending product education from retail employees to consumers and establishing a hands-on product learning experience.","cn":"独立负责三星学园的课程规划、执行及成效评估，将产品教育从门店员工延伸至消费者，建立完整的产品体验学习流程。"},"strategy":[{"heading":{"zh":"生活主題｜從顧客需求設計課程","en":"Lifestyle Themes | Start with Customer Needs","cn":"生活主题｜从顾客需求设计课程"},"body":{"zh":"以 Galaxy S、Note 系列為核心，找出與消費者生活相關的主題，例如拍照、提升工作效率與數位筆記，再依使用需求規劃學習內容。","en":"Focus on Galaxy S and Note devices, identifying everyday themes such as photography, work productivity and digital notes, then structure learning around consumer needs.","cn":"以 Galaxy S、Note 系列为核心，找出与消费者生活相关的主题，例如拍照、提升工作效率与数字笔记，再依使用需求规划学习内容。"}},{"heading":{"zh":"實作體驗｜把產品功能轉化成生活價值","en":"Hands-On Experience | Translate Features into Everyday Value","cn":"实作体验｜把产品功能转化成生活价值"},"body":{"zh":"以實機操作與情境任務取代規格說明，讓消費者不只是聽懂功能，而是能親手完成與生活相關的任務。","en":"Replace specification lectures with hands-on practice and scenario tasks, so consumers not only understand features but can complete real-life tasks themselves.","cn":"以实机操作与场景任务取代规格说明，让消费者不只是听懂功能，而是能亲手完成与生活相关的任务。"}},{"heading":{"zh":"成效評估｜讓教學能持續改善","en":"Evaluation | Improve the Learning Experience","cn":"成效评估｜让教学能持续改善"},"body":{"zh":"負責課程執行與評估，以消費者實際的操作體驗及回饋作為後續課程改進方向。","en":"Own program delivery and evaluation, using consumers' hands-on experience and feedback to guide improvements to future courses.","cn":"负责课程执行与评估，以消费者实际的操作体验及反馈作为后续课程改进方向。"}}],"flowTitle":{"zh":"消費者學習體驗流程","en":"Consumer Learning Experience","cn":"消费者学习体验流程"},"flow":{"zh":"辨識消費者需求 → 規劃分級課程 → 產品功能示範 → 消費者實機練習 → 成效評估與持續改善。","en":"Identify consumer needs → plan tiered courses → demonstrate product features → hands-on consumer practice → evaluate and improve.","cn":"辨识消费者需求 → 规划分级课程 → 产品功能示范 → 消费者实机练习 → 成效评估与持续改善。"},"outcomes":[{"heading":{"zh":"消費者學習規模","en":"Consumer Learning Reach","cn":"消费者学习规模"},"body":{"zh":"全台平日每日參與 10+ 人、週末每日 20+ 人，每月累計 240+ 消費者人次。","en":"Across Taiwan, daily attendance reached 10+ on weekdays and 20+ on weekends, with 240+ consumer participations per month.","cn":"全台平日每日参与 10+ 人、周末每日 20+ 人，每月累计 240+ 消费者人次。"}},{"heading":{"zh":"從產品到生活","en":"From Product to Everyday Life","cn":"从产品到生活"},"body":{"zh":"將複雜的產品功能轉成消費者可理解、可操作的學習體驗。","en":"Translated complex product features into accessible, practical learning experiences for consumers.","cn":"将复杂的产品功能转成消费者可理解、可操作的学习体验。"}},{"heading":{"zh":"商業表現","en":"Business Performance","cn":"商业表现"},"body":{"zh":"任期內 Samsung 台灣市佔率由 17% 提升至 47%（GfK）。三星學園以消費者教育與實機體驗降低產品使用門檻，是支持市佔成長的因素之一。","en":"Samsung Taiwan market share rose from 17% to 47% during the period (GfK). By reducing barriers to product use through consumer education and hands-on learning, Samsung Academy was one contributing factor to the growth.","cn":"任期内 Samsung 台湾市占率由 17% 提升至 47%（GfK）。三星学园以消费者教育与实机体验降低产品使用门槛，是支持市占成长的因素之一。"}}]}},{"id":"resume_creation","title":{"zh":"Vibe Coding｜個人作品集實作教學","en":"Vibe Coding | Personal Portfolio Workshop","cn":"Vibe Coding｜个人作品集实作教学"},"subtitle":{"zh":"當傳統履歷難以展現職場新鮮人的實作能力，如何讓作品自己說話？<br>我設計 AI 訪談、網站開發與免費部署的作品集實作課程。","en":"How can new graduates demonstrate practical skills beyond a traditional résumé?<br>I designed a portfolio workshop covering AI interviews, website development and free deployment.","cn":"当传统履历难以展现职场新人的实作能力，如何让作品自己说话？<br>我设计 AI 访谈、网站开发与免费部署的作品集实作课程。"},"badge":{"zh":"AI 應用 · 教育訓練 · Vibe Coding","en":"AI Adoption · Training · Vibe Coding","cn":"AI 应用 · 教育训练 · Vibe Coding"},"category":"AI Adoption · Training · Vibe Coding","overview":{"zh":"職場新鮮人缺乏工作經歷，傳統履歷也難以充分展現研究主題、個人特色與實作能力。真正的挑戰是讓學生透過自己的作品集，向雇主展示 AI 應用與 Vibe Coding 能力。 以自身履歷網站為教學範例，設計從 AI 訪談、個人資料庫建置到網站開發、測試及免費雲端部署的實作課程，讓學生能打造自己的個人作品集。","en":"New graduates often have limited work experience, and traditional résumés struggle to show research topics, personal strengths and practical skills. The challenge is to help students demonstrate AI application and Vibe Coding skills through their own portfolios. Used my own portfolio as the example for hands-on classes covering AI interviews, personal knowledge bases, website development, testing and free cloud deployment.","cn":"职场新人缺乏工作经历，传统简历也难以充分展现研究主题、个人特色与实作能力。真正的挑战是让学生通过自己的作品集，向雇主展示 AI 应用与 Vibe Coding 能力。 以自身简历网站为教学范例，设计从 AI 访谈、个人资料库建置到网站开发、测试及免费云端部署的实作课程，让学生能打造自己的个人作品集。"},"sections":[{"heading":{"zh":"AI 訪談與資料庫","en":"AI Interview & Knowledge Base","cn":"AI 访谈与资料库"},"body":{"zh":"指導學生透過 AI 逐題訪談，整理自我介紹、學習經歷、研究主題、作品與成果，建立可持續更新的個人資料庫。","en":"Teach students to use AI for one-question-at-a-time interviews, organizing introductions, learning experiences, research topics, works and outcomes into a reusable personal knowledge base.","cn":"指导学生通过 AI 逐题访谈，整理自我介绍、学习经历、研究主题、作品与成果，建立可持续更新的个人资料库。"}},{"heading":{"zh":"Vibe Coding 網站開發","en":"Vibe Coding Development","cn":"Vibe Coding 网站开发"},"body":{"zh":"依據資料庫規劃網站資訊架構與設計規格，運用 Prompt 與 AI 協作開發，再逐頁測試及修正。","en":"Use the knowledge base to define site structure and design requirements, collaborate with AI through prompts, then test and refine each page.","cn":"依据资料库规划网站信息架构与设计规格，运用 Prompt 与 AI 协作开发，再逐页测试及修正。"}},{"heading":{"zh":"免費雲端部署","en":"Free Cloud Deployment","cn":"免费云端部署"},"body":{"zh":"教導學生善用免費雲端資源，完成網站部署、公開分享及後續維護的操作流程。","en":"Teach students to use free cloud resources for deploying, sharing and maintaining a website.","cn":"教导学生善用免费云端资源，完成网站部署、公开分享及后续维护的操作流程。"}}],"stats":[{"value":"40+","label":{"zh":"大學生","en":"University students","cn":"大学生"}},{"value":"6","label":{"zh":"實作課程","en":"Hands-on classes","cn":"实作课程"}},{"value":"18","label":{"zh":"教學時數","en":"Teaching hours","cn":"教学时数"}},{"value":{"zh":"免費","en":"Free","cn":"免费"},"label":{"zh":"雲端部署資源","en":"Cloud deployment resources","cn":"云端部署资源"}}],"interactive":{"type":"prompt-generator-and-chat-replay","title":{"zh":"Portfolio Prompt Studio","en":"Portfolio Prompt Studio","cn":"Portfolio Prompt Studio"},"description":{"zh":"選擇作品集用途、視覺風格與部署方式，體驗從 AI 訪談、資料庫到開發、驗收及上線的 Prompt 工作流。此為本機互動示範，不會呼叫 AI 或實際部署。","en":"Choose a portfolio goal, visual style and deployment option, then explore prompts for interviewing, knowledge capture, coding, review and launch. This local demo does not call AI or deploy a site.","cn":"选择作品集用途、视觉风格与部署方式，体验从 AI 访谈、资料库到开发、验收及上线的 Prompt 工作流。此为本机互动示范，不会调用 AI 或实际部署。"},"options":[{"role":"pm","roleLabel":{"zh":"Project Manager / 專案管理","en":"Project Manager / Project Mgmt","cn":"Project Manager / 专案管理"},"tones":[{"tone":"professional","result":{"zh":"跨市場教材製作由 7 週縮短至 3 週（約 57%）。\n\n請依此事實寫成履歷成果，強調行動、數據與商業價值；不新增未驗證的數字。","en":"Cross-market training-material delivery fell from 7 weeks to 3 (about 57%).\n\nWrite an achievement bullet emphasizing action, evidence and business value; do not invent metrics.","cn":"跨市场教材制作由 7 周缩短至 3 周（约 57%）。\n\n请依此事实写成简历成果，强调行动、数据与商业价值；不新增未经验证的数字。"}},{"tone":"creative","result":{"zh":"跨市場教材製作由 7 週縮短至 3 週（約 57%）。\n\n請以一個吸引面試主管的專案故事呈現，說明問題、選擇和成果；保留事實。","en":"Cross-market training-material delivery fell from 7 weeks to 3 (about 57%).\n\nTurn this into an engaging project story for hiring managers, showing the problem, decision and result; preserve facts.","cn":"跨市场教材制作由 7 周缩短至 3 周（约 57%）。\n\n请以一个吸引面试主管的项目故事呈现，说明问题、选择和成果；保留事实。"}},{"tone":"story","result":{"zh":"跨市場教材製作由 7 週縮短至 3 週（約 57%）。\n\n請根據已確認事實整理 STAR 面試回答，缺少資料時標示待確認，避免誇大。","en":"Cross-market training-material delivery fell from 7 weeks to 3 (about 57%).\n\nPrepare a STAR interview response using confirmed facts; flag missing information and avoid exaggeration.","cn":"跨市场教材制作由 7 周缩短至 3 周（约 57%）。\n\n请根据已确认事实整理 STAR 面试回答，缺少资料时标示待确认，避免夸大。"}}]},{"role":"tm","roleLabel":{"zh":"Training Manager / 教育訓練","en":"Training Manager / Training","cn":"Training Manager / 教育训练"},"tones":[{"tone":"professional","result":{"zh":"建立全台產品認證制度，每次新品上市規劃 1,500+ 人通路培訓。\n\n請依此事實寫成履歷成果，強調行動、數據與商業價值；不新增未驗證的數字。","en":"Built a nationwide retail certification system, planning training for 1,500+ people per launch.\n\nWrite an achievement bullet emphasizing action, evidence and business value; do not invent metrics.","cn":"建立全台产品认证制度，每次新品上市规划 1,500+ 人渠道培训。\n\n请依此事实写成简历成果，强调行动、数据与商业价值；不新增未经验证的数字。"}},{"tone":"creative","result":{"zh":"建立全台產品認證制度，每次新品上市規劃 1,500+ 人通路培訓。\n\n請以一個吸引面試主管的專案故事呈現，說明問題、選擇和成果；保留事實。","en":"Built a nationwide retail certification system, planning training for 1,500+ people per launch.\n\nTurn this into an engaging project story for hiring managers, showing the problem, decision and result; preserve facts.","cn":"建立全台产品认证制度，每次新品上市规划 1,500+ 人渠道培训。\n\n请以一个吸引面试主管的项目故事呈现，说明问题、选择和成果；保留事实。"}},{"tone":"story","result":{"zh":"建立全台產品認證制度，每次新品上市規劃 1,500+ 人通路培訓。\n\n請根據已確認事實整理 STAR 面試回答，缺少資料時標示待確認，避免誇大。","en":"Built a nationwide retail certification system, planning training for 1,500+ people per launch.\n\nPrepare a STAR interview response using confirmed facts; flag missing information and avoid exaggeration.","cn":"建立全台产品认证制度，每次新品上市规划 1,500+ 人渠道培训。\n\n请根据已确认事实整理 STAR 面试回答，缺少资料时标示待确认，避免夸大。"}}]},{"role":"hrm","roleLabel":{"zh":"HR Manager / 人資管理","en":"HR Manager / HR Ops","cn":"HR Manager / 人资管理"},"tones":[{"tone":"professional","result":{"zh":"Fossil 公益活動累計 574 人次、921 小時。\n\n請依此事實寫成履歷成果，強調行動、數據與商業價值；不新增未驗證的數字。","en":"Fossil volunteering reached 574 participation instances and 921 hours.\n\nWrite an achievement bullet emphasizing action, evidence and business value; do not invent metrics.","cn":"Fossil 公益活动累计 574 人次、921 小时。\n\n请依此事实写成简历成果，强调行动、数据与商业价值；不新增未经验证的数字。"}},{"tone":"creative","result":{"zh":"Fossil 公益活動累計 574 人次、921 小時。\n\n請以一個吸引面試主管的專案故事呈現，說明問題、選擇和成果；保留事實。","en":"Fossil volunteering reached 574 participation instances and 921 hours.\n\nTurn this into an engaging project story for hiring managers, showing the problem, decision and result; preserve facts.","cn":"Fossil 公益活动累计 574 人次、921 小时。\n\n请以一个吸引面试主管的项目故事呈现，说明问题、选择和成果；保留事实。"}},{"tone":"story","result":{"zh":"Fossil 公益活動累計 574 人次、921 小時。\n\n請根據已確認事實整理 STAR 面試回答，缺少資料時標示待確認，避免誇大。","en":"Fossil volunteering reached 574 participation instances and 921 hours.\n\nPrepare a STAR interview response using confirmed facts; flag missing information and avoid exaggeration.","cn":"Fossil 公益活动累计 574 人次、921 小时。\n\n请根据已确认事实整理 STAR 面试回答，缺少资料时标示待确认，避免夸大。"}}]},{"role":"hrbp","roleLabel":{"zh":"HRBP / 策略夥伴","en":"HRBP / Strategic Partner","cn":"HRBP / 策略伙伴"},"tones":[{"tone":"professional","result":{"zh":"規劃 192 間門市的職級改革，建立七職級並完成 5 店試點。\n\n請依此事實寫成履歷成果，強調行動、數據與商業價值；不新增未驗證的數字。","en":"Designed a seven-level career framework for a 192-store network and completed a five-store pilot.\n\nWrite an achievement bullet emphasizing action, evidence and business value; do not invent metrics.","cn":"规划 192 间门市的职级改革，建立七职级并完成 5 店试点。\n\n请依此事实写成简历成果，强调行动、数据与商业价值；不新增未经验证的数字。"}},{"tone":"creative","result":{"zh":"規劃 192 間門市的職級改革，建立七職級並完成 5 店試點。\n\n請以一個吸引面試主管的專案故事呈現，說明問題、選擇和成果；保留事實。","en":"Designed a seven-level career framework for a 192-store network and completed a five-store pilot.\n\nTurn this into an engaging project story for hiring managers, showing the problem, decision and result; preserve facts.","cn":"规划 192 间门市的职级改革，建立七职级并完成 5 店试点。\n\n请以一个吸引面试主管的项目故事呈现，说明问题、选择和成果；保留事实。"}},{"tone":"story","result":{"zh":"規劃 192 間門市的職級改革，建立七職級並完成 5 店試點。\n\n請根據已確認事實整理 STAR 面試回答，缺少資料時標示待確認，避免誇大。","en":"Designed a seven-level career framework for a 192-store network and completed a five-store pilot.\n\nPrepare a STAR interview response using confirmed facts; flag missing information and avoid exaggeration.","cn":"规划 192 间门市的职级改革，建立七职级并完成 5 店试点。\n\n请根据已确认事实整理 STAR 面试回答，缺少资料时标示待确认，避免夸大。"}}]}],"radarComparison":{"title":{"zh":"開發方式比較（示意）","en":"Development Approach Comparison (Illustrative)","cn":"开发方式比较（示意）"},"subjects":{"zh":["時間節省","代碼品質","一致性","開發樂趣","客製化","成本效益"],"en":["Time Savings","Code Quality","Consistency","Dev Joy","Customization","Cost Efficiency"],"cn":["时间节省","代码品质","一致性","开发乐趣","客制化","成本效益"]},"series":[{"name":{"zh":"傳統開發","en":"Traditional","cn":"传统开发"},"values":[20,60,40,30,80,40]},{"name":{"zh":"Vibe Coding","en":"Vibe Coding","cn":"Vibe Coding"},"values":[95,90,95,90,95,95]}]},"chatReplay":[{"role":"ai","text":{"zh":"我們先從你想讓雇主認識的能力開始。你最想展示哪個研究或作品？","en":"Let's start with the skills you want employers to see. Which research topic or work would you like to show?","cn":"我们先从你想让雇主认识的能力开始。你最想展示哪个研究或作品？"}},{"role":"user","text":{"zh":"我想研究連鎖咖啡店如何透過品牌定位、促銷與會員經營吸引顧客，提升回購。","en":"I want to study how coffee chains attract customers and encourage repeat purchases through brand positioning, promotions and loyalty programs.","cn":"我想研究连锁咖啡店如何通过品牌定位、促销与会员经营吸引顾客，提升复购。"}},{"role":"ai","text":{"zh":"在這項研究裡，你親自負責哪些工作？有什麼可以公開展示的成果？","en":"What work did you personally contribute? What results can be shown publicly?","cn":"在这项研究里，你亲自负责哪些工作？有什么可以公开展示的成果？"}},{"role":"user","text":{"zh":"我比較不同品牌的會員制度及行銷活動，整理顧客旅程與行銷策略建議，可以展示研究圖表及分析摘要。","en":"I compared loyalty programs and marketing campaigns across brands, mapped customer journeys and prepared recommendations. I can showcase research charts and analysis summaries.","cn":"我比较不同品牌的会员制度及营销活动，整理顾客旅程与营销策略建议，可以展示研究图表及分析摘要。"}},{"role":"ai","text":{"zh":"先整理成資料庫：主題、個人貢獻、工具、成果、可公開證據；缺漏先標記待確認，之後再做網站。","en":"First organize a knowledge base: topic, contribution, tools, outcomes and publishable evidence. Mark gaps for confirmation before building the site.","cn":"先整理成资料库：主题、个人贡献、工具、成果、可公开证据；缺漏先标记待确认，之后再做网站。"}}],"logic":{"zh":"互動區有「Prompt數位編輯」與「協作回放」兩個分頁：前者選目標角色（Project Manager、Training Manager、HR Manager、HRBP）與溝通策略（professional、creative、story）後即時產生對應的優化後Prompt；後者播放協作過程時每1.5秒推進一則對話。另有傳統開發與Vibe Coding六構面雷達對比。","en":"The demo has Prompt Refiner and Collab Replay tabs: choosing a target role (Project Manager, Training Manager, HR Manager, HRBP) and a strategy (professional, creative, story) instantly generates the refined prompt, while the replay advances one chat message every 1.5 seconds. A six-dimension radar compares Traditional development with Vibe Coding.","cn":"互动区有「Prompt数位编辑」与「协作回放」两个分页：前者选目标角色（Project Manager、Training Manager、HR Manager、HRBP）与沟通策略（professional、creative、story）后即时产生对应的优化后Prompt；后者播放协作过程时每1.5秒推进一则对话。另有传统开发与Vibe Coding六构面雷达对比。"}},"story":{"challenge":{"zh":"職場新鮮人缺乏工作經歷，傳統履歷也難以充分展現研究主題、個人特色與實作能力。真正的挑戰是讓學生透過自己的作品集，向雇主展示 AI 應用與 Vibe Coding 能力。","en":"New graduates often have limited work experience, and traditional résumés struggle to show research topics, personal strengths and practical skills. The challenge is to help students demonstrate AI application and Vibe Coding skills through their own portfolios.","cn":"职场新人缺乏工作经历，传统简历也难以充分展现研究主题、个人特色与实作能力。真正的挑战是让学生通过自己的作品集，向雇主展示 AI 应用与 Vibe Coding 能力。"},"responsibility":{"zh":"以自身履歷網站為教學範例，設計從 AI 訪談、個人資料庫建置到網站開發、測試及免費雲端部署的實作課程，讓學生能打造自己的個人作品集。","en":"Used my own portfolio as the example for hands-on classes covering AI interviews, personal knowledge bases, website development, testing and free cloud deployment.","cn":"以自身简历网站为教学范例，设计从 AI 访谈、个人资料库建置到网站开发、测试及免费云端部署的实作课程，让学生能打造自己的个人作品集。"},"strategy":[{"heading":{"zh":"AI 訪談與資料庫","en":"AI Interview & Knowledge Base","cn":"AI 访谈与资料库"},"body":{"zh":"指導學生透過 AI 逐題訪談，整理自我介紹、學習經歷、研究主題、作品與成果，建立可持續更新的個人資料庫。","en":"Teach students to use AI for one-question-at-a-time interviews, organizing introductions, learning experiences, research topics, works and outcomes into a reusable personal knowledge base.","cn":"指导学生通过 AI 逐题访谈，整理自我介绍、学习经历、研究主题、作品与成果，建立可持续更新的个人资料库。"}},{"heading":{"zh":"Vibe Coding 網站開發","en":"Vibe Coding Development","cn":"Vibe Coding 网站开发"},"body":{"zh":"依據資料庫規劃網站資訊架構與設計規格，運用 Prompt 與 AI 協作開發，再逐頁測試及修正。","en":"Use the knowledge base to define site structure and design requirements, collaborate with AI through prompts, then test and refine each page.","cn":"依据资料库规划网站信息架构与设计规格，运用 Prompt 与 AI 协作开发，再逐页测试及修正。"}},{"heading":{"zh":"免費雲端部署","en":"Free Cloud Deployment","cn":"免费云端部署"},"body":{"zh":"教導學生善用免費雲端資源，完成網站部署、公開分享及後續維護的操作流程。","en":"Teach students to use free cloud resources for deploying, sharing and maintaining a website.","cn":"教导学生善用免费云端资源，完成网站部署、公开分享及后续维护的操作流程。"}}],"flowTitle":{"zh":"個人作品集實作流程","en":"Personal Portfolio Workflow","cn":"个人作品集实作流程"},"flow":{"zh":"AI 訪談 → 建立個人資料庫 → 網站規劃與 Vibe Coding → 測試與驗收 → 免費雲端部署。","en":"AI interview → Build personal knowledge base → Website planning & Vibe Coding → Testing & acceptance → Free cloud deployment.","cn":"AI 访谈 → 建立个人资料库 → 网站规划与 Vibe Coding → 测试与验收 → 免费云端部署。"},"outcomes":[{"heading":{"zh":"AI 實作教學","en":"Hands-on AI Training","cn":"AI 实作教学"},"body":{"zh":"受友人邀請，為 40+ 位大學生開設 6 堂實作課程，共 18 小時，將自身的 AI 協作開發經驗轉化為網站製作教學。","en":"At a friend's invitation, taught six hands-on classes (18 hours) to 40+ university students, turning AI-assisted development experience into practical website instruction.","cn":"受友人邀请，为 40+ 位大学生开设 6 堂实作课程，共 18 小时，将自身的 AI 协作开发经验转化为网站制作教学。"}},{"heading":{"zh":"個人作品集","en":"Personal Portfolio","cn":"个人作品集"},"body":{"zh":"協助職場新鮮人了解如何用網站介紹自己、呈現研究主題與學習作品，並以實際成品展現 Vibe Coding 能力。","en":"Helped new graduates learn how to introduce themselves, present research and learning projects through a website, and demonstrate Vibe Coding skills with working outputs.","cn":"协助职场新人了解如何用网站介绍自己、呈现研究主题与学习作品，并以实际成品展现 Vibe Coding 能力。"}},{"heading":{"zh":"免費雲端部署","en":"Free Cloud Deployment","cn":"免费云端部署"},"body":{"zh":"指導學生善用免費雲端資源，學習從網站製作到部署與發布的完整流程，降低實作與上線的成本門檻。","en":"Guided students in using free cloud resources and learning the end-to-end process from website creation to deployment and publishing, lowering the cost barrier to practice and launch.","cn":"指导学生善用免费云端资源，学习从网站制作到部署与发布的完整流程，降低实作与上线的成本门槛。"}}]}},{"id":"sss_master_trainer","title":{"zh":"Samsung Master Trainer｜全台通路認證制度","en":"Samsung Master Trainer | Nationwide Retail Certification","cn":"Samsung Master Trainer｜全台渠道认证制度"},"subtitle":{"zh":"當硬體規格愈來愈相似，如何讓第一線用功能創造銷售差異？<br>我從零建立通路認證制度與三星首個零售 E-learning。","en":"When hardware specifications converge, how can frontline staff differentiate through product features?<br>I built channel certification and Samsung’s first retail e-learning system from scratch.","cn":"当硬体规格愈来愈相似，如何让一线用功能创造销售差异？<br>我从零建立渠道认证制度与三星首个零售 E-learning。"},"badge":{"zh":"Retail Certification · Sales Enablement · Digital Learning","en":"Retail Certification · Sales Enablement · Digital Learning","cn":"Retail Certification · Sales Enablement · Digital Learning"},"category":"Samsung Official Professional Certification","overview":{"zh":"新品上市節奏快，各通路的產品知識與銷售技巧卻可能不同。真正的挑戰，是如何讓全台門市人員不只懂規格，而是能實際操作、說明產品價值並通過一致的能力檢核。我從零設計通路產品認證制度，規劃教材、種子講師、考核及發證，並建立三星首個零售 E-learning。","en":"Frequent product launches create knowledge and selling-skills gaps across channels. The challenge was to verify that retail staff could demonstrate products, explain their value and meet a consistent capability standard. I designed the channel product certification process from scratch, including materials, seed instructors, assessment and certification, and built Samsung’s first retail e-learning system.","cn":"新品上市节奏快，各渠道的产品知识与销售技巧却可能不同。真正的挑战，是如何让全台门店人员不只懂规格，而是能实际操作、说明产品价值并通过一致的能力检核。我从零设计渠道产品认证制度，规划教材、种子讲师、考核及发证，并建立三星首个零售 E-learning。"},"sections":[{"heading":{"zh":"Retail LMS｜讓知識同步更新","en":"Retail LMS | Consistent Content","cn":"Retail LMS｜让知识同步更新"},"body":{"zh":"建置三星首個零售 E-learning，整合 Sales Guide、Sales Kit、操作影片與實體課程。以共用教材支援 Galaxy S、Note、Tab 等新品上市，讓不同通路有一致的學習內容。","en":"Built Samsung’s first retail e-learning system, combining sales guides, sales kits, demonstration videos and classroom learning. Shared materials supported Galaxy S, Note and Tab launches across channels.","cn":"建置三星首个零售 E-learning，整合 Sales Guide、Sales Kit、操作视频与实体课程。以共用教材支持 Galaxy S、Note、Tab 等新品上市，让不同渠道有一致的学习内容。"}},{"heading":{"zh":"TTT｜讓培訓不受單一講師限制","en":"TTT | Scale through Field Coaches","cn":"TTT｜让培训不受单一讲师限制"},"body":{"zh":"每次新品上市規劃 1,500 人以上的通路培訓，培養 11 位銷售技巧種子講師，管理 37 人的直屬與間接團隊。巡店同仁以約 20 分鐘的現場短訓搭配實機操作，請門市人員講回產品重點與銷售話術。","en":"Planned channel training for 1,500+ people per launch, developed 11 selling-skills seed instructors and oversaw a 37-person direct and indirect team. Field coaches delivered approximately 20-minute store sessions, using hands-on practice and asking retail staff to explain product benefits and pitches back.","cn":"每次新品上市规划 1,500 人以上的渠道培训，培养 11 位销售技巧种子讲师，管理 37 人的直属与间接团队。巡店同仁以约 20 分钟的现场短训搭配实机操作，请门店人员讲回产品重点与销售话术。"}},{"heading":{"zh":"認證｜驗證產品知識與銷售能力","en":"Certification | Verify Frontline Readiness","cn":"认证｜验证产品知识与销售能力"},"body":{"zh":"產品教材與實機演練 → 筆試檢核產品知識 → 口試驗證產品演示與銷售話術 → 通過考核取得產品認證 → 依新品更新課程與評核內容。用一致的標準確認門市人員是否具備實際銷售能力。","en":"Sales materials and live demonstrations → written product knowledge exam → oral assessment of demonstrations and pitches → product certification upon passing → updated learning and assessments for new launches. A consistent standard checks whether staff can put knowledge into practice.","cn":"产品教材与实机演练 → 笔试检核产品知识 → 口试验证产品演示与销售话术 → 通过考核取得产品认证 → 依新品更新课程与评核内容。用一致的标准确认门店人员是否具备实际销售能力。"}},{"heading":{"zh":"成果｜培訓制度與人才認證","en":"Outcomes | Learning and Certification","cn":"成果｜培训制度与人才认证"},"body":{"zh":"完成全台通路產品認證與三星首個零售 E-learning，通過產品認證者可取得證書及獎勵。2012 年辦理 8 堂銷售技巧課程，共 432 人通過評核；將產品培訓、現場帶教與能力檢核串成可持續運作的制度。","en":"Established nationwide channel product certification and Samsung’s first retail e-learning system; successful candidates received certificates and incentives. In 2012, eight selling-skills courses recorded 432 assessment passes, connecting product training, field coaching and capability verification into a repeatable system.","cn":"完成全台渠道产品认证与三星首个零售 E-learning，通过产品认证者可取得证书及奖励。2012 年办理 8 堂销售技巧课程，共 432 人通过评核；将产品培训、现场带教与能力检核串成可持续运作的制度。"}}],"stats":[{"value":"1,500+","label":{"zh":"每次新品規劃培訓規模","en":"Planned trainees per launch","cn":"每次新品规划培训规模"}},{"value":"11","label":{"zh":"銷售技巧種子講師","en":"Selling-skills seed instructors","cn":"销售技巧种子讲师"}},{"value":"8","label":{"zh":"2012 銷售技巧課程","en":"2012 selling-skills courses","cn":"2012 销售技巧课程"}},{"value":"432","label":{"zh":"2012 銷售技巧評核通過","en":"2012 selling-skills assessment passes","cn":"2012 销售技巧评核通过"}}],"interactive":{"type":"timed-quiz-simulator","title":{"zh":"銷售情境模擬器","en":"Sales Pitch Simulator","cn":"销售场景模拟器"},"description":{"zh":"以下為銷售技巧訓練的示意情境，非歷史考題。每題限時 10 秒，試著從顧客需求出發，選出最適合的回應。","en":"An illustrative sales-skills exercise, not historical exam questions. Choose the response that best addresses the customer’s needs within 10 seconds per question.","cn":"以下为销售技巧培训的示意场景，非历史考题。每题限时 10 秒，试着从顾客需求出发，选出最适合的回应。"},"scenarios":[{"customer":{"zh":"精打細算型顧客","en":"Price-Sensitive Customer","cn":"精打细算型顾客"},"objection":{"zh":"隔壁牌的手機比較便宜耶，規格看起來也差不多...","en":"Brand X is cheaper, and specs look similar...","cn":"隔壁牌的手机比较便宜耶，规格看起来也差不多..."},"options":[{"text":{"zh":"一分錢一分貨啦，他們的品質很差。","en":"You get what you pay for. They are bad.","cn":"一分钱一分货啦，他们的品质很差。"},"correct":false},{"text":{"zh":"價格確實很重要。先了解您最重視的功能，再一起實機比較，看看哪款更符合您的需求。","en":"Price matters. Let’s identify the features you care about, compare the phones hands-on, and find the right fit.","cn":"价格确实很重要。先了解您最重视的功能，再一起实机比较，看看哪款更符合您的需求。"},"correct":true},{"text":{"zh":"那您去買那一牌好了。","en":"Go buy that one then.","cn":"那您去买那一牌好了。"},"correct":false}]},{"customer":{"zh":"猶豫不決型顧客","en":"Hesitant Customer","cn":"犹豫不决型顾客"},"objection":{"zh":"我是很想買，但這支手機真的太大了，怕不好拿...","en":"I want it, but it's too big to hold...","cn":"我是很想买，但这支手机真的太大了，怕不好拿..."},"options":[{"text":{"zh":"不會啦，習慣就好。","en":"You'll get used to it.","cn":"不会啦，习惯就好。"},"correct":false},{"text":{"zh":"我理解。您可以先試握看看，我示範適合您使用習慣的操作方式，再一起比較尺寸。","en":"I understand. Try holding it first. I can demonstrate controls suited to your usage and compare sizes with you.","cn":"我理解。您可以先试握看看，我示范适合您使用习惯的操作方式，再一起比较尺寸。"},"correct":true},{"text":{"zh":"現在手機都這麼大，沒辦法。","en":"All phones are big now.","cn":"现在手机都这么大，没办法。"},"correct":false}]},{"customer":{"zh":"品牌忠誠型顧客 (競品)","en":"Loyalist Customer (Competitor)","cn":"品牌忠诚型顾客 (竞品)"},"objection":{"zh":"我一直都用 Fruit Phone，轉換系統很麻煩...","en":"I've always used Fruit Phone. Switching is a hassle...","cn":"我一直都用 Fruit Phone，转换系统很麻烦..."},"options":[{"text":{"zh":"Fruit Phone 已經過時了啦。","en":"Fruit Phone is outdated.","cn":"Fruit Phone 已经过时了啦。"},"correct":false},{"text":{"zh":"完全理解！我可以先確認您需要保留哪些資料，再示範 Smart Switch 支援的移轉方式。","en":"Absolutely. Let’s check the data you need to keep, then I can demonstrate the migration options supported by Smart Switch.","cn":"完全理解！我可以先确认您需要保留哪些资料，再示范 Smart Switch 支持的迁移方式。"},"correct":true},{"text":{"zh":"沒關係，您可以兩支都用。","en":"You can use both.","cn":"没关系，您可以两支都用。"},"correct":false}]}],"result":{"success":{"zh":"成交大師！","en":"Deal Sealed!","cn":"成交大师！"},"successDesc":{"zh":"您的反應令人印象深刻，這筆訂單非您莫屬！","en":"Impressive reaction! The deal is yours.","cn":"您的反应令人印象深刻，这笔订单非您莫属！"},"fail":{"zh":"顧客流失...","en":"Customer Left...","cn":"顾客流失..."},"failDesc":{"zh":"別氣餒，換個說法再試一次，機會是給準備好的人！","en":"Don't give up. Try a different approach!","cn":"别气馁，换个说法再试一次，机会是给准备好的人！"},"retry":{"zh":"再次挑戰","en":"Try Again","cn":"再次挑战"}},"roleRadar":{"title":{"zh":"新品上市分級培訓策略","en":"New Product Launch Training Strategy","cn":"新品上市分级培训策略"},"roles":{"zh":["新人","資深業務","培訓團隊","店長","高階經理","採購","Samsung 業務","Samsung TTT"],"en":["Newcomer","Senior Sales","Training Team","Store Manager","General Manager","Purchasing","Samsung Sales","Samsung TTT"],"cn":["新人","资深业务","培训团队","店长","高阶经理","采购","Samsung 业务","Samsung TTT"]},"note":{"zh":"切換職務，探索不同培訓對象的課程設計與能力重點。雷達圖為示意權重，非當年實際評核分數。","en":"Switch roles to explore learning modules and competency priorities. Radar weights are illustrative, not historical assessment scores.","cn":"切换职务，探索不同培训对象的课程设计与能力重点。雷达图为示意权重，非当年实际评核分数。"}},"logic":{"zh":"開始挑戰後依序出現3個顧客情境，每題限時10秒、3個選項，答對得1分並顯示DEAL!，答錯或逾時顯示OOPS...後進下一題；全部答對顯示「成交大師！」，否則顯示「顧客流失...」，並呈現成交分數與再次挑戰按鈕。","en":"After starting, 3 customer scenarios appear in sequence, each with a 10-second timer and 3 options; a correct answer scores 1 point and shows DEAL!, while a wrong answer or timeout shows OOPS... before the next scenario. A perfect score shows 'Deal Sealed!', otherwise 'Customer Left...', with the final score and a Try Again button.","cn":"开始挑战后依序出现3个顾客情境，每题限时10秒、3个选项，答对得1分并显示DEAL!，答错或逾时显示OOPS...后进下一题；全部答对显示「成交大师！」，否则显示「顾客流失...」，并呈现成交分数与再次挑战按钮。"}},"story":{"challenge":{"zh":"Samsung 每次推出新機都帶來許多新功能，但當各品牌硬體規格愈來愈相似，只強調硬體不容易引起顧客共鳴。真正的挑戰，是讓第一線銷售人員理解新功能，並透過實機展示與銷售技巧，把功能轉化為顧客能感受到的價值。","en":"Each Samsung launch introduced new features, but as hardware specifications across brands became increasingly similar, emphasizing hardware alone was unlikely to resonate with customers. The challenge was to help frontline staff understand the new features and turn them into tangible customer value through live demonstrations and selling skills.","cn":"Samsung 每次推出新机都带来许多新功能，但当各品牌硬体规格愈来愈相似，只强调硬体不容易引起顾客共鸣。真正的挑战，是让一线销售人员理解新功能，并透过实机展示与销售技巧，把功能转化为顾客能感受到的价值。"},"responsibility":{"zh":"從零設計通路產品認證制度，規劃教材、種子講師、考核及發證流程，建立三星首個零售 E-learning；統籌新品上市培訓及全台門市帶教。","en":"I built the channel product certification system from scratch, including materials, seed instructors, assessment and certification, established Samsung’s first retail e-learning system and coordinated launch training and field coaching across Taiwan.","cn":"从零设计渠道产品认证制度，规划教材、种子讲师、考核及发证流程，建立三星首个零售 E-learning；统筹新品上市培训及全台门店带教。"},"strategy":[{"heading":{"zh":"Retail LMS｜讓知識同步更新","en":"Retail LMS | Consistent Content","cn":"Retail LMS｜让知识同步更新"},"body":{"zh":"建置三星首個零售 E-learning，整合 Sales Guide、Sales Kit、操作影片與實體課程。以共用教材支援 Galaxy S、Note、Tab 等新品上市，讓不同通路有一致的學習內容。","en":"Built Samsung’s first retail e-learning system, combining sales guides, sales kits, demonstration videos and classroom learning. Shared materials supported Galaxy S, Note and Tab launches across channels.","cn":"建置三星首个零售 E-learning，整合 Sales Guide、Sales Kit、操作视频与实体课程。以共用教材支持 Galaxy S、Note、Tab 等新品上市，让不同渠道有一致的学习内容。"}},{"heading":{"zh":"TTT｜讓培訓不受單一講師限制","en":"TTT | Scale through Field Coaches","cn":"TTT｜让培训不受单一讲师限制"},"body":{"zh":"每次新品上市規劃 1,500 人以上的通路培訓，培養 11 位銷售技巧種子講師，管理 37 人的直屬與間接團隊。巡店同仁以約 20 分鐘的現場短訓搭配實機操作，請門市人員講回產品重點與銷售話術。","en":"Planned channel training for 1,500+ people per launch, developed 11 selling-skills seed instructors and oversaw a 37-person direct and indirect team. Field coaches delivered approximately 20-minute store sessions, using hands-on practice and asking retail staff to explain product benefits and pitches back.","cn":"每次新品上市规划 1,500 人以上的渠道培训，培养 11 位销售技巧种子讲师，管理 37 人的直属与间接团队。巡店同仁以约 20 分钟的现场短训搭配实机操作，请门店人员讲回产品重点与销售话术。"}},{"heading":{"zh":"認證｜以能力檢核確認上市準備度","en":"Certification | Verify Launch Readiness","cn":"认证｜以能力检核确认上市准备度"},"body":{"zh":"以實機演練、筆試及口試建立一致的認證標準，通過考核者取得產品認證；讓新品知識能轉為顧客聽得懂的產品價值與銷售行動。","en":"Established a consistent certification standard through hands-on demonstrations, written and oral assessments. Successful candidates received product certification, connecting product knowledge with customer-facing value and sales actions.","cn":"以实机演练、笔试及口试建立一致的认证标准，通过考核者取得产品认证；让新品知识能转为顾客听得懂的产品价值与销售行动。"}}],"flow":{"zh":"產品教材與實機演練 → 筆試檢核產品知識 → 口試驗證產品演示與銷售話術 → 通過考核取得產品認證 → 依新品更新課程與評核內容。用一致的標準確認門市人員是否具備實際銷售能力。","en":"Sales materials and live demonstrations → written product knowledge exam → oral assessment of demonstrations and pitches → product certification upon passing → updated learning and assessments for new launches. A consistent standard checks whether staff can put knowledge into practice.","cn":"产品教材与实机演练 → 笔试检核产品知识 → 口试验证产品演示与销售话术 → 通过考核取得产品认证 → 依新品更新课程与评核内容。用一致的标准确认门店人员是否具备实际销售能力。"},"outcomes":[{"heading":{"zh":"制度建構","en":"Certification system","cn":"制度建构"},"body":{"zh":"建立全台通路產品認證，將教材、實作、考核與發證串成完整流程。","en":"Built nationwide retail product certification, connecting learning materials, practice, assessment and certification.","cn":"建立全台渠道产品认证，将教材、实作、考核与发证串成完整流程。"}},{"heading":{"zh":"數位學習","en":"Digital learning","cn":"数字学习"},"body":{"zh":"建立三星首個零售 E-learning，整合實體訓練與可重複使用的數位教材。","en":"Built Samsung’s first retail e-learning system, integrating classroom training with reusable digital learning materials.","cn":"建立三星首个零售 E-learning，整合实体培训与可重复使用的数字教材。"}},{"heading":{"zh":"銷售能力","en":"Sales capability","cn":"销售能力"},"body":{"zh":"2012 年銷售技巧課程與種子講師制度，將現場帶教與能力評核制度化。","en":"In 2012, selling-skills courses and seed instructors made field coaching and capability assessment repeatable.","cn":"2012 年销售技巧课程与种子讲师制度，将现场带教与能力评核制度化。"}}]}},{"id":"esp32_panel","title":{"zh":"ESP32-S3｜智慧控制面板產品開發","en":"ESP32-S3 | Smart Control Panel Product Development","cn":"ESP32-S3｜智能控制面板产品开发"},"subtitle":{"zh":"如何讓同一套硬體平台滿足不同場域的需求？<br>我運用 AI 開發智慧控制面板，並成功商業化。","en":"How can one hardware platform serve different environments?<br>I used AI to develop a smart control panel and successfully commercialized it.","cn":"如何让同一套硬件平台满足不同场域的需求？<br>我运用 AI 开发智能控制面板，并成功商业化。"},"badge":{"zh":"Product Development · AIoT · Smart Control","en":"Product Development · AIoT · Smart Control","cn":"Product Development · AIoT · Smart Control"},"category":"Product Development · AIoT · Smart Control","overview":{"zh":"門市、家庭與照護場域有不同的操作需求。真正的挑戰是讓同一套硬體及 Home Assistant（HA）架構適應場域需求，兼顧操作便利性與設定權限，而不必每次從零開發。 從使用者需求、硬體選擇、介面規劃、AI 協作程式開發到實機測試與版本調整，由我獨立完成。依不同場域製作對應版本，並將產品推進至實際銷售。","en":"Retail, home and care environments have different operating needs. The challenge is to adapt a common hardware and Home Assistant (HA) architecture to each setting, balancing ease of use and configuration permissions without starting over each time. Independently handled user requirements, hardware selection, interface design, AI-assisted development, device testing and iteration. Adapted versions to different settings and advanced the product into actual sales.","cn":"门市、家庭与照护场域有不同的操作需求。真正的挑战是让同一套硬件及 Home Assistant（HA）架构适应场域需求，兼顾操作便利性与设置权限，而不必每次从零开发。 从用户需求、硬件选择、界面规划、AI 协作程序开发到实机测试与版本调整，由我独立完成。依不同场域制作对应版本，并将产品推进至实际销售。"},"sections":[{"heading":{"zh":"共用平台｜硬體與系統整合","en":"Shared Platform | Hardware & System Integration","cn":"共用平台｜硬件与系统整合"},"body":{"zh":"以 ESP32-S3 觸控面板為主體，透過 Home Assistant 整合智慧電器與感測器，將設備控制、狀態與環境資訊集中於單一介面。後續規劃延伸至連鎖電器門市 EMS，整合電表監測與支援的控制功能。","en":"Use an ESP32-S3 touchscreen and Home Assistant to consolidate smart appliance controls, status and sensor readings. The architecture is planned for extension to retail EMS, integrating meter monitoring and supported control functions.","cn":"以 ESP32-S3 触控面板为主体，通过 Home Assistant 整合智能电器与传感器，将设备控制、状态与环境信息集中于单一界面。后续规划延伸至连锁电器门市 EMS，整合电表监测与支持的控制功能。"}},{"heading":{"zh":"AI 協作開發｜需求轉為產品","en":"AI-Assisted Development | From Needs to Product","cn":"AI 协作开发｜需求转为产品"},"body":{"zh":"運用 AI 協助韌體開發、UI/UX 設計與除錯，透過實機測試反覆改善操作與穩定性。家用研究版本另整合航空、股票與 Spotify 等個人資訊功能。","en":"Use AI to support firmware development, UI/UX design and debugging, with device testing and iterative improvements. The personal research version also integrates aviation, stock and Spotify information.","cn":"运用 AI 协助固件开发、UI/UX 设计与除错，通过实机测试反复改善操作与稳定性。家用研究版本另整合航空、股票与 Spotify 等个人信息功能。"}},{"heading":{"zh":"場域客製化｜權限與商業化","en":"Customer Adaptation | Access Control & Commercialization","cn":"场域定制化｜权限与商业化"},"body":{"zh":"照護場域版本移除航空、股票與 Spotify，保留房間內智慧電器操作及溫濕度顯示。設定變更與更新需輸入密碼，將日常操作與管理權限分離。","en":"The care setting version removes aviation, stock and Spotify features, retaining room appliance controls and temperature/humidity readings. Password protection separates routine operation from configuration and updates.","cn":"照护场域版本移除航空、股票与 Spotify，保留房间内智能电器操作及温湿度显示。设置变更与更新需输入密码，将日常操作与管理权限分离。"}}],"stats":[{"value":"ESP32-S3","label":{"zh":"硬體平台","en":"Hardware platform","cn":"硬件平台"}},{"value":"HA","label":{"zh":"智慧設備整合","en":"Smart device integration","cn":"智能设备整合"}},{"value":"3","label":{"zh":"應用場域（含規劃）","en":"Application scenarios (incl. planned)","cn":"应用场域（含规划）"}},{"value":{"zh":"已商業化","en":"Commercialized","cn":"已商业化"},"label":{"zh":"客製化產品","en":"Customized product","cn":"定制化产品"}}],"interactive":{"type":"overview","title":{"zh":"智慧控制面板｜功能展示","en":"Smart Control Panel | Demo","cn":"智能控制面板｜功能展示"},"description":{"zh":"切換家用、照護及規劃中的門市 EMS，體驗不同版本的操作邏輯。所有數值、介面及控制均為示意，不連接真實設備、電表或客戶系統。","en":"Explore home, care and planned retail EMS modes. All readings, interfaces and controls are illustrative and do not connect to real devices, meters or customer systems.","cn":"切换家用、照护及规划中的门市 EMS，体验不同版本的操作逻辑。所有数值、界面及控制均为示意，不连接真实设备、电表或客户系统。"}},"story":{"challenge":{"zh":"門市、家庭與照護場域有不同的操作需求。真正的挑戰是讓同一套硬體及 Home Assistant（HA）架構適應場域需求，兼顧操作便利性與設定權限，而不必每次從零開發。","en":"Retail, home and care environments have different operating needs. The challenge is to adapt a common hardware and Home Assistant (HA) architecture to each setting, balancing ease of use and configuration permissions without starting over each time.","cn":"门市、家庭与照护场域有不同的操作需求。真正的挑战是让同一套硬件及 Home Assistant（HA）架构适应场域需求，兼顾操作便利性与设置权限，而不必每次从零开发。"},"responsibility":{"zh":"從使用者需求、硬體選擇、介面規劃、AI 協作程式開發到實機測試與版本調整，由我獨立完成。依不同場域製作對應版本，並將產品推進至實際銷售。","en":"Independently handled user requirements, hardware selection, interface design, AI-assisted development, device testing and iteration. Adapted versions to different settings and advanced the product into actual sales.","cn":"从用户需求、硬件选择、界面规划、AI 协作程序开发到实机测试与版本调整，由我独立完成。依不同场域制作对应版本，并将产品推进至实际销售。"},"strategy":[{"heading":{"zh":"共用平台｜硬體與系統整合","en":"Shared Platform | Hardware & System Integration","cn":"共用平台｜硬件与系统整合"},"body":{"zh":"以 ESP32-S3 觸控面板為主體，透過 Home Assistant 整合智慧電器與感測器，將設備控制、狀態與環境資訊集中於單一介面。後續規劃延伸至連鎖電器門市 EMS，整合電表監測與支援的控制功能。","en":"Use an ESP32-S3 touchscreen and Home Assistant to consolidate smart appliance controls, status and sensor readings. The architecture is planned for extension to retail EMS, integrating meter monitoring and supported control functions.","cn":"以 ESP32-S3 触控面板为主体，通过 Home Assistant 整合智能电器与传感器，将设备控制、状态与环境信息集中于单一界面。后续规划延伸至连锁电器门市 EMS，整合电表监测与支持的控制功能。"}},{"heading":{"zh":"AI 協作開發｜需求轉為產品","en":"AI-Assisted Development | From Needs to Product","cn":"AI 协作开发｜需求转为产品"},"body":{"zh":"運用 AI 協助韌體開發、UI/UX 設計與除錯，透過實機測試反覆改善操作與穩定性。家用研究版本另整合航空、股票與 Spotify 等個人資訊功能。","en":"Use AI to support firmware development, UI/UX design and debugging, with device testing and iterative improvements. The personal research version also integrates aviation, stock and Spotify information.","cn":"运用 AI 协助固件开发、UI/UX 设计与除错，通过实机测试反复改善操作与稳定性。家用研究版本另整合航空、股票与 Spotify 等个人信息功能。"}},{"heading":{"zh":"場域客製化｜權限與商業化","en":"Customer Adaptation | Access Control & Commercialization","cn":"场域定制化｜权限与商业化"},"body":{"zh":"照護場域版本移除航空、股票與 Spotify，保留房間內智慧電器操作及溫濕度顯示。設定變更與更新需輸入密碼，將日常操作與管理權限分離。","en":"The care setting version removes aviation, stock and Spotify features, retaining room appliance controls and temperature/humidity readings. Password protection separates routine operation from configuration and updates.","cn":"照护场域版本移除航空、股票与 Spotify，保留房间内智能电器操作及温湿度显示。设置变更与更新需输入密码，将日常操作与管理权限分离。"}}],"flowTitle":{"zh":"產品開發與客製化流程","en":"Product Development & Customization Workflow","cn":"产品开发与定制化流程"},"flow":{"zh":"需求分析 → 智慧電器硬體選型與整合 → AI 協作開發 → 實機測試 → 場域客製化與商業化。","en":"Requirements → Smart device hardware selection & integration → AI-assisted development → Device testing → Customization & commercialization.","cn":"需求分析 → 智能电器硬件选型与整合 → AI 协作开发 → 实机测试 → 场域定制化与商业化。"},"outcomes":[{"heading":{"zh":"獨立產品開發","en":"Independent Product Development","cn":"独立产品开发"},"body":{"zh":"運用 AI 協作完成從需求、設計、韌體開發到實機測試，將概念轉化為可操作的硬體產品。","en":"Used AI-assisted development from requirements and design to firmware and device testing, turning a concept into an operable hardware product.","cn":"运用 AI 协作完成从需求、设计、固件开发到实机测试，将概念转化为可操作的硬件产品。"}},{"heading":{"zh":"多場域應用","en":"Multi-Environment Applications","cn":"多场域应用"},"body":{"zh":"以共用硬體及 HA 架構延伸智慧家庭與照護應用，後續將導入連鎖電器門市 EMS，整合電表監測與控制支援，驗證跨場域的可複製性。","en":"Extended a shared hardware and HA architecture to smart home and care applications. A planned retail EMS implementation will integrate meter monitoring and supported control to validate reproducibility across settings.","cn":"以共用硬件及 HA 架构延伸智能家居与照护应用，后续将导入连锁电器门市 EMS，整合电表监测与控制支持，验证跨场域的可复制性。"}},{"heading":{"zh":"產品商業化","en":"Commercialization","cn":"产品商业化"},"body":{"zh":"完成照護場域的客製化面板版本，並成功售予一家養老機構。","en":"Completed a customized panel version for care settings and sold it to an eldercare institution.","cn":"完成照护场域的定制化面板版本，并成功售予一家养老机构。"}}]}},{"id":"anan","title":{"zh":"安安｜AI 輔助學習與知識整理","en":"AnAn | AI-Assisted Learning & Knowledge Capture","cn":"安安｜AI 辅助学习与知识整理"},"subtitle":{"zh":"如何讓學員專注聽講，並將課堂資訊轉為可複習的知識？<br>我獨立開發安安，讓 AI 學習工作流成為可直接使用的軟體。","en":"How can learners stay focused and turn spoken lessons into reusable knowledge?<br>I independently developed AnAn, bringing the AI learning workflow into an end-user application.","cn":"如何让学员专注听讲，并把课堂信息转为可复习的知识？<br>我独立开发安安，让 AI 学习工作流成为可直接使用的软件。"},"badge":{"zh":"AI · Product Development · Knowledge Management","en":"AI · Product Development · Knowledge Management","cn":"AI · Product Development · Knowledge Management"},"category":"AI · Product Development · Knowledge Management","overview":{"zh":"課堂及研討會中，學員難以同時聽講、理解與完整記錄。錄音或逐字稿本身不等於知識，真正的挑戰是如何運用 AI 輔助理解、整理及複習，讓學習成果可以持續累積。 將教育訓練經驗與自身學習需求融入產品設計，獨立規劃並開發 macOS 終端軟體。整合語音辨識、AI 學習工作流、UI/UX、知識匯出及測試，讓學員不必自行串接工具，也能使用 AI 學習；亦可延伸至會議整理。","en":"During classes and seminars, learners must listen, understand and take notes at the same time. Recordings and transcripts alone are not knowledge. The challenge is to use AI to support understanding, organization and review, so learning accumulates over time. Drawing on my training experience and learning needs, I independently designed and developed a macOS end-user application. It integrates speech recognition, AI learning workflows, UI/UX, knowledge export and testing, allowing learners to use AI without assembling tools themselves. The workflow also extends to meeting notes.","cn":"课堂及研讨会中，学员难以同时听讲、理解与完整记录。录音或逐字稿本身不等于知识，真正的挑战是如何运用 AI 辅助理解、整理及复习，让学习成果可以持续积累。 将教育训练经验与自身学习需求融入产品设计，独立规划并开发 macOS 终端软件。整合语音识别、AI 学习工作流、UI/UX、知识导出及测试，让学员不必自行串接工具，也能使用 AI 学习；亦可延伸至会议整理。"},"sections":[{"heading":{"zh":"語音辨識｜保留完整資訊","en":"Speech Recognition | Capture the Source","cn":"语音识别｜保留完整信息"},"body":{"zh":"整合 macOS 錄音、音檔匯入及 Whisper 多語辨識，支援即時原文字幕和錄後轉錄。透過時間軸定位原始錄音，提供逐字稿校對與版本紀錄。","en":"Integrate macOS recording, audio import and multilingual Whisper recognition, with live original-language captions and post-recording transcription. Timestamp navigation supports transcript review and version history.","cn":"整合 macOS 录音、音频导入及 Whisper 多语识别，支持实时原文字幕和录后转录。通过时间轴定位原始录音，提供逐字稿校对与版本记录。"}},{"heading":{"zh":"混合式模型架構｜地端辨識與雲端整理","en":"Hybrid Model Architecture | Local ASR & Cloud Organization","cn":"混合式模型架构｜本地识别与云端整理"},"body":{"zh":"主要地端辨識採 Whisper／faster-whisper，在 Apple Silicon Mac 執行；即時原文可選較小的 Whisper、Apple Speech 或備妥模型的 MLX Whisper。會議分人另以 sherpa-onnx、pyannote segmentation 3.0 與 3D-Speaker ERes2Net 在地端處理（實驗性）。SeamlessM4T v2、Breeze-ASR-26 為需手動準備的實驗後端；文字整理則依使用者授權選用 OpenAI 或 Gemini 雲端服務。地端辨識不等於整套 AI 整理離線。","en":"Primary local ASR uses Whisper / faster-whisper on Apple Silicon Macs. Live captions can use a smaller Whisper model, Apple Speech, or MLX Whisper with a compatible model installed. Experimental local speaker diarization uses sherpa-onnx, pyannote segmentation 3.0 and 3D-Speaker ERes2Net. SeamlessM4T v2 and Breeze-ASR-26 are experimental backends requiring manual setup. For text organization, users may authorize OpenAI or Gemini cloud services; local ASR does not imply fully offline AI organization.","cn":"主要本地识别采用 Whisper／faster-whisper，在 Apple Silicon Mac 运行；实时原文可选较小的 Whisper、Apple Speech 或备妥模型的 MLX Whisper。会议分人另以 sherpa-onnx、pyannote segmentation 3.0 与 3D-Speaker ERes2Net 在本地处理（实验性）。SeamlessM4T v2、Breeze-ASR-26 为需要手动准备的实验后端；文字整理则依用户授权选用 OpenAI 或 Gemini 云端服务。本地识别不等于整套 AI 整理离线。"}},{"heading":{"zh":"AI 學習｜將逐字稿轉化為學習內容","en":"AI Learning | Turn Transcripts into Learning Materials","cn":"AI 学习｜将逐字稿转化为学习内容"},"body":{"zh":"研討會及課程以概念、學習重點與實作內容為主，透過 AI 依範本整理、解說與翻譯，保留原文以供校對與複習；會議模式則整理討論、決議及待辦，不補造未提及的資訊。","en":"For seminars and courses, AI organizes concepts, key takeaways and practical examples using templates, explanations and translations while retaining source text for review. Meeting mode organizes discussions, decisions and action items without inventing missing information.","cn":"研讨会及课程以概念、学习重点与实作内容为主，透过 AI 依模板整理、解说与翻译，保留原文以供校对与复习；会议模式则整理讨论、决议及待办，不捏造未提及的信息。"}},{"heading":{"zh":"知識管理｜讓資訊離開錄音檔","en":"Knowledge Management | Make Information Reusable","cn":"知识管理｜让信息离开录音文件"},"body":{"zh":"支援 Markdown、Word、TXT 匯出，並可依授權保存至 Notion 或 Google Drive。整理後的資料可持續搜尋、複習與分享，形成個人的知識資料庫。","en":"Export Markdown, Word and TXT, or save to Notion or Google Drive with authorization. Organized information can be searched, reviewed and shared to build a personal knowledge base.","cn":"支持 Markdown、Word、TXT 导出，并可依授权保存至 Notion 或 Google Drive。整理后的资料可持续搜索、复习与分享，形成个人知识数据库。"}}],"stats":[{"value":"Beta 46","label":{"zh":"macOS 產品迭代","en":"macOS product iteration","cn":"macOS 产品迭代"}},{"value":"129","label":{"zh":"項測試通過","en":"Passing tests","cn":"项测试通过"}},{"value":"3","label":{"zh":"文字檔案格式","en":"File export formats","cn":"文字文件格式"}},{"value":"Local ASR","label":{"zh":"地端語音辨識","en":"On-device speech recognition","cn":"本地语音识别"}}],"interactive":{"type":"overview","title":{"zh":"安安｜語音轉知識工作流","en":"AnAn | Speech-to-Knowledge Demo","cn":"安安｜语音转知识工作流"},"description":{"zh":"選擇研討會或會議情境，查看示範逐字稿、切換整理範本，並匯出示範資料。此互動使用虛構內容，不錄音、不呼叫真實 AI 或外部帳號。","en":"Choose a seminar or meeting, review a sample transcript, switch note templates and export the sample. This interactive illustration uses fictional content and does not record audio, call an actual AI model or connect accounts.","cn":"选择研讨会或会议场景，查看示范逐字稿、切换整理模板，并导出示范资料。此互动使用虚构内容，不录音、不调用真实 AI 或外部账号。"}},"story":{"challenge":{"zh":"課堂及研討會中，學員難以同時聽講、理解與完整記錄。錄音或逐字稿本身不等於知識，真正的挑戰是如何運用 AI 輔助理解、整理及複習，讓學習成果可以持續累積。","en":"During classes and seminars, learners must listen, understand and take notes at the same time. Recordings and transcripts alone are not knowledge. The challenge is to use AI to support understanding, organization and review, so learning accumulates over time.","cn":"课堂及研讨会中，学员难以同时听讲、理解与完整记录。录音或逐字稿本身不等于知识，真正的挑战是如何运用 AI 辅助理解、整理及复习，让学习成果可以持续积累。"},"responsibility":{"zh":"將教育訓練經驗與自身學習需求融入產品設計，獨立規劃並開發 macOS 終端軟體。整合語音辨識、AI 學習工作流、UI/UX、知識匯出及測試，讓學員不必自行串接工具，也能使用 AI 學習；亦可延伸至會議整理。","en":"Drawing on my training experience and learning needs, I independently designed and developed a macOS end-user application. It integrates speech recognition, AI learning workflows, UI/UX, knowledge export and testing, allowing learners to use AI without assembling tools themselves. The workflow also extends to meeting notes.","cn":"将教育训练经验与自身学习需求融入产品设计，独立规划并开发 macOS 终端软件。整合语音识别、AI 学习工作流、UI/UX、知识导出及测试，让学员不必自行串接工具，也能使用 AI 学习；亦可延伸至会议整理。"},"strategy":[{"heading":{"zh":"語音辨識｜保留完整資訊","en":"Speech Recognition | Capture the Source","cn":"语音识别｜保留完整信息"},"body":{"zh":"整合 macOS 錄音、音檔匯入及 Whisper 多語辨識，支援即時原文字幕和錄後轉錄。透過時間軸定位原始錄音，提供逐字稿校對與版本紀錄。","en":"Integrate macOS recording, audio import and multilingual Whisper recognition, with live original-language captions and post-recording transcription. Timestamp navigation supports transcript review and version history.","cn":"整合 macOS 录音、音频导入及 Whisper 多语识别，支持实时原文字幕和录后转录。通过时间轴定位原始录音，提供逐字稿校对与版本记录。"}},{"heading":{"zh":"混合式模型架構｜地端辨識與雲端整理","en":"Hybrid Model Architecture | Local ASR & Cloud Organization","cn":"混合式模型架构｜本地识别与云端整理"},"body":{"zh":"主要地端辨識採 Whisper／faster-whisper，在 Apple Silicon Mac 執行；即時原文可選較小的 Whisper、Apple Speech 或備妥模型的 MLX Whisper。會議分人另以 sherpa-onnx、pyannote segmentation 3.0 與 3D-Speaker ERes2Net 在地端處理（實驗性）。SeamlessM4T v2、Breeze-ASR-26 為需手動準備的實驗後端；文字整理則依使用者授權選用 OpenAI 或 Gemini 雲端服務。地端辨識不等於整套 AI 整理離線。","en":"Primary local ASR uses Whisper / faster-whisper on Apple Silicon Macs. Live captions can use a smaller Whisper model, Apple Speech, or MLX Whisper with a compatible model installed. Experimental local speaker diarization uses sherpa-onnx, pyannote segmentation 3.0 and 3D-Speaker ERes2Net. SeamlessM4T v2 and Breeze-ASR-26 are experimental backends requiring manual setup. For text organization, users may authorize OpenAI or Gemini cloud services; local ASR does not imply fully offline AI organization.","cn":"主要本地识别采用 Whisper／faster-whisper，在 Apple Silicon Mac 运行；实时原文可选较小的 Whisper、Apple Speech 或备妥模型的 MLX Whisper。会议分人另以 sherpa-onnx、pyannote segmentation 3.0 与 3D-Speaker ERes2Net 在本地处理（实验性）。SeamlessM4T v2、Breeze-ASR-26 为需要手动准备的实验后端；文字整理则依用户授权选用 OpenAI 或 Gemini 云端服务。本地识别不等于整套 AI 整理离线。"}},{"heading":{"zh":"AI 學習｜將逐字稿轉化為學習內容","en":"AI Learning | Turn Transcripts into Learning Materials","cn":"AI 学习｜将逐字稿转化为学习内容"},"body":{"zh":"研討會及課程以概念、學習重點與實作內容為主，透過 AI 依範本整理、解說與翻譯，保留原文以供校對與複習；會議模式則整理討論、決議及待辦，不補造未提及的資訊。","en":"For seminars and courses, AI organizes concepts, key takeaways and practical examples using templates, explanations and translations while retaining source text for review. Meeting mode organizes discussions, decisions and action items without inventing missing information.","cn":"研讨会及课程以概念、学习重点与实作内容为主，透过 AI 依模板整理、解说与翻译，保留原文以供校对与复习；会议模式则整理讨论、决议及待办，不捏造未提及的信息。"}},{"heading":{"zh":"知識管理｜讓資訊離開錄音檔","en":"Knowledge Management | Make Information Reusable","cn":"知识管理｜让信息离开录音文件"},"body":{"zh":"支援 Markdown、Word、TXT 匯出，並可依授權保存至 Notion 或 Google Drive。整理後的資料可持續搜尋、複習與分享，形成個人的知識資料庫。","en":"Export Markdown, Word and TXT, or save to Notion or Google Drive with authorization. Organized information can be searched, reviewed and shared to build a personal knowledge base.","cn":"支持 Markdown、Word、TXT 导出，并可依授权保存至 Notion 或 Google Drive。整理后的资料可持续搜索、复习与分享，形成个人知识数据库。"}}],"flowTitle":{"zh":"語音與知識整理流程","en":"Speech-to-Knowledge Workflow","cn":"语音与知识整理流程"},"flow":{"zh":"錄音／匯入 → 多語辨識與逐字稿 → 時間軸校對 → AI 依場景整理 → 匯出與知識管理","en":"Record / import → Multilingual transcription → Timestamp review → AI organization by context → Export & knowledge management","cn":"录音／导入 → 多语识别与逐字稿 → 时间轴校对 → AI 依场景整理 → 导出与知识管理"},"outcomes":[{"heading":{"zh":"AI 學習工具","en":"AI Learning Application","cn":"AI 学习工具"},"body":{"zh":"將語音辨識、逐字稿校對與 AI 學習整理整合為學員可直接操作的 macOS 軟體。支援先在 Mac 本機辨識，再依使用者選擇使用雲端 AI 整理。","en":"Combined speech recognition, transcript review and AI learning organization into a macOS app learners can use directly. Speech recognition can run locally, with optional cloud AI organization.","cn":"将语音识别、逐字稿校对与 AI 学习整理整合为学员可直接操作的 macOS 软件。支持先在 Mac 本机识别，再依用户选择使用云端 AI 整理。"}},{"heading":{"zh":"知識可追溯與複用","en":"Traceable, Reusable Knowledge","cn":"知识可追溯与复用"},"body":{"zh":"保留原始錄音與時間戳記，支援逐字稿搜尋、校對、整理與多格式匯出；Notion 匯出連線已完成驗收。","en":"Retains original recordings and timestamps, with transcript search, editing, organization and multiple export formats; Notion export connectivity has been validated.","cn":"保留原始录音与时间戳记，支持逐字稿搜索、校对、整理与多格式导出；Notion 导出连接已完成验收。"}},{"heading":{"zh":"產品開發及測試","en":"Product Development & Testing","cn":"产品开发及测试"},"body":{"zh":"以 AI 協作獨立開發 Apple Silicon macOS App，Beta 46 版本開發紀錄中有 129 項測試通過，並完成打包與本機安裝驗證。","en":"Independently developed an Apple Silicon macOS app with AI assistance. Beta 46 development logs report 129 passing tests, with packaging and local installation verified.","cn":"以 AI 协作独立开发 Apple Silicon macOS App，Beta 46 版本开发记录中有 129 项测试通过，并完成打包与本机安装验证。"}}]}}];

var PROJECT_RAIL = {"triumph":{"zh":{"nav":{"back":"返回作品集","overview":"專案背景","framework":"轉型架構","model":"職能模型"},"sidebar":{"insight":{"title":"策略洞察：從制度驅動行為","text":"「好的零售不應只是依賴明星店員，而是要建立一套『能自我複製』的體系。在這次組織重塑中，我核心的戰略是『結構驅動行為』：透過職能與薪酬的深度連動，讓前線人員清楚看見『變強』能帶來的實質回報。這展現了我將複雜的組織設計（Org Design）轉化為可執行的管理工具，並在亞太市場成功落地的跨域領導力。」"},"created":"Created By","jobTitle":"Assistant Manager, CoE","project":"Project Info","role":"Role","roleVal":"Project Owner","scale":"規模","scaleVal":"192 間門市及櫃點 · 5 間門市試評","brand":"核心能力","brandDesc":"#組織設計 #職級制度 #人才評鑑 #薪酬制度 #零售營運","outcomeLabel":"專案成效","outcomeVal":"七級職級與能力標準 · 五店試評","statusLabel":"專案狀態","statusVal":"試評階段","built":"Key Competencies","builtVal":"Competency Modeling, Org Design, Change Management, Incentive Structure","quote":"Structure drives Behavior.\n好的制度設計，能讓正確的行為自然發生。","coreTags":["組織設計","職級制度","人才評鑑","薪酬制度","零售營運"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Context","framework":"Framework","model":"Org Model"},"sidebar":{"insight":{"title":"Strategic Reflection: Structure Drives Behavior","text":"'Great retail shouldn't just rely on star performers; it must be a self-replicating system. In this org transformation, my core strategy was \"Structure Drives Behavior\": by linking competency and compensation, I enabled frontline staff to see tangible rewards for their growth. This demonstrates my ability to translate complex Org Design into executable management tools and my cross-regional leadership in successfully landing these initiatives in APAC markets.'"},"created":"Created By","jobTitle":"Assistant Manager, CoE","project":"Project Info","role":"Role","roleVal":"Project Owner","scale":"Scale","scaleVal":"192 stores and counters · 5 pilot stores","brand":"Key Competencies","brandDesc":"#Organization Design #Job Grading #Talent Assessment #Compensation Systems #Retail Operations","outcomeLabel":"Outcome","outcomeVal":"Seven competency grades · five pilot stores","statusLabel":"Status","statusVal":"Pilot stage","built":"Key Competencies","builtVal":"Competency Modeling, Org Design, Change Management, Incentive Structure","quote":"Structure drives Behavior.","coreTags":["Organization Design","Job Grading","Talent Assessment","Compensation Systems","Retail Operations"]}},"cn":{"nav":{"back":"返回作品集","overview":"项目背景","framework":"转型架构","model":"职能模型"},"sidebar":{"insight":{"title":"策略洞察：从制度驱动行为","text":"「好的零售不应只是依赖明星店员，而是要建立一套『能自我复制』的体系。在这次组织重塑中，我核心的战略是『结构驱动行为』：通过职能与薪酬的深度连动，让前线人员清楚看见『变强』能带来的实质回报。这展现了我将复杂的组织设计 (Org Design) 转化为可执行的管理工具，并在亚太市场成功落地的跨域领导力。」"},"created":"Created By","jobTitle":"Assistant Manager, CoE","project":"Project Info","role":"Role","roleVal":"Project Owner","scale":"规模","scaleVal":"192 家门店及柜点 · 5 家门店试评","brand":"核心能力","brandDesc":"#组织设计 #职级制度 #人才评估 #薪酬制度 #零售运营","outcomeLabel":"项目成效","outcomeVal":"七级职级与能力标准 · 五店试评","statusLabel":"项目状态","statusVal":"试评阶段","built":"Key Competencies","builtVal":"Competency Modeling, Org Design, Change Management, Incentive Structure","quote":"Structure drives Behavior.\n好的制度设计，能让正确的行为自然发生。","coreTags":["组织设计","职级制度","人才评估","薪酬制度","零售运营"]}}},"bose":{"zh":{"nav":{"back":"返回作品集","overview":"專案總覽","details":"產品組合管理","demo":"競爭優勢"},"sidebar":{"insight":{"title":"策略洞察：產品力即戰略","text":"在 Bose 的 NPL 專案中，我的角色是「翻譯者」：將技術特色轉化為顧客可感知的價值，透過符合產品、文化與客群的視聽體驗、情境式銷售與帶教，使第一線有能力將策略落在人與顧客身上。更重要的是，我希望培養的是管理者，而不是執行者：讓 Trainer 培育經銷商講師及店長，使這套方法能在不同市場持續複製。"},"created":"Created By","jobTitle":"Training Manager, Greater China","project":"Project Info","role":"Role","roleVal":"Training Manager, Greater China · Project Owner & Training Lead","scale":"規模","scaleVal":"大中華區 · NPL 與培訓戰略 · Content Team / LMS","brand":"價值主張","brandDesc":"聲音帶來力量\n連結技術創新與用戶價值的橋樑","outcomeLabel":"專案成效","outcomeVal":"132 堂／4,467 人次；7→3 週","statusLabel":"專案狀態","statusVal":"已完成","built":"Key Competencies","builtVal":"New Product Launch, Enablement Planning, Cross-functional Leadership, Market Analysis","quote":"培育管理者，而不只是執行者。"}},"en":{"nav":{"back":"Back to Portfolio","overview":"Overview","details":"Portfolio Management","demo":"Advantages"},"sidebar":{"insight":{"title":"Strategic Reflection: Product is Strategy","text":"In Bose NPL, my role was a translator of technology into value customers can perceive. Product-specific audio and visual experiences, localized selling scenarios and coaching helped frontline teams turn strategy into customer experiences. More importantly, I aimed to develop managers rather than task executors: trainers who could develop distributor instructors and store managers so the approach could be repeated across markets."},"created":"Created By","jobTitle":"Training Manager, Greater China","project":"Project Info","role":"Role","roleVal":"Training Manager, Greater China · Project Owner & Training Lead","scale":"Scale","scaleVal":"Greater China · NPL & training strategy · Content Team / LMS","brand":"Value Prop","brandDesc":"Sound Brings Power.\nConnecting Tech & User Value.","outcomeLabel":"Outcome","outcomeVal":"132 courses / 4,467 participant instances; 7→3 weeks","statusLabel":"Status","statusVal":"Completed","built":"Key Competencies","builtVal":"New Product Launch, Enablement Planning, Cross-functional Leadership, Market Analysis","quote":"Develop managers, not just executors."}},"cn":{"nav":{"back":"返回作品集","overview":"项目总览","details":"产品组合管理","demo":"竞争优势"},"sidebar":{"insight":{"title":"策略洞察：产品力即战略","text":"在 Bose 的 NPL 项目中，我的角色是「翻译者」：将技术特色转化为顾客可感知的价值，通过符合产品、文化与客群的视听体验、情境式销售与带教，使一线有能力将策略落在人与顾客身上。更重要的是，我希望培养的是管理者，而不是执行者：让 Trainer 培养经销商讲师及店长，使这套方法能在不同市场持续复制。"},"created":"Created By","jobTitle":"Training Manager, Greater China","project":"Project Info","role":"Role","roleVal":"Training Manager, Greater China · Project Owner & Training Lead","scale":"规模","scaleVal":"大中华区 · NPL 与培训战略 · Content Team / LMS","brand":"价值主张","brandDesc":"声音带来力量\n连接技术创新与用户价值的桥梁","outcomeLabel":"项目成效","outcomeVal":"132 堂／4,467 人次；7→3 周","statusLabel":"项目状态","statusVal":"已完成","built":"Key Competencies","builtVal":"New Product Launch, Enablement Planning, Cross-functional Leadership, Market Analysis","quote":"培养管理者，而不只是执行者。"}}},"pgp_retail":{"zh":{"nav":{"back":"返回作品集","overview":"專案背景","details":"職能模型","outcomes":"關鍵產出"},"sidebar":{"insight":{"title":"策略洞察：AI 時代的領導力再定義","text":"本計畫的核心邏輯在 AI 時代更顯珍貴。當 AI 能夠處理數據分析與流程執行時，「在模糊中定義方向」、「凝聚團隊共識」與「非認知技能 (Non-cognitive skills)」——如韌性、同理心與策略判斷，正是 2026 年企業最稀缺的資產。"},"created":"Program Lead","project":"Project Info","role":"Role","roleVal":"Trainer (HR / Retail Training) · PGP Program Lead","scale":"規模","scaleVal":"跨品牌零售 · 店長與副店長接班 · 潛力人才發展","brand":"核心能力","brandDesc":"人才評鑑 · 接班規劃 · 領導力發展 · ORID","outcomeLabel":"專案成效","outcomeVal":"PGP talent assessment and succession framework","built":"Key Methods","builtVal":"ORID 焦點討論法, Experiential Learning, Assessment Center","quote":"Empowering frontline staff to become strategic leaders.","quoteDesc":"致力於將培訓轉化為可衡量的商業影響力。","periodVal":"2015 – 2018","statusVal":"","coreTags":["人才評鑑","接班規劃","領導力發展","ORID"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Background","details":"Competencies","outcomes":"Outcomes"},"sidebar":{"insight":{"title":"Strategic Reflection: Redefining Leadership in the AI Era","text":"The core logic of this program is even more precious in the AI era. When AI can handle data analysis and process execution, 'Defining direction amidst ambiguity', 'Building team consensus', and 'Non-cognitive skills'—such as resilience, empathy, and strategic judgment—are precisely the scarcest assets for enterprises in 2026."},"created":"Program Lead","project":"Project Info","role":"Role","roleVal":"Trainer (HR / Retail Training) · PGP Program Lead","scale":"Target","scaleVal":"Cross-brand Retail · Store Leadership Succession · High-Potential Talent","brand":"Key Competencies","brandDesc":"Talent Assessment · Succession Planning · Leadership Development · ORID","outcomeLabel":"Outcome","outcomeVal":"PGP talent assessment and succession framework","statusLabel":"Status","statusVal":"","built":"Key Methods","builtVal":"ORID, Experiential Learning, Assessment Center","quote":"Empowering frontline staff to become strategic leaders.","quoteDesc":"Turning training into measurable business impact.","periodVal":"2015 – 2018","coreTags":["TalentAssessment","SuccessionPlanning","LeadershipDevelopment","ORID"]}},"cn":{"nav":{"back":"返回作品集","overview":"专案背景","details":"职能模型","outcomes":"关键产出"},"sidebar":{"insight":{"title":"策略洞察：AI 时代的领导力再定义","text":"本计划的核心逻辑在 AI 时代更显珍贵。当 AI 能够处理数据分析与流程执行时，「在模糊中定义方向」、「凝聚团队共识」与「非认知技能 (Non-cognitive skills)」——如韧性、同理心与策略判断，正是 2026 年企业最稀缺的资产。"},"created":"Program Lead","project":"Project Info","role":"Role","roleVal":"Trainer (HR / Retail Training) · PGP Program Lead","scale":"规模","scaleVal":"跨品牌零售 · 店长与副店长接班 · 潜力人才发展","brand":"核心能力","brandDesc":"人才评估 · 接班规划 · 领导力发展 · ORID","outcomeLabel":"专案成效","outcomeVal":"PGP talent assessment and succession framework","statusLabel":"专案状态","statusVal":"","built":"Key Methods","builtVal":"ORID 焦点讨论法, Experiential Learning, Assessment Center","quote":"Empowering frontline staff to become strategic leaders.","quoteDesc":"致力于将培训转化为可衡量的商业影响力。","periodVal":"2015 – 2018","coreTags":["人才评估","接班规划","领导力发展","ORID"]}}},"apac_leadership":{"zh":{"nav":{"back":"返回作品集","overview":"計畫定位","details":"核心能力","demo":"發展流程"},"sidebar":{"insight":{"title":"策略洞察：跨越文化的領導力韌性","text":"「在亞太區，領導力不只是管理，更是一場『文化譯碼』。此計畫的核心在於協助高層在不同市場的期待間，找尋共同的價值語言。透過 70-20-10 的架構，我將抽象的人格特質轉化為可習得的系統化能力。這展現了我設計『學習生態系』的能力：不只是辦課程，而是建立一套能讓人在不同國境下，依然能產出穩定績效的亞太人才體系。」"},"created":"Created By","jobTitle":"Training Manager, Greater China","project":"Project Info","role":"Role","roleVal":"Greater China Sales Training Manager · HR 協作","scale":"規模","scaleVal":"亞太區 · 跨市場主管 · 跨文化團隊","brand":"核心能力","brandDesc":"文化解碼 · 信任建立 · 跨文化領導 · 人才發展","outcomeLabel":"專案成效","outcomeVal":"","statusLabel":"專案狀態","statusVal":"","built":"Key Competencies","builtVal":"Regional Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"Leading beyond boundaries.\n能在差異中建立共識，在複雜中穩定前行的領導力，是亞太市場的核心競爭力。","coreTags":["文化解碼","信任建立","跨文化領導","人才發展"],"periodVal":"2022–2023"}},"en":{"nav":{"back":"Back to Portfolio","overview":"Positioning","details":"Competencies","demo":"Development"},"sidebar":{"insight":{"title":"Strategic Reflection: Cross-Cultural Leadership Resilience","text":"'In APAC, leadership is not just management, but \"cultural decoding.\" The core of this program is to help senior leaders find a common value language amidst different market expectations. Through the 70-20-10 framework, I transformed abstract personality traits into learnable, systematic capabilities. This demonstrates my ability to design \"learning ecosystems\": not just running courses, but building an APAC talent system that delivers stable performance across borders.'"},"created":"Created By","jobTitle":"Training Manager, Greater China","project":"Project Info","role":"Role","roleVal":"Greater China Sales Training Manager · HR Collaboration","scale":"Scale","scaleVal":"APAC · Cross-Market Leaders · Multicultural Teams","brand":"Key Competencies","brandDesc":"CulturalDecoding · TrustBuilding · CrossCulturalLeadership · TalentDevelopment","outcomeLabel":"Outcome","outcomeVal":"","statusLabel":"Status","statusVal":"","built":"Key Competencies","builtVal":"Regional Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"Leading beyond boundaries.","coreTags":["CulturalDecoding","TrustBuilding","CrossCulturalLeadership","TalentDevelopment"],"periodVal":"2022–2023"}},"cn":{"nav":{"back":"返回作品集","overview":"项目定位","details":"核心能力","demo":"发展流程"},"sidebar":{"insight":{"title":"策略洞察：跨越文化的领导力韧性","text":"“在亚太区，领导力不只是管理，更是一场‘文化译码’。此计划的核心在于协助高层在不同市场的期待间，找寻共同的价值语言。透过 70-20-10 的架构，我将抽象的人格特质转化为可习得的系统化能力。这展现了我设计‘学习生态系’的能力：不只是办课程，而是建立一套能让人在不同国境下，依然能产出稳定绩效的亚太人才体系。”"},"created":"Created By","jobTitle":"Training Manager, Greater China","project":"Project Info","role":"Role","roleVal":"Greater China Sales Training Manager · HR 协作","scale":"规模","scaleVal":"亚太区 · 跨市场主管 · 跨文化团队","brand":"核心能力","brandDesc":"文化解码 · 信任建立 · 跨文化领导 · 人才发展","outcomeLabel":"项目成效","outcomeVal":"","statusLabel":"项目状态","statusVal":"","built":"Key Competencies","builtVal":"Regional Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"Leading beyond boundaries.\n能在差异中建立共识，在复杂中稳定前行的领导力，是亚太市场的核心竞争力。","coreTags":["文化解码","信任建立","跨文化领导","人才发展"],"periodVal":"2022–2023"}}},"ems_retail":{"zh":{"nav":{"back":"返回作品集","overview":"專案背景","details":"效益對比","demo":"雲端戰情室","sdgs":"永續目標"},"sidebar":{"insight":{"title":"策略洞察：數位轉型中的人本思維","text":"「EMS 的價值，不在於裝了多少感測器，而是在於如何將能耗數據轉化為營運韌性。透過零資本支出 (Zero-CapEx) 的商業模式創新，降低企業轉型的阻力，走向『綠色數位雙軸轉型 (Twin Transformation)』。這證明我具備技術整合與商業模式設計的雙重能力，能站在經營者的視角，將 ESG 從財務負擔轉化為競爭優勢。」"},"created":"Created By","jobTitle":"Strategic Program Manager","project":"Project Info","role":"Role","roleVal":"Project Manager / 商務開發","scale":"規模","scaleVal":"某連鎖電器銷售通路","brand":"核心能力","brandDesc":"#商務開發 #專案管理 #EMS #ESCO #PoC #AI 工作流 #數據分析 #ESG","outcomeLabel":"專案成效","outcomeVal":"現場勘查與數據蒐集完成","statusLabel":"專案狀態","statusVal":"","built":"Key Competencies","builtVal":"AIoT Integration, ESG Strategy, Digital Transformation, SaaS Product Management","quote":"Making energy visible.\n讓能源看得見。","periodVal":"2025–至今","coreTags":["商務開發","專案管理","EMS","ESCO","PoC","AI 工作流","數據分析","ESG"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Overview","details":"Comparison","demo":"Dashboard","sdgs":"SDGs"},"sidebar":{"insight":{"title":"Strategic Reflection: Human-Centric Digital Transformation","text":"'The value of an EMS lies not in how many sensors are installed, but in how energy consumption data is transformed into operational resilience. Through Zero-CapEx business model innovation, it lowers the barriers to corporate transformation toward the \"Twin Transformation\" of green and digital. This demonstrates my dual capability in technical integration and business model design, allowing me to view ESG from a leader's perspective and turn it from a financial burden into a competitive advantage.'"},"created":"Created By","jobTitle":"Strategic Program Manager","project":"Project Info","role":"Role","roleVal":"Project Manager / Business Development","scale":"Scale","scaleVal":"A chain electronics retailer","brand":"Key Competencies","brandDesc":"#Business Development #Project Management #EMS #ESCO #PoC #AI Workflow #Data Analytics #ESG","outcomeLabel":"Outcome","outcomeVal":"Site surveys and data collection complete","statusLabel":"Status","statusVal":"","built":"Key Competencies","builtVal":"AIoT Integration, ESG Strategy, Digital Transformation, SaaS Product Management","quote":"Making energy visible.","periodVal":"2025–Present","coreTags":["Business Development","Project Management","EMS","ESCO","PoC","AI Workflow","Data Analytics","ESG"]}},"cn":{"nav":{"back":"返回作品集","overview":"专案背景","details":"效益对比","demo":"云端战情室","sdgs":"永续目标"},"sidebar":{"insight":{"title":"策略洞察：数位转型中的人本思维","text":"「EMS 的价值，不在于装了多少感测器，而是在于如何将能耗数据转化为营运韧性。透过零资本支出 (Zero-CapEx) 的商业模式创新，降低企业转型的阻力，走向『绿色数位双轴转型 (Twin Transformation)』。这证明我具备技术整合与商业模式设计的双重能力，能站在经营者的视角，将 ESG 从财务负担转化为竞争优势。」"},"created":"Created By","jobTitle":"Strategic Program Manager","project":"Project Info","role":"Role","roleVal":"Project Manager / 商务开发","scale":"规模","scaleVal":"某连锁电器销售渠道","brand":"核心能力","brandDesc":"#商务开发 #项目管理 #EMS #ESCO #PoC #AI 工作流 #数据分析 #ESG","outcomeLabel":"项目成效","outcomeVal":"现场勘查与数据搜集完成","statusLabel":"项目状态","statusVal":"","built":"Key Competencies","builtVal":"AIoT Integration, ESG Strategy, Digital Transformation, SaaS Product Management","quote":"Making energy visible.\n让能源看得见。","periodVal":"2025–至今","coreTags":["商务开发","项目管理","EMS","ESCO","PoC","AI 工作流","数据分析","ESG"]}}},"fossil_q":{"zh":{"nav":{"back":"返回作品集","overview":"專案概要","matrix":"品牌矩陣","demo":"互動體驗"},"sidebar":{"insight":{"title":"策略洞察：在時尚中看見科技的溫度","text":"「科技不應是冷冰冰的規格。在 FOSSIL 的 GTM 專案中，我的戰略核心是『降維與轉譯』：將複雜的 Wear OS 系統轉化為時尚配戴的延伸。我成功將前線人員對科技的恐懼轉化為銷售的動力，這不僅在首年達成 6% 的市佔目標，更體現了我處理『跨界創新』中人文因素（變革管理）的專業深度。當我們能為科技注入溫度，商業價值與品牌忠誠度也隨之而來。」"},"created":"Created By","jobTitle":"Sr.Trainer","project":"Project Info","role":"Role","roleVal":"Trainer (HR / Retail Training) · 上市培訓","scale":"規模","scaleVal":"台灣門市與批發通路 · 亞太 TTT","brand":"核心能力","brandDesc":"新品上市 · 銷售賦能 · 產品價值轉譯 · TTT · 售後支援","outcomeLabel":"專案成效","outcomeVal":"","statusLabel":"專案狀態","statusVal":"","built":"Key Competencies","builtVal":"Business Modeling, Ecosystem Strategy, Strategic Partnerships","quote":"Bringing warmth to wearable technology.\n將溫度的智慧帶入生活。","coreTags":["新品上市","銷售賦能","產品價值轉譯","TTT","售後支援"],"periodVal":"2016–2018"}},"en":{"nav":{"back":"Back to Portfolio","overview":"Overview","matrix":"Brand Matrix","demo":"Live Demo"},"sidebar":{"insight":{"title":"Strategic Reflection: Seeing Warmth in Tech-Fashion","text":"'Technology should not be cold specs. In Fossil Group’s GTM project, my strategic core was \"Dimension Reduction and Translation\": converting the complex Wear OS system into an extension of fashion wear. I successfully transformed frontline fear of technology into sales motivation, which not only achieved a 6% market share goal in the first year but also reflected my professional depth in handling human factors (Change Management) in cross-border innovation. When we inject warmth into technology, business value and brand loyalty follow.'"},"created":"Created By","jobTitle":"Sr.Trainer","project":"Project Info","role":"Role","roleVal":"Trainer (HR / Retail Training) · Launch Training","scale":"Scale","scaleVal":"Taiwan Retail & Wholesale · APAC TTT","brand":"Key Competencies","brandDesc":"GTM · SalesEnablement · ProductValueTranslation · TTT · AfterSalesSupport","outcomeLabel":"Outcome","outcomeVal":"","statusLabel":"Status","statusVal":"","built":"Key Competencies","builtVal":"Business Modeling, Ecosystem Strategy, Strategic Partnerships","quote":"Bringing warmth to wearable technology.","coreTags":["GTM","SalesEnablement","ProductValueTranslation","TTT","AfterSalesSupport"],"periodVal":"2016–2018"}},"cn":{"nav":{"back":"返回作品集","overview":"项目概要","matrix":"品牌矩阵","demo":"互动体验"},"sidebar":{"insight":{"title":"策略洞察：在时尚中看见科技的温度","text":"「科技不应是冷冰冰的规格。在 FOSSIL 的 GTM 项目中，我的战略核心是『降维与转译』：将复杂的 Wear OS 系统转化为时尚配戴的延伸。我成功将前线人员对科技的恐惧转化为销售的动力，这不仅在首年达成 6% 的市占目标，更体现了我处理『跨界创新』中人文因素 (变革管理) 的专业深度。当我们能为科技注入温度，商业价值与品牌忠诚度也随之而来。」"},"created":"Created By","jobTitle":"Sr.Trainer","project":"Project Info","role":"Role","roleVal":"Trainer (HR / Retail Training) · 上市培训","scale":"规模","scaleVal":"台湾门店与批发渠道 · 亚太 TTT","brand":"核心能力","brandDesc":"新品上市 · 销售赋能 · 产品价值转译 · TTT · 售后支持","outcomeLabel":"项目成效","outcomeVal":"","statusLabel":"项目状态","statusVal":"","built":"Key Competencies","builtVal":"Business Modeling, Ecosystem Strategy, Strategic Partnerships","quote":"Bringing warmth to wearable technology.\n将温度的智慧带入生活。","coreTags":["新品上市","销售赋能","产品价值转译","TTT","售后支持"],"periodVal":"2016–2018"}}},"foundation":{"zh":{"nav":{"back":"返回作品集","overview":"專案背景","framework":"活動內容","impact":"社會影響"},"sidebar":{"insight":{"title":"公益與服務的連結","text":"讓公益不只是捐款，而是員工練習同理心、建立連結的機會。"},"created":"Created By","jobTitle":"Sr.Trainer","project":"Project Info","role":"Role","roleVal":"公益專案負責人","scale":"規模","scaleVal":"台灣 · 公益與員工關係","brand":"核心能力","brandDesc":"企業社會責任 · 員工參與 · 資源整合 · 人才培育 · 專案管理","outcomeLabel":"專案成效","outcomeVal":"","statusLabel":"專案狀態","statusVal":"","built":"Key Competencies","builtVal":"Talent Strategy, Change Management, DEI & ESG, Empathy Training","quote":"讓公益不只是捐款，而是員工練習同理心、建立連結的機會。","periodVal":"2015–2018","coreTags":["企業社會責任","員工參與","資源整合","人才培育","專案管理"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Context","framework":"Activities","impact":"Impact"},"sidebar":{"insight":{"title":"Connecting Social Impact & Service","text":"Make giving more than a donation: an opportunity for employees to practice empathy and build connections."},"created":"Created By","jobTitle":"Sr.Trainer","project":"Project Info","role":"Role","roleVal":"Foundation Project Lead","scale":"Scale","scaleVal":"Taiwan · CSR & Employee Relations","brand":"Core Competencies","brandDesc":"CSR · Employee Engagement · Resource Mobilization · Talent Development · Project Management","outcomeLabel":"Outcome","outcomeVal":"","statusLabel":"Status","statusVal":"","built":"Key Competencies","builtVal":"Talent Strategy, Change Management, DEI & ESG, Empathy Training","quote":"Make giving more than a donation: an opportunity for employees to practice empathy and build connections.","periodVal":"2015–2018","coreTags":["CSR","Employee Engagement","Resource Mobilization","Talent Development","Project Management"]}},"cn":{"nav":{"back":"返回作品集","overview":"项目背景","framework":"活动内容","impact":"社会影响"},"sidebar":{"insight":{"title":"公益与服务的联系","text":"让公益不只是捐款，而是员工练习同理心、建立联系的机会。"},"created":"Created By","jobTitle":"Sr.Trainer","project":"Project Info","role":"Role","roleVal":"公益项目负责人","scale":"规模","scaleVal":"台湾 · 公益与员工关系","brand":"核心能力","brandDesc":"企业社会责任 · 员工参与 · 资源整合 · 人才培育 · 项目管理","outcomeLabel":"项目成效","outcomeVal":"","statusLabel":"项目状态","statusVal":"","built":"Key Competencies","builtVal":"Talent Strategy, Change Management, DEI & ESG, Empathy Training","quote":"让公益不只是捐款，而是员工练习同理心、建立联系的机会。","periodVal":"2015–2018","coreTags":["企业社会责任","员工参与","资源整合","人才培育","项目管理"]}}},"gcp_learner":{"zh":{"nav":{"back":"返回作品集","overview":"起心動念","details":"效能對比","demo":"實機展示"},"sidebar":{"insight":{"title":"策略洞察：從「執行者」到「指揮者」","text":"「此專案實踐了 OpenAI 報告中提到的『尖端工作者』模式——透過 AI 將產出速度提升，並縮小意圖與執行間的差距。在 Vibe Coding 時代，人類的角色正從『動手做 (Doing)』轉換為『指揮工作 (Directing)』。這證明了我具備擔任架構師的能力，能精準指揮 AI 代理人 (Agents) 執行複雜任務，將個人的技術效能放大 3 倍以上。」"},"created":"Created By","jobTitle":"Strategic Program Manager","project":"專案資訊","role":"角色","roleVal":"產品開發者","scale":"規模","scaleVal":"AI 學習軟體","brand":"核心能力","brandDesc":"AI 導入 · 產品開發 · 知識管理 · 數位學習 · 專案管理","outcomeLabel":"專案成效","outcomeVal":"","statusLabel":"專案狀態","statusVal":"","built":"核心技術","builtVal":"Gemini API, React, Tailwind, Vibe Coding, Prompt Engineering","quote":"If you can't find a way, create one.","quoteDesc":"熱衷於運用前瞻技術，為傳統難題尋找創新突破。","periodVal":"2025–2026","coreTags":["AI 導入","產品開發","知識管理","數位學習","專案管理"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Origin","details":"Efficiency","demo":"Live Demo"},"sidebar":{"insight":{"title":"Strategic Reflection: From 'Doer' to 'Director'","text":"'This project implements the \"Frontier Worker\" model mentioned in OpenAI reports – using AI to accelerate output and narrow the gap between intent and execution. In the era of Vibe Coding, the human role is shifting from \"Doing\" to \"Directing.\" This demonstrates my ability as an architect to precisely direct AI agents for complex tasks, amplifying personal technical efficiency by 3x or more.'"},"created":"Created By","jobTitle":"Strategic Program Manager","project":"Project Info","role":"Role","roleVal":"Product Developer","scale":"Scale","scaleVal":"AI Learning Software","brand":"Core Competencies","brandDesc":"AI Adoption · Product Development · Knowledge Management · Digital Learning · Project Management","outcomeLabel":"Outcome","outcomeVal":"","statusLabel":"Status","statusVal":"","built":"Key Tech","builtVal":"Gemini API, React, Tailwind, Vibe Coding, Prompt Engineering","quote":"If you can't find a way, create one.","quoteDesc":"Passionate about using emerging tech to solve legacy challenges.","periodVal":"2025–2026","coreTags":["AI Adoption","Product Development","Knowledge Management","Digital Learning","Project Management"]}},"cn":{"nav":{"back":"返回作品集","overview":"起心动念","details":"效能对比","demo":"实机展示"},"sidebar":{"insight":{"title":"策略洞察：从「执行者」到「指挥者」","text":"「此项目实践了 OpenAI 报告中提到的『尖端工作者』模式——通过 AI 将产出速度提升，并缩小意圖與执行间的差距。在 Vibe Coding 时代，人类的角色正從『动手做 (Doing)』转变为『指挥工作 (Directing)』。这证明了我具备担任架构师的能力，能精准指挥 AI 代理人 (Agents) 执行复杂任务，将个人的技术效能放大 3 倍以上。」"},"created":"Created By","jobTitle":"Strategic Program Manager","project":"项目信息","role":"角色","roleVal":"产品开发者","scale":"规模","scaleVal":"AI 学习软件","brand":"核心能力","brandDesc":"AI 导入 · 产品开发 · 知识管理 · 数字学习 · 项目管理","outcomeLabel":"项目成效","outcomeVal":"","statusLabel":"项目状态","statusVal":"","built":"核心技术","builtVal":"Gemini API, React, Tailwind, Vibe Coding, Prompt Engineering","quote":"If you can't find a way, create one.","quoteDesc":"热衷于运用前瞻技术，为传统难题寻找创新突破。","periodVal":"2025–2026","coreTags":["AI 导入","产品开发","知识管理","数字学习","项目管理"]}}},"learn_with_galaxy":{"zh":{"nav":{"back":"返回作品集","overview":"專案理念","courses":"課程內容","join":"如何參加"},"sidebar":{"insight":{"title":"策略洞察：賦能即行銷","text":"「真正的教育應當是無感的。三星學園（Samsung Academy）的核心戰略是將『學習』轉化為一種『特權體驗』。透過遊戲化設計與分級課程，我成功將複雜的科技規格降維成生活中的美好瞬間。從 17% 到 47% 的市佔增長，背後是我對零售生態系（Retail Ecosystem）的深度佈局：當消費者從『會用』轉轉向『熱愛』，品牌忠誠度便產生了質變。這展現了我設計大規模消費者培訓架構並驅動商業轉化的能力。」"},"created":"Created By","project":"Project Info","role":"Role","roleVal":"三星學園專案負責人","scale":"規模","scaleVal":"全台消費者教育 · Galaxy S / Note","brand":"核心能力","brandDesc":"#消費者教育 #情境教學 #產品體驗 #價值溝通","outcomeLabel":"專案成效","outcomeVal":"市佔率 17% → 47%","built":"Key Competencies","builtVal":"Skills-Based Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"If you can't find a way, create one.","quoteDesc":"創造極致體驗，讓科技不再是門檻，而是生活的助力。","coreTags":["消費者教育","情境教學","產品體驗","價值溝通"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Concept","courses":"Courses","join":"Join"},"sidebar":{"insight":{"title":"Strategic Reflection: Enablement as Marketing","text":"'True education should be frictionless. The core strategy of Samsung Academy was to transform \"learning\" into a \"privileged experience.\" Through gamification and tiered curriculum, I successfully simplified complex tech specs into beautiful life moments. The market share growth from 17% to 47% was driven by my strategic layout of the Retail Ecosystem: when consumers shift from \"knowing how\" to \"loving it,\" brand loyalty undergoes a qualitative change. This demonstrates my ability to design large-scale consumer training frameworks and drive commercial transformation.'"},"created":"Created By","project":"Project Info","role":"Role","roleVal":"Samsung Academy Program Lead","scale":"Scale","scaleVal":"Taiwan consumer education · Galaxy S / Note","brand":"Key Competencies","brandDesc":"#Consumer Education #Scenario-Based Learning #Product Experience #Value Communication","outcomeLabel":"Outcome","outcomeVal":"Market Share 17% → 47%","built":"Key Competencies","builtVal":"Skills-Based Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"If you can't find a way, create one.","quoteDesc":"Creating ultimate experiences, turning technology into life's enabler.","coreTags":["Consumer Education","Scenario-Based Learning","Product Experience","Value Communication"]}},"cn":{"nav":{"back":"返回作品集","overview":"专案理念","courses":"课程内容","join":"如何参加"},"sidebar":{"insight":{"title":"策略洞察：赋能即营销","text":"「真正的教育应当是无感的。三星学园 (Samsung Academy) 的核心战略是将『学习』转化为一种『特權体验』。通过游戏化设计与分级课程，我成功将复杂的科技规格降维成生活中的美好瞬间。从 17% 到 47% 的市占增长，背后是我对零售生态系 (Retail Ecosystem) 的深度布局：当消费者从『会用』转向『热爱』，品牌忠诚度便产生了质变。这展现了我设计大规模消费者培训架构并驱动商业转化的能力。」"},"created":"Created By","project":"Project Info","role":"Role","roleVal":"三星学园项目负责人","scale":"規模","scaleVal":"全台消费者教育 · Galaxy S / Note","brand":"核心能力","brandDesc":"#消费者教育 #情境教学 #产品体验 #价值沟通","outcomeLabel":"项目成效","outcomeVal":"市占率 17% → 47%","built":"Key Competencies","builtVal":"Skills-Based Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"If you can't find a way, create one.","quoteDesc":"创造极致体验，让科技不再是门槛，而是生活的助力。","coreTags":["消费者教育","情境教学","产品体验","价值沟通"]}}},"resume_creation":{"zh":{"nav":{"back":"返回作品集","overview":"起心動念","problem":"問題與挑戰","approach":"執行策略","demo":"互動體驗","download":"下載履歷"},"sidebar":{"insight":{"title":"策略反思","text":"「這個專案證明了：未來的競爭力不在於你會寫多少行程式碼，而在於你能否精準定義問題，並指揮 AI 解決問題。我從『執行者』轉型為『指揮者』，將生產力放大了 10 倍。」"},"created":"建立者","jobTitle":"Personal Brand Architect","project":"專案資訊","role":"角色","roleVal":"講師","scale":"規模","scaleVal":"大學生 · 作品集實作","brand":"核心能力","brandDesc":"#教育訓練 #Vibe Coding #AI 協作 #教學設計 #雲端部署","outcomeLabel":"專案成效","outcomeVal":"","statusLabel":"專案狀態","statusVal":"","built":"核心技術","builtVal":"Antigravity, React, Tailwind, Vibe Coding","quote":"If you can't find a way, create one.","quoteDesc":"熱衷於運用前瞻技術，為傳統難題尋找創新突破。","periodVal":"2026","coreTags":["教育訓練","Vibe Coding","AI 協作","教學設計","雲端部署"]}},"en":{"nav":{"back":"Back","overview":"Overview","problem":"Problem","approach":"Approach","demo":"Interactive","download":"Download Resume"},"sidebar":{"insight":{"title":"Strategic Reflection","text":"\"This project proves that future competitiveness isn't about code lines, but problem definition and AI orchestration. I shifted from 'Doer' to 'Director', amplifying productivity by 10x.\""},"created":"Created By","jobTitle":"Personal Brand Architect","project":"Project Info","role":"Role","roleVal":"Instructor","scale":"Scale","scaleVal":"University students · Portfolio workshop","brand":"Key Competencies","brandDesc":"#Training #Vibe Coding #AI Collaboration #Instructional Design #Cloud Deployment","outcomeLabel":"Outcome","outcomeVal":"","statusLabel":"Status","statusVal":"","built":"Key Tech","builtVal":"Antigravity, React, Tailwind, Vibe Coding","quote":"If you can't find a way, create one.","quoteDesc":"Passionate about using emerging tech to solve legacy challenges.","periodVal":"2026","coreTags":["Training","Vibe Coding","AI Collaboration","Instructional Design","Cloud Deployment"]}},"cn":{"nav":{"back":"返回作品集","overview":"起心动念","problem":"问题与挑战","approach":"执行策略","demo":"互动体验","download":"下载简历"},"sidebar":{"insight":{"title":"策略反思","text":"「这个专案证明了：未来的竞争力不在于你会写多少行程式码，而在于你能否精准定义问题，并指挥 AI 解决问题。我从『执行者』转型为『指挥者』，将生产力放大了 10 倍。」"},"created":"建立者","jobTitle":"Personal Brand Architect","project":"项目信息","role":"角色","roleVal":"讲师","scale":"规模","scaleVal":"大学生 · 作品集实作","brand":"核心能力","brandDesc":"#教育训练 #Vibe Coding #AI 协作 #教学设计 #云端部署","outcomeLabel":"项目成效","outcomeVal":"","statusLabel":"项目状态","statusVal":"","built":"核心技术","builtVal":"Antigravity, React, Tailwind, Vibe Coding","quote":"If you can't find a way, create one.","quoteDesc":"热衷于运用前瞻技术，为传统难题寻找创新突破。","periodVal":"2026","coreTags":["教育训练","Vibe Coding","AI 协作","教学设计","云端部署"]}}},"sss_master_trainer":{"zh":{"nav":{"back":"返回作品集","overview":"制度概要","details":"新品培訓","rewards":"成果"},"sidebar":{"created":"Created By","project":"Project Info","role":"Role","roleVal":"Training Supervisor · Country Master Trainer","scale":"規模","scaleVal":"全台通路 · 產品認證 · Retail LMS / TTT","brand":"核心能力","brandDesc":"認證制度設計 · 銷售賦能 · 種子講師培育（TTT） · 數位學習","outcomeLabel":"專案成效","outcomeVal":"全台通路產品認證與首個零售 E-learning","statusLabel":"專案狀態","statusVal":"","built":"Key Competencies","builtVal":"Certification · Sales Enablement · Digital Learning","techVal":"Skills-Based Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"If you can't find a way, create one.","quoteDesc":"建立標準，不僅是規範，更是賦能。","periodVal":"2011 – 2013","coreTags":["認證制度設計","銷售賦能","TTT","數位學習"]}},"en":{"nav":{"back":"Back to Portfolio","overview":"Overview","details":"Training","rewards":"Outcomes"},"sidebar":{"created":"Created By","project":"Project Info","role":"Role","roleVal":"Training Supervisor · Country Master Trainer","scale":"Scale","scaleVal":"Taiwan Retail Channels · Product Certification · Retail LMS / TTT","brand":"Key Competencies","brandDesc":"Certification Design · Sales Enablement · Train-the-Trainer · Digital Learning","outcomeLabel":"Outcome","outcomeVal":"Nationwide retail product certification and first retail e-learning","statusLabel":"Status","statusVal":"","built":"Key Competencies","builtVal":"Certification · Sales Enablement · Digital Learning","techVal":"Skills-Based Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"If you can't find a way, create one.","periodVal":"2011 – 2013","coreTags":["CertificationDesign","SalesEnablement","TTT","DigitalLearning"]}},"cn":{"nav":{"back":"返回作品集","overview":"制度概要","details":"新品培训","rewards":"成果"},"sidebar":{"created":"Created By","project":"Project Info","role":"Role","roleVal":"Training Supervisor · Country Master Trainer","scale":"規模","scaleVal":"全台渠道 · 产品认证 · Retail LMS / TTT","brand":"核心能力","brandDesc":"认证制度设计 · 销售赋能 · 种子讲师培养（TTT） · 数字学习","outcomeLabel":"项目成效","outcomeVal":"全台渠道产品认证与首个零售 E-learning","statusLabel":"项目状态","statusVal":"","built":"Key Competencies","builtVal":"Certification · Sales Enablement · Digital Learning","techVal":"Skills-Based Talent Strategy, Human-Centric Change Management, Learning Ecosystem Design","quote":"If you can't find a way, create one.","quoteDesc":"建立标准，不仅是规范，更是赋能。","periodVal":"2011 – 2013","coreTags":["认证制度设计","销售赋能","TTT","数字学习"]}}},"esp32_panel":{"zh":{"nav":{},"sidebar":{"roleVal":"產品開發者","periodVal":"2025–2026","scaleVal":"能源管理 · 智慧家庭 · 照護場域","brand":"核心能力","brandDesc":"#產品開發 #AI 協作 #IoT #Home Assistant #UI/UX #權限管理 #商業化","coreTags":["產品開發","AI 協作","IoT","Home Assistant","UI/UX","權限管理","商業化"]}},"en":{"nav":{},"sidebar":{"roleVal":"Product Developer","periodVal":"2025–2026","scaleVal":"Energy Management · Smart Home · Care","brand":"Core Competencies","brandDesc":"#Product Development #AI Collaboration #IoT #Home Assistant #UI/UX #Access Control #Commercialization","coreTags":["Product Development","AI Collaboration","IoT","Home Assistant","UI/UX","Access Control","Commercialization"]}},"cn":{"nav":{},"sidebar":{"roleVal":"产品开发者","periodVal":"2025–2026","scaleVal":"能源管理 · 智能家居 · 照护场域","brand":"核心能力","brandDesc":"#产品开发 #AI 协作 #IoT #Home Assistant #UI/UX #权限管理 #商业化","coreTags":["产品开发","AI 协作","IoT","Home Assistant","UI/UX","权限管理","商业化"]}}},"anan":{"zh":{"nav":{},"sidebar":{"roleVal":"產品開發者","periodVal":"2026","scaleVal":"研討會 · 會議 · macOS","brand":"核心能力","brandDesc":"#產品開發 #語音辨識 #AI 工作流 #UI/UX #知識管理 #系統整合","coreTags":["產品開發","語音辨識","AI 工作流","UI/UX","知識管理","系統整合"]}},"en":{"nav":{},"sidebar":{"roleVal":"Product Developer","periodVal":"2026","scaleVal":"Seminars · Meetings · macOS","brand":"Key Competencies","brandDesc":"#ProductDevelopment #SpeechRecognition #AIWorkflow #UI/UX #KnowledgeManagement #SystemIntegration","coreTags":["ProductDevelopment","SpeechRecognition","AIWorkflow","UI/UX","KnowledgeManagement","SystemIntegration"]}},"cn":{"nav":{},"sidebar":{"roleVal":"产品开发者","periodVal":"2026","scaleVal":"研讨会 · 会议 · macOS","brand":"核心能力","brandDesc":"#产品开发 #语音识别 #AI 工作流 #UI/UX #知识管理 #系统整合","coreTags":["产品开发","语音识别","AI 工作流","UI/UX","知识管理","系统整合"]}}}};
var SSS_ROLES = {"zh": {"Telecom Training": {"subjects": ["策略佈局", "培訓傳導", "課程設計", "營運管理", "產品知識", "銷售技巧"], "values": [75, 98, 95, 65, 90, 70], "courses": [{"name": "TTT：旗艦新機轉訓技巧", "type": "Workshop", "tag": "Core"}, {"name": "深度技術：核心功能底層邏輯", "type": "Online", "tag": "Core"}, {"name": "競品比較：規格參數深度解析", "type": "Online", "tag": "Elective"}, {"name": "教案開發：體驗區動線設計", "type": "Workshop", "tag": "Core"}]}, "Purchasing": {"subjects": ["策略佈局", "採購談判", "市場洞察", "營運管理", "產品知識", "銷售技巧"], "values": [80, 95, 85, 90, 70, 60], "courses": [{"name": "戰略採購：季度總量談判", "type": "Workshop", "tag": "Core"}, {"name": "庫存週轉與滯銷品處理", "type": "Online", "tag": "Core"}, {"name": "供應鏈管理基礎", "type": "Online", "tag": "Elective"}, {"name": "競品採購策略分析", "type": "Workshop", "tag": "Core"}]}, "General Manager": {"subjects": ["策略佈局", "採購談判", "市場洞察", "營運管理", "產品知識", "銷售技巧"], "values": [95, 80, 90, 85, 60, 50], "courses": [{"name": "年度旗艦上市策略佈局", "type": "Workshop", "tag": "Core"}, {"name": "高階機種市場趨勢洞察", "type": "Online", "tag": "Core"}, {"name": "通路配貨與庫存週轉策略", "type": "Workshop", "tag": "Elective"}, {"name": "VIP 客戶經營與體驗行銷", "type": "Video", "tag": "Core"}]}, "Store Manager": {"subjects": ["策略佈局", "採購談判", "市場洞察", "營運管理", "產品知識", "銷售技巧"], "values": [60, 55, 75, 95, 85, 90], "courses": [{"name": "門市預購目標拆解與執行", "type": "Online", "tag": "Core"}, {"name": "展示機陳列規範與維護", "type": "Video", "tag": "Core"}, {"name": "店內人員新機考核管理", "type": "Workshop", "tag": "Core"}, {"name": "上市首週客訴預防與處理", "type": "Online", "tag": "Elective"}]}, "Senior Sales": {"subjects": ["策略佈局", "採購談判", "市場洞察", "營運管理", "產品知識", "銷售技巧"], "values": [30, 40, 60, 50, 95, 98], "courses": [{"name": "情境沉浸式演練", "type": "Workshop", "tag": "Core"}, {"name": "話術攻防：競品用戶轉機引導", "type": "Online", "tag": "Core"}, {"name": "舊換新 (Trade-in) 推廣技巧", "type": "Video", "tag": "Core"}, {"name": "生態圈配件連帶銷售 (Cross-sell)", "type": "Online", "tag": "Elective"}]}, "Newcomer": {"subjects": ["策略佈局", "採購談判", "市場洞察", "營運管理", "產品知識", "銷售技巧"], "values": [10, 15, 20, 25, 50, 45], "courses": [{"name": "新機基礎規格詳解", "type": "Online", "tag": "Core"}, {"name": "上市優惠與預購方案說明", "type": "Video", "tag": "Core"}, {"name": "基本資料轉移與備份操作", "type": "Workshop", "tag": "Core"}, {"name": "原廠保固與Samsung Care+ 介紹", "type": "Online", "tag": "Elective"}]}, "Samsung Sales": {"subjects": ["策略佈局", "通路協作", "產品知識", "營運管理", "談判技巧", "市場洞察"], "values": [90, 95, 98, 85, 90, 92], "courses": [{"name": "渠道經營：Sell-in 策略規劃", "type": "Workshop", "tag": "Core"}, {"name": "新品上市 Roadmap 解析", "type": "Online", "tag": "Core"}, {"name": "通路談判與衝突管理", "type": "Workshop", "tag": "Core"}, {"name": "競品動態即時監控", "type": "Online", "tag": "Elective"}]}, "Samsung TTT": {"subjects": ["策略佈局", "培訓傳導", "課程設計", "營運管理", "產品知識", "銷售技巧"], "values": [85, 100, 100, 70, 98, 85], "courses": [{"name": "進階 TTT：專家引導技巧", "type": "Workshop", "tag": "Core"}, {"name": "ID 課程設計與開發工作坊", "type": "Workshop", "tag": "Core"}, {"name": "數位賦能培訓成效評估", "type": "Online", "tag": "Core"}, {"name": "跨渠道培訓專案管理", "type": "Online", "tag": "Elective"}]}}, "en": {"Telecom Training": {"subjects": ["Strategy", "Delivery", "Design", "Operation", "Product", "Sales"], "values": [75, 98, 95, 65, 90, 70], "courses": [{"name": "TTT: Flagship Launch Training", "type": "Workshop", "tag": "Core"}, {"name": "Deep Dive: Core Feature Logic", "type": "Online", "tag": "Core"}, {"name": "Competitor Analysis: Specs Deep Dive", "type": "Online", "tag": "Elective"}, {"name": "Course Dev: Experience Zone Flow", "type": "Workshop", "tag": "Core"}]}, "Purchasing": {"subjects": ["Strategy", "Negotiation", "Insight", "Operation", "Product", "Sales"], "values": [80, 95, 85, 90, 70, 60], "courses": [{"name": "Strategic Purchasing: Quarterly Negotiation", "type": "Workshop", "tag": "Core"}, {"name": "Inventory Turnover Mgmt", "type": "Online", "tag": "Core"}, {"name": "Supply Chain Basics", "type": "Online", "tag": "Elective"}, {"name": "Competitor Purchasing Strategy", "type": "Workshop", "tag": "Core"}]}, "General Manager": {"subjects": ["Strategy", "Negotiation", "Insight", "Operation", "Product", "Sales"], "values": [95, 80, 90, 85, 60, 50], "courses": [{"name": "Annual Flagship Launch Strategy", "type": "Workshop", "tag": "Core"}, {"name": "Premium Market Trend Insight", "type": "Online", "tag": "Core"}, {"name": "Channel Allocation Strategy", "type": "Workshop", "tag": "Elective"}, {"name": "VIP CRM & Experience Marketing", "type": "Video", "tag": "Core"}]}, "Store Manager": {"subjects": ["Strategy", "Negotiation", "Insight", "Operation", "Product", "Sales"], "values": [60, 55, 75, 95, 85, 90], "courses": [{"name": "Pre-order Target Execution", "type": "Online", "tag": "Core"}, {"name": "Demo Display Maintenance", "type": "Video", "tag": "Core"}, {"name": "Staff Assessment Management", "type": "Workshop", "tag": "Core"}, {"name": "Launch Week Issue Handling", "type": "Online", "tag": "Elective"}]}, "Senior Sales": {"subjects": ["Strategy", "Negotiation", "Insight", "Operation", "Product", "Sales"], "values": [30, 40, 60, 50, 95, 98], "courses": [{"name": "Immersive Scenario Roleplay", "type": "Workshop", "tag": "Core"}, {"name": "Sales Pitch: Smart Features", "type": "Online", "tag": "Core"}, {"name": "Trade-in Promotion Skills", "type": "Video", "tag": "Core"}, {"name": "Ecosystem Cross-selling", "type": "Online", "tag": "Elective"}]}, "Newcomer": {"subjects": ["Strategy", "Negotiation", "Insight", "Operation", "Product", "Sales"], "values": [10, 15, 20, 25, 50, 45], "courses": [{"name": "New Device Specs Basics", "type": "Online", "tag": "Core"}, {"name": "Launch Offers & Pre-order", "type": "Video", "tag": "Core"}, {"name": "Data Transfer & Backup", "type": "Workshop", "tag": "Core"}, {"name": "Warranty & Samsung Care+", "type": "Online", "tag": "Elective"}]}, "Samsung Sales": {"subjects": ["Strategy", "Collaboration", "Product", "Operation", "Negotiation", "Insight"], "values": [90, 95, 98, 85, 90, 92], "courses": [{"name": "Channel Mgmt: Sell-in Strategy", "type": "Workshop", "tag": "Core"}, {"name": "New Product Roadmap", "type": "Online", "tag": "Core"}, {"name": "Channel Negotiation", "type": "Workshop", "tag": "Core"}, {"name": "Competitor Monitoring", "type": "Online", "tag": "Elective"}]}, "Samsung TTT": {"subjects": ["Strategy", "Delivery", "Design", "Operation", "Product", "Sales"], "values": [85, 100, 100, 70, 98, 85], "courses": [{"name": "Advanced TTT: Master Facilitation", "type": "Workshop", "tag": "Core"}, {"name": "ID Course Design Workshop", "type": "Workshop", "tag": "Core"}, {"name": "Data-Driven Training Eval", "type": "Online", "tag": "Core"}, {"name": "Cross-channel Project Mgmt", "type": "Online", "tag": "Elective"}]}}, "cn": {"Telecom Training": {"subjects": ["策略布局", "培训传导", "课程设计", "营运管理", "产品知识", "销售技巧"], "values": [75, 98, 95, 65, 90, 70], "courses": [{"name": "TTT：旗舰新机转训技巧", "type": "Workshop", "tag": "Core"}, {"name": "深度技术：核心功能底层逻辑", "type": "Online", "tag": "Core"}, {"name": "竞品比较：规格参数深度解析", "type": "Online", "tag": "Elective"}, {"name": "教案开发：体验区动线设计", "type": "Workshop", "tag": "Core"}]}, "Purchasing": {"subjects": ["策略布局", "采购谈判", "市场洞察", "营运管理", "产品知识", "销售技巧"], "values": [80, 95, 85, 90, 70, 60], "courses": [{"name": "战略采购：季度总量谈判", "type": "Workshop", "tag": "Core"}, {"name": "库存周转与滞销品处理", "type": "Online", "tag": "Core"}, {"name": "供应链管理基础", "type": "Online", "tag": "Elective"}, {"name": "竞品采购策略分析", "type": "Workshop", "tag": "Core"}]}, "General Manager": {"subjects": ["策略布局", "采购谈判", "市场洞察", "营运管理", "产品知识", "销售技巧"], "values": [95, 80, 90, 85, 60, 50], "courses": [{"name": "年度旗舰上市策略布局", "type": "Workshop", "tag": "Core"}, {"name": "高阶机种市场趋势洞察", "type": "Online", "tag": "Core"}, {"name": "通路配货与库存周转策略", "type": "Workshop", "tag": "Elective"}, {"name": "VIP 客户经营与体验行销", "type": "Video", "tag": "Core"}]}, "Store Manager": {"subjects": ["策略布局", "采购谈判", "市场洞察", "营运管理", "产品知识", "销售技巧"], "values": [60, 55, 75, 95, 85, 90], "courses": [{"name": "门市预购目标拆解与执行", "type": "Online", "tag": "Core"}, {"name": "展示机陈列規範与维护", "type": "Video", "tag": "Core"}, {"name": "店内人员新机考核管理", "type": "Workshop", "tag": "Core"}, {"name": "上市首周客诉预防与处理", "type": "Online", "tag": "Elective"}]}, "Senior Sales": {"subjects": ["策略布局", "采购谈判", "市场洞察", "营运管理", "产品知识", "销售技巧"], "values": [30, 40, 60, 50, 95, 98], "courses": [{"name": "情境沉浸式演练", "type": "Workshop", "tag": "Core"}, {"name": "话术攻防：竞品用户转机引导", "type": "Online", "tag": "Core"}, {"name": "旧换新 (Trade-in) 推广技巧", "type": "Video", "tag": "Core"}, {"name": "生态圈配件连带销售 (Cross-sell)", "type": "Online", "tag": "Elective"}]}, "Newcomer": {"subjects": ["策略布局", "采购谈判", "市场洞察", "营运管理", "产品知识", "销售技巧"], "values": [10, 15, 20, 25, 50, 45], "courses": [{"name": "新机基础规格详解", "type": "Online", "tag": "Core"}, {"name": "上市优惠与预购方案说明", "type": "Video", "tag": "Core"}, {"name": "基本资料转移与备份操作", "type": "Workshop", "tag": "Core"}, {"name": "原厂保固与Samsung Care+ 介绍", "type": "Online", "tag": "Elective"}]}, "Samsung Sales": {"subjects": ["策略布局", "通路协作", "产品知识", "营运管理", "谈判技巧", "市场洞察"], "values": [90, 95, 98, 85, 90, 92], "courses": [{"name": "渠道经营：Sell-in 策略规划", "type": "Workshop", "tag": "Core"}, {"name": "新品上市 Roadmap 解析", "type": "Online", "tag": "Core"}, {"name": "通路谈判与冲突管理", "type": "Workshop", "tag": "Core"}, {"name": "竞品动态即时监控", "type": "Online", "tag": "Elective"}]}, "Samsung TTT": {"subjects": ["策略布局", "培训传导", "课程设计", "营运管理", "产品知识", "销售技巧"], "values": [85, 100, 100, 70, 98, 85], "courses": [{"name": "进阶 TTT：专家引导技巧", "type": "Workshop", "tag": "Core"}, {"name": "ID 课程设计与开发工作坊", "type": "Workshop", "tag": "Core"}, {"name": "数位赋能培训成效评估", "type": "Online", "tag": "Core"}, {"name": "跨渠道培训专案管理", "type": "Online", "tag": "Elective"}]}}};

/* ============================================================
   Project right rail + original-page interactives
   Ported page by page from the original resume2027 project
   pages (simulators, quizzes, calculators, canvas, watch),
   restyled to the burgundy + gold template. State is kept in
   IX so language switches re-render without losing progress.
   ============================================================ */
function ixL(zh, en, cn){ var l = genLang(); return l === "en" ? en : (l === "cn" ? (cn || zh) : zh); }
function ixEsc(t){ return String(t == null ? "" : t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
function ixNum(n){ return Math.round(n).toLocaleString("en-US"); }
var IX = {
  triumph: { role: 1 },
  pgp_retail: { step: 0, picked: {}, series: 1 },
  apac_leadership: { started: false, q: 0, scores: {}, done: false, role: 2 },
  ems_retail: { tab: "mv", rateType: "low_commercial", bill: 25000, capacity: 100, stores: 12,
    lightingSaving: 0.50, acSaving: 0.28, baseline: null, post: null, adj: 0, rateOpen: false, rateTab: "commercial", compare: 1 },
  fossil_q: { brand: 0, screen: "home", song: 0, playing: false, notice: null },
  foundation: { step: 0, picked: {} },
  gcp_learner: { mode: 1, gspTheme: "dark", gspLevel: "beginner", gspQuery: "", gspResult: null },
  learn_with_galaxy: { cat: 0, tool: "pen", color: "#202124", drawing: null },
  resume_creation: { tab: "prompt", role: "pm", tone: "professional", series: 1, chatStep: 0, chatPlaying: false },
  sss_master_trainer: { role: "Senior Sales", game: "intro", q: 0, score: 0, time: 10, feedback: null }
};
var ixTimers = [], sssTimer = null;
function ixLater(fn, ms){ var id = setTimeout(fn, ms); ixTimers.push(id); return id; }
function ixEvery(fn, ms){ var id = setInterval(fn, ms); ixTimers.push(id); return id; }
function stopProjectTimers(){
  ixTimers.forEach(function(id){ clearTimeout(id); clearInterval(id); });
  ixTimers = [];
  if(sssTimer){ clearInterval(sssTimer); sssTimer = null; }
  IX.resume_creation.chatPlaying = false;
  IX.resume_creation.chatGen = (IX.resume_creation.chatGen || 0) + 1;
}

function radarSVG(labels, series){
  var cx = 190, cy = 158, R = 94, n = labels.length;
  function pt(i, v){
    var a = -Math.PI / 2 + i * 2 * Math.PI / n, r = R * Math.max(0, Math.min(100, v)) / 100;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function ring(v){
    return labels.map(function(_, i){ var p = pt(i, v); return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
  }
  var svg = '<svg viewBox="0 0 380 316" role="img" aria-label="' + ixEsc(labels.join(", ")) + '">';
  [25, 50, 75, 100].forEach(function(v){ svg += '<polygon class="radar-grid" points="' + ring(v) + '"/>'; });
  labels.forEach(function(_, i){
    var p = pt(i, 100);
    svg += '<line class="radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>';
  });
  series.forEach(function(s){
    svg += '<polygon points="' + s.values.map(function(v, i){ var p = pt(i, v); return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") +
      '" fill="' + s.fill + '" stroke="' + s.color + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s.values.forEach(function(v, i){
      var p = pt(i, v);
      svg += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.6" fill="' + s.color + '"/>';
    });
  });
  labels.forEach(function(label, i){
    var a = -Math.PI / 2 + i * 2 * Math.PI / n;
    var lx = cx + (R + 22) * Math.cos(a), ly = cy + (R + 22) * Math.sin(a);
    var anchor = Math.cos(a) > 0.35 ? "start" : (Math.cos(a) < -0.35 ? "end" : "middle");
    var vals = series.map(function(s){ return s.values[i]; }).join(" / ");
    svg += '<text class="radar-label" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '">' +
      ixEsc(label) + ' <tspan class="radar-val">' + vals + "</tspan></text>";
  });
  return svg + "</svg>";
}
function radarBlock(labels, series){
  var legend = series.length > 1 ? '<div class="ix-legend">' + series.map(function(s){
    return '<span><i style="background:' + s.color + '"></i>' + ixEsc(s.name) + "</span>";
  }).join("") + "</div>" : "";
  return '<div class="ix-radar">' + radarSVG(labels, series) + "</div>" + legend;
}
function ixChips(items, active, action){
  return '<div class="ix-tabs" role="tablist">' + items.map(function(label, i){
    return '<button type="button" class="ix-chip' + (i === active ? " on" : "") + '" data-ix="' + action +
      '" data-value="' + i + '" aria-selected="' + (i === active) + '">' + ixEsc(label) + "</button>";
  }).join("") + "</div>";
}
function ixMeter(label, value, cls){
  return '<div class="ix-meter ' + (cls || "") + '"><div class="row"><span>' + ixEsc(label) +
    "</span><span>" + Math.round(value) + '</span></div><div class="track"><div class="fill" style="width:' +
    Math.max(0, Math.min(100, value)) + '%"></div></div></div>';
}

/* ---------- right rail: section nav + creator + project info + insight ---------- */
var RAIL_EXTRA = {
  simulator: { zh: "互動模擬器", en: "Interactive Simulator", cn: "互动模拟器" },
  outcomes: { zh: "成果", en: "Outcomes", cn: "成果" },
  related: { zh: "相關專案", en: "Related Projects", cn: "相关项目" },
  flow: { zh: "NPL 管理路徑", en: "NPL Process", cn: "NPL 管理路径" },
  advantages: { zh: "競爭優勢", en: "Competitive Advantages", cn: "竞争优势" },
  navTitle: { zh: "本頁導覽", en: "On This Page", cn: "本页导航" },
  contact: { zh: "聯絡我", en: "Contact Me", cn: "联系我" },
  approach: { zh: "做法", en: "Approach", cn: "做法" },
  model: { zh: "戰略模型", en: "Framework", cn: "战略模型" },
  moreInfo: { zh: "專案資訊與策略洞察", en: "Project Info & Insight", cn: "项目信息与策略洞察" },
  overview: { zh: "專案總覽", en: "Project Overview", cn: "项目总览" },
  strategy: { zh: "戰略與執行", en: "Strategy & Execution", cn: "战略与执行" }
};
function railNavItems(id){
  var data = PROJECT_RAIL[id], l = genLang(), nav = (data[l] || data.zh).nav;
  function item(key, target){ return { label: nav[key] || genLoc(RAIL_EXTRA[key]) || key, target: target }; }
  function extra(key, target){ return { label: genLoc(RAIL_EXTRA[key]), target: target }; }
  if(id === "triumph") return [extra("overview","overview"), extra("strategy","approach"),
    { label: genLoc({zh:"職級 × 能力 × 薪資",en:"Grade × Competency × Pay",cn:"职级 × 能力 × 薪资"}), target: "model-triumph" }, extra("simulator","simulator-triumph"),
    extra("outcomes","outcomes"), { label: genLoc(RAIL_EXTRA.related), target: "related-projects", noNum: true }];
  if(id === "bose") return [extra("overview","overview-bose"), extra("strategy","approach-bose"),
    item("details","portfolio-bose"), extra("flow","flow-bose"),
    extra("simulator","simulator-bose"), extra("outcomes","outcomes-bose"),
    { label: genLoc(RAIL_EXTRA.related), target: "related-projects-bose", noNum: true }];
  if(id === "sss_master_trainer" || id === "pgp_retail" || id === "apac_leadership" || id === "fossil_q" || id === "foundation" || id === "gcp_learner" || id === "resume_creation" || id === "esp32_panel" || id === "ems_retail" || id === "learn_with_galaxy" || id === "anan") return [extra("overview","gen-overview-sec"), extra("strategy","gen-sss-strategy"),
    { label: id === "anan" ? ixL("語音與知識整理流程","Speech-to-Knowledge Workflow","语音与知识整理流程") : id === "learn_with_galaxy" ? ixL("消費者學習體驗流程","Consumer Learning Experience","消费者学习体验流程") : id === "ems_retail" ? ixL("EMS 導入流程","EMS Implementation Workflow","EMS 导入流程") : id === "esp32_panel" ? ixL("產品開發與客製化流程","Product Development & Customization Workflow","产品开发与定制化流程") : id === "resume_creation" ? ixL("個人作品集實作流程","Personal Portfolio Workflow","个人作品集实作流程") : id === "gcp_learner" ? ixL("AI 學習工作流","AI Learning Workflow","AI 学习工作流") : id === "foundation" ? ixL("公益與員工參與流程","Social Impact & Engagement Process","公益与员工参与流程") : id === "fossil_q" ? ixL("新品上市與銷售賦能流程","Launch & Sales Enablement Process","新品上市与销售赋能流程") : id === "apac_leadership" ? ixL("領導力培育流程","Leadership Development Process","领导力培育流程") : id === "pgp_retail" ? ixL("人才評鑑與培育流程","Assessment & Development Process","人才评估与培育流程") : ixL("認證流程","Certification Process","认证流程"), target: "gen-sss-flow" },
    extra("simulator","gen-simulator"), extra("outcomes","gen-sss-outcomes"),
    { label: genLoc(RAIL_EXTRA.related), target: "gen-related-sec", noNum: true }];
  var p = null;
  PROJECT_DATA.forEach(function(x){ if(x.id === id) p = x; });
  if(!p) return [extra("related","gen-related-sec")];
  var items = [extra("overview","gen-overview-sec")];
  (p.sections || []).forEach(function(sec, i){
    items.push({ label: genLoc(sec.heading), target: "gen-sec-" + i });
  });
  items.push(extra("simulator","gen-simulator"));
  items.push({ label: genLoc(RAIL_EXTRA.related), target: "gen-related-sec", noNum: true });
  return items;
}
function renderRail(id){
  var aside = document.querySelector('[data-rail="' + id + '"]');
  if(!aside || !PROJECT_RAIL[id]) return;
  var items = railNavItems(id);
  aside.innerHTML =
    '<nav class="rail-card" aria-label="' + ixEsc(genLoc(RAIL_EXTRA.navTitle)) + '">' +
      "<h3>" + ixEsc(genLoc(RAIL_EXTRA.navTitle)) + '</h3><div class="rail-nav">' +
      items.map(function(it, i){
        return '<a href="#' + it.target + '" data-rail-target="' + it.target + '"><span class="no">' +
          (it.noNum ? "—" : (i + 1 < 10 ? "0" : "") + (i + 1)) + "</span><span>" + ixEsc(it.label) + "</span></a>";
      }).join("") + "</div></nav>";
  aside.scrollTop = 0;
  updateRailActive();
}
function syncRailDetails(){
  var wide = window.matchMedia("(min-width: 62.01rem)").matches;
  document.querySelectorAll(".rail-more").forEach(function(d){ d.open = wide; });
}
window.addEventListener("resize", syncRailDetails);
document.addEventListener("click", function(e){
  var a = e.target.closest("[data-rail-target]");
  if(!a) return;
  e.preventDefault();
  var el = document.getElementById(a.getAttribute("data-rail-target"));
  if(el) el.scrollIntoView({ behavior: "smooth", block: "start" });
});
function updateRailActive(){
  var view = typeof visibleProjectView === "function" ? visibleProjectView() : null;
  if(!view) return;
  var links = view.querySelectorAll("[data-rail-target]");
  var current = null;
  links.forEach(function(a){
    var el = document.getElementById(a.getAttribute("data-rail-target"));
    if(el && el.getBoundingClientRect().top <= 180) current = a;
  });
  links.forEach(function(a){ a.classList.toggle("on", a === current); });
}
window.addEventListener("scroll", function(){ requestAnimationFrame(updateRailActive); }, { passive: true });

/* ---------- Triumph: role x capability x pay simulator (original page) ---------- */
var TRIUMPH_SIM = {
  zh: { roleSection: "選擇職級 (Role)", roles: ["銷售顧問", "資深/專家 (Senior/Expert)", "店經理 (Store Leader)"],
    capMap: "核心能力分佈", payStruct: "薪酬結構設計", details: "核心職責 (Core Responsibility)",
    reqs: [["穩定執行 SOP，確保體驗一致", "建立基礎顧客名單與回訪"],
           ["深化顧客信任 (Trust)", "現場帶教與影響同仁 (Coaching)"],
           ["複製人才與成功模式", "對單店/區域營運績效負責"]],
    subjects: ["SOP 執行", "對話能力", "顧客關係", "教練引導", "銷售產出"],
    payItems: ["底薪", "績效獎金", "團隊分紅"] },
  en: { roleSection: "Select Role Level", roles: ["Sales Advisor", "Senior/Expert Advisor", "Store Leader"],
    capMap: "Capability Mix", payStruct: "Compensation Structure", details: "Core Responsibility",
    reqs: [["Execute SOP & Consistent Service", "Build Basic Client List"],
           ["Deepen Trust & Retention", "Coach Peers & Influence Quality"],
           ["Replicate Talent & Success", "Drive Store/Region Performance"]],
    subjects: ["SOP Execution", "Dialog", "Relationship", "Coaching", "Sales"],
    payItems: ["Base Salary", "Performance", "Team Bonus"] },
  cn: { roleSection: "选择职级 (Role)", roles: ["销售顾问", "资深/专家 (Senior/Expert)", "店经理 (Store Leader)"],
    capMap: "核心能力分布", payStruct: "薪酬结构设计", details: "核心职责 (Core Responsibility)",
    reqs: [["稳定执行 SOP，确保体验一致", "建立基础顾客名单与回访"],
           ["深化顾客信任 (Trust)", "现场带教与影响同仁 (Coaching)"],
           ["复制人才与成功模式", "对单店/区域营运绩效负责"]],
    subjects: ["SOP 执行", "对话能力", "顾客关系", "教练引导", "销售产出"],
    payItems: ["底薪", "绩效奖金", "团队分红"] }
};
var TRIUMPH_RADAR = [[90,60,50,20,75],[95,90,95,60,85],[95,90,85,95,95]];
var TRIUMPH_PAY = [[[0,85],[1,15]],[[0,65],[1,35]],[[0,50],[1,30],[2,20]]];
function renderTriumphSim(){
  var host = document.getElementById("triumph-sim");
  if(!host) return;
  var t = TRIUMPH_SIM[genLang()] || TRIUMPH_SIM.zh, role = IX.triumph.role;
  var payColors = ["#8a6a72", "#c04a68", "#e8b06a"];
  host.innerHTML =
    '<div class="ix-sub"><h4>' + ixEsc(t.roleSection) + "</h4>" +
    ixChips(t.roles, role, "triumph:role") +
    '<div class="ix-card" style="margin-bottom:1.1rem"><h5>' + ixEsc(t.details) + '</h5><ul class="ix-list">' +
      t.reqs[role].map(function(r){ return "<li>" + ixEsc(r) + "</li>"; }).join("") + "</ul></div>" +
    '<div class="ix-grid2"><div class="ix-card"><h5>' + ixEsc(t.capMap) + "</h5>" +
      radarBlock(t.subjects, [{ name: t.roles[role], values: TRIUMPH_RADAR[role],
        color: "#e8b06a", fill: "rgba(232,176,106,.28)" }]) + "</div>" +
    '<div class="ix-card"><h5>' + ixEsc(t.payStruct) + '</h5><div class="ix-pay">' +
      TRIUMPH_PAY[role].map(function(p){
        return '<div style="width:' + p[1] + '%;background:' + payColors[p[0]] + '">' + p[1] + "%</div>";
      }).join("") + '</div><div class="ix-legend" style="justify-content:flex-start">' +
      TRIUMPH_PAY[role].map(function(p){
        return '<span><i style="background:' + payColors[p[0]] + '"></i>' + ixEsc(t.payItems[p[0]]) + " " + p[1] + "%</span>";
      }).join("") + "</div></div></div></div>";
}

/* ---------- PGP: competency radar + ORID scenario simulator ---------- */
function renderPgp(p){
  var sim = p.interactive, st = IX.pgp_retail;
  var keys = Object.keys(sim.chart.labels);
  var labels = keys.map(function(k){ return genLoc(sim.chart.labels[k]); });
  var series = sim.chart.series[st.series];
  var sc = sim.scenarios[st.step];
  var order = sc.options.map(function(_, i){ return i; });
  if(st.step % 3 === 1) order = [order[1], order[2], order[0]];
  if(st.step % 3 === 2) order = [order[2], order[0], order[1]];
  var picked = st.picked[st.step];
  var html = '<div class="ix-stack">';
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.chart.title)) + "</h4>" +
    ixChips(sim.chart.series.map(function(s){ return genLoc(s.name) + " · " + s.match; }), st.series, "pgp:series") +
    radarBlock(labels, [{ name: genLoc(series.name), values: keys.map(function(k){ return series.data[k]; }),
      color: st.series ? "#e8b06a" : "#c9a3ad", fill: st.series ? "rgba(232,176,106,.28)" : "rgba(201,163,173,.22)" }]) + "</div>";
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.title)) + '</h4><p class="ix-desc">' +
    ixEsc(genLoc(sim.description)) + '</p><div class="ix-nums">' +
    sim.scenarios.map(function(_, i){
      return '<button type="button" class="' + (i === st.step ? "on" : (st.picked[i] != null ? "done" : "")) +
        '" data-ix="pgp:step" data-value="' + i + '" aria-label="' + (i + 1) + '">' + (i + 1) + "</button>";
    }).join("") + '</div><div class="ix-card" style="margin-bottom:1rem"><p style="color:#fff6f0;font-weight:700">' +
    ixEsc(genLoc(sc.scenario)) + "</p></div>" +
    order.map(function(oi){
      var o = sc.options[oi], cls = "";
      if(picked != null) cls = oi === picked ? (o.type === "empathy" ? " correct" : " wrong") : "";
      return '<button type="button" class="ix-option' + cls + '" data-ix="pgp:pick" data-value="' + oi + '">' +
        ixEsc(genLoc(o.text)) + "</button>";
    }).join("");
  if(picked != null){
    var o = sc.options[picked], r = sc.result;
    html += '<div class="ix-result" style="margin-top:1rem"><h5>' +
      ixEsc(o.type === "empathy" ? ixL("正確判斷", "Correct Call", "正确判断") : ixL("再想一想", "Reconsider", "再想一想")) +
      "</h5><p>" + ixEsc(genLoc(o.feedback)) + "</p>" +
      "<p>" + ixEsc(genLoc(r.standard)) + "</p><p><b>" + ixEsc(genLoc(r.strategy)) +
      '</b></p><p class="quote">' + ixEsc(genLoc(r.quote)) + "</p>" +
      '<div class="ix-grid2" style="margin-top:1rem">' +
      ["o","r","i","d"].map(function(k){
        return '<div class="ix-card"><h5>' + k.toUpperCase() + "</h5><p>" + ixEsc(genLoc(r.orid[k])) + "</p></div>";
      }).join("") + "</div></div>";
  }
  html += '<div class="ix-navrow"><button type="button" class="ix-chip" data-ix="pgp:prev"' +
    (st.step === 0 ? " disabled" : "") + ">" + ixL("上一情境", "Previous", "上一情境") + "</button>" +
    '<button type="button" class="ix-chip" data-ix="pgp:next"' +
    (st.step >= sim.scenarios.length - 1 ? " disabled" : "") + ">" + ixL("下一情境", "Next", "下一情境") +
    "</button></div></div></div>";
  return html;
}

/* ---------- APAC: benchmark radar + 6-question diagnostic ---------- */
var APAC_ROLE_DESCS = {
  zh: ["專注於單一市場的營運與團隊管理，強調執行力與在地市場的深度理解。",
       "展現跨國發展潛力的核心人才，在文化敏感度與跨國協作上具備基礎，正透過計畫加速成長。",
       "具備卓越的區域整合能力，能在高度不確定性中做出優質決策，並驅動跨國市場的協同效應。",
       "這是基於您測驗結果生成的領導力畫像。對比標竿數據，可以發現您在特定維度的發展空間。"],
  en: ["Focused on single-market operations and team management, emphasizing execution and deep local insights.",
       "Core talent showing cross-border potential, with foundations in cultural sensitivity and collaboration, accelerating growth through this program.",
       "Possesses exceptional regional integration capabilities, making high-quality decisions in ambiguity and driving cross-market synergies.",
       "This profile is based on your diagnostic results. Compare it with benchmarks to identify growth areas."],
  cn: ["专注于单一市场的营运与团队管理，强调执行力与在地市场的深度理解。",
       "展现跨国发展潜力的核心人才，在文化敏感度与跨国协作上具备基础，正透过计划加速成长。",
       "具备卓越的区域整合能力，能在高度不确定性中做出优质决策，并驱动跨国市场的协同效应。",
       "这是基于您测验结果生成的领导力画像。对比标竿数据，可以发现您在特定维度的发展空间。"]
};
function renderApac(p){
  var sim = p.interactive, st = IX.apac_leadership;
  var keys = Object.keys(sim.chart.labels);
  var labels = keys.map(function(k){ return genLoc(sim.chart.labels[k]); });
  var bench = sim.chart.series.slice(0, 3);
  var roleNames = bench.map(function(s){ return genLoc(s.name) + " · " + s.match; })
    .concat([genLoc(sim.chart.series[3].name)]);
  var userValues = keys.map(function(k){ return st.scores[k] || 0; });
  var series = [];
  if(st.role < 3){
    series.push({ name: genLoc(bench[st.role].name),
      values: keys.map(function(k){ return bench[st.role].data[k]; }),
      color: "#e8b06a", fill: "rgba(232,176,106,.28)" });
  }
  if(st.done){
    series.push({ name: genLoc(sim.chart.series[3].name), values: userValues,
      color: "#7fd6a4", fill: "rgba(127,214,164,.20)" });
  }
  if(!series.length) series.push({ name: genLoc(bench[2].name),
    values: keys.map(function(k){ return bench[2].data[k]; }), color: "#e8b06a", fill: "rgba(232,176,106,.28)" });
  var html = '<div class="ix-stack"><div class="ix-sub"><h4>' + ixEsc(genLoc(sim.chart.title)) + "</h4>" +
    ixChips(roleNames, st.role, "apac:role") + radarBlock(labels, series) +
    '<div class="ix-card"><p>' + ixEsc(st.role === 3 && !st.done ?
      ixL("尚未完成自測。先完成下方 6 題診斷，這裡會顯示你的領導力画像與對齊指數。",
          "Diagnostic not completed yet. Finish the 6 questions below to see your leadership profile and alignment index.",
          "尚未完成自测。先完成下方 6 题诊断，这里会显示你的领导力画像与对齐指数。") :
      (APAC_ROLE_DESCS[genLang()] || APAC_ROLE_DESCS.zh)[st.role]) + "</p></div></div>";
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.title)) + '</h4><p class="ix-desc">' +
    ixEsc(genLoc(sim.description)) + "</p>";
  if(!st.started && !st.done){
    html += '<button type="button" class="ix-chip on" data-ix="apac:start">' +
      ixL("開始自測", "Start Diagnostic", "开始自测") + "</button>";
  } else if(st.done){
    var avg = Math.round(userValues.reduce(function(a, b){ return a + b; }, 0) / userValues.length);
    html += '<div class="ix-result"><h5>' + ixEsc(genLoc(sim.result.title)) + "</h5>" +
      '<div class="ix-kpis" style="margin:1rem 0 0"><div class="ix-kpi"><b>' + avg + '%</b><span>' +
      ixEsc(genLoc(sim.result.index)) + "</span></div></div>" +
      keys.map(function(k, i){ return ixMeter(labels[i], userValues[i], "warmth"); }).join("") +
      '<button type="button" class="ix-chip" data-ix="apac:restart" style="margin-top:1rem">' +
      ixL("重新測驗", "Retake", "重新测验") + "</button></div>";
  } else {
    var q = sim.scenarios[st.q];
    html += '<div class="ix-card" style="margin-bottom:1rem"><p><b>' +
      ixL("第 " + (st.q + 1) + " / 6 題", "Question " + (st.q + 1) + " / 6", "第 " + (st.q + 1) + " / 6 题") +
      " · " + ixEsc(genLoc(q.dimensionLabel)) + '</b></p><p style="color:#fff6f0;margin-top:.5rem">' +
      ixEsc(genLoc(q.question)) + "</p></div>" +
      q.options.map(function(o, i){
        return '<button type="button" class="ix-option" data-ix="apac:answer" data-value="' + i + '">' +
          ixEsc(genLoc(o.text)) + "</button>";
      }).join("");
  }
  return html + "</div></div>";
}

/* ---------- EMS: store comparison radar + ESCO calculator ---------- */
var EMS_LABELS = {
  zh: { compare: "門市營運效能對比", compareDesc: "比較導入前後的預期營運能力，分數為示意，不代表實測成果。",
    roles: ["傳統門市", "EMS 智慧門市"], match: "示意智慧化指數",
    subjects: ["能源效率", "數據可視", "維運便捷", "成本節省", "數據決策", "ESG指標"],
    title: "ESCO × EMS 節能精算器", subtitle: "針對連鎖通路之財務、技術與 ESG 綜合評估（試算模型）",
    tabs: ["績效驗證", "財務模型", "ESG 政策"], params: "門市參數與電價設定", rateTable: "費率表",
    high: "高壓需量 (大型店)", low: "營業用-累進 (一般店)", bill: "單店平均月電費（試算，NT$）",
    capacity: "契約容量 (kW)", stores: "門市數量", peak: "夏月尖峰費率", demand: "經常契約 (夏月)",
    maxTier: "夏月最高級距 (3,001+)", aiot: "AIoT 節能預估率", light: "智慧照明節能率", ac: "智慧空調節能率",
    savingRate: "預估總節費率", benefit: "預估年度總效益", carbon: "預估年度減碳量",
    mvTitle: "IPMVP 績效驗證模擬器", mvDesc: "輸入預估能耗數據，系統套用 Option B 公式：節能量 = (基準期 − 報告期) + 調整項。",
    baseline: "基準期能耗 (E_baseline, kWh)", post: "報告期能耗 (E_post, kWh)", adj: "調整項 (E_adj, kWh)",
    mvSavings: "驗證節能量", mvRate: "IPMVP 驗證節能率",
    finTitle: "階梯式分潤模型", finDesc: "將 CAPEX 轉為 OPEX：Y1–Y2 ESCO 分潤 70%，Y3–Y4 降至 50%，Y5 降至 30%，設備產權移轉予客戶。",
    esco: "ESCO 營收", client: "客戶淨利", cumulative: "客戶累計淨現金流", year: "年度",
    esgTitle: "永續資產與政策紅利", kwhSaved: "年度節電總度數", carbonCoef: "碳排係數 0.495 kgCO2e/kWh",
    policy1: "節能補助：申請資格與額度須依政府最新公告確認。",
    policy2: "投資抵減：適用資格及現行規定須向主管機關核對。",
    rateTitle: "台電電力計價原則（113 年 4 月 1 日實施版本）",
    rateTabs: ["營業用電 (累進)", "時間電價 (TOU)", "計費結構公式", "高壓費率表"],
    range: "每月用電度數", summer: "夏月單價", nonSummer: "非夏月單價", close: "關閉費率表",
    tou: "二段式時間電價（週一至週五）：夏月尖峰 09:00–24:00、離峰 00:00–09:00；非夏月尖峰 06:00–11:00 與 14:00–24:00；週六、週日及國定假日全日離峰。",
    formula: "總電費 = 基本電費 + 流動電費。基本電費依契約容量計收；流動電費 = 尖峰度數 × 尖峰費率 + 離峰度數 × 離峰費率。超約 10% 以內按 2 倍、超過 10% 部分按 3 倍計收。",
    hv: "高壓二段式：經常契約夏月 $223.6/kW、非夏月 $166.9/kW；尖峰夏月 $5.78/kWh、非夏月 $5.02/kWh；離峰夏月 $2.32/kWh、非夏月 $2.18/kWh。",
    note: "費率引用台電 113 年 4 月 1 日實施版本，僅供試算；實際費率以台電最新公告為準。" },
  en: { compare: "Store Performance Comparison", compareDesc: "Illustrative comparison of expected operating capabilities before and after EMS; scores are not measured outcomes.",
    roles: ["Traditional", "EMS Smart Store"], match: "Illustrative Smart Index",
    subjects: ["Energy Eff.", "Visibility", "Maintain", "Cost Save", "Decision", "ESG"],
    title: "ESCO × EMS Savings Calculator", subtitle: "Financial, technical and ESG assessment for chain stores (estimation model)",
    tabs: ["M & V", "Financial", "ESG Policy"], params: "Store Parameters & Rates", rateTable: "Rate Table",
    high: "High Voltage (Large Store)", low: "Commercial-Progressive (General)", bill: "Avg. Monthly Bill (illustrative, NT$)",
    capacity: "Contract Capacity (kW)", stores: "Store Count", peak: "Summer Peak Rate", demand: "Contract Demand (Summer)",
    maxTier: "Summer Max Tier (3,001+)", aiot: "AIoT Saving Estimate", light: "Smart Lighting Saving", ac: "Smart AC Saving",
    savingRate: "Est. Saving Rate", benefit: "Estimated Annual Benefit", carbon: "Estimated Annual Carbon Reduction",
    mvTitle: "IPMVP M&V Simulator", mvDesc: "Enter estimated energy data; Option B: Savings = (Baseline − Post) + Adjustment.",
    baseline: "Baseline Energy (E_baseline, kWh)", post: "Reporting Period (E_post, kWh)", adj: "Adjustment (E_adj, kWh)",
    mvSavings: "Verified Savings", mvRate: "IPMVP Saving Rate",
    finTitle: "Tiered Sharing Model", finDesc: "CAPEX to OPEX: ESCO share 70% in Y1–Y2, 50% in Y3–Y4, 30% in Y5, then equipment ownership transfers to the client.",
    esco: "ESCO Revenue", client: "Client Profit", cumulative: "Cumulative Client Cash Flow", year: "Year",
    esgTitle: "Sustainable Assets & Policy", kwhSaved: "Annual kWh Saved", carbonCoef: "Carbon coefficient 0.495 kgCO2e/kWh",
    policy1: "Potential energy-efficiency subsidy: eligibility and limits depend on current official programme terms.",
    policy2: "Potential investment tax incentives: confirm eligibility and current rules before applying.",
    rateTitle: "Taipower Rate Principles (effective April 1, 2024)",
    rateTabs: ["Commercial (Progressive)", "Time-of-Use", "Billing Formula", "High-Voltage Rates"],
    range: "Monthly kWh", summer: "Summer Rate", nonSummer: "Non-Summer Rate", close: "Close Rate Table",
    tou: "Two-stage TOU (Mon–Fri): summer peak 09:00–24:00, off-peak 00:00–09:00; non-summer peak 06:00–11:00 and 14:00–24:00; weekends and holidays are off-peak all day.",
    formula: "Total = capacity charge + energy charge. Capacity is billed on contract kW; energy = peak kWh × peak rate + off-peak kWh × off-peak rate. Over-contract use is billed at 2× within 10% and 3× beyond.",
    hv: "High-voltage TOU: contract demand $223.6/kW summer, $166.9/kW non-summer; peak $5.78/kWh summer, $5.02 non-summer; off-peak $2.32 summer, $2.18 non-summer.",
    note: "Rates from Taipower's April 1, 2024 schedule, for estimation only; check the latest Taipower announcement." },
  cn: { compare: "门市营运效能对比", compareDesc: "比较导入前后的预期运营能力，分数为示意，不代表实测成果。",
    roles: ["传统门市", "EMS 智慧门市"], match: "示意智慧化指数",
    subjects: ["能源效率", "数据可视", "维运便捷", "成本节省", "数据决策", "ESG指标"],
    title: "ESCO × EMS 节能精算器", subtitle: "针对连锁通路之财务、技术与 ESG 综合评估（试算模型）",
    tabs: ["绩效验证", "财务模型", "ESG 政策"], params: "门店参数与电价设定", rateTable: "费率表",
    high: "高压需量 (大型店)", low: "营业用-累进 (一般店)", bill: "单店平均月电费（试算，NT$）",
    capacity: "契约容量 (kW)", stores: "门店数量", peak: "夏月尖峰费率", demand: "经常契约 (夏月)",
    maxTier: "夏月最高级距 (3,001+)", aiot: "AIoT 节能预估率", light: "智慧照明节能率", ac: "智慧空调节能率",
    savingRate: "预估总节费率", benefit: "预估年度总效益", carbon: "预估年度减碳量",
    mvTitle: "IPMVP 绩效验证模拟器", mvDesc: "输入预估能耗数据，系统套用 Option B 公式：节能量 = (基准期 − 报告期) + 调整项。",
    baseline: "基准期能耗 (E_baseline, kWh)", post: "报告期能耗 (E_post, kWh)", adj: "调整项 (E_adj, kWh)",
    mvSavings: "验证节能量", mvRate: "IPMVP 验证节能率",
    finTitle: "阶梯式分润模型", finDesc: "将 CAPEX 转为 OPEX：Y1–Y2 ESCO 分润 70%，Y3–Y4 降至 50%，Y5 降至 30%，设备产权移转予客户。",
    esco: "ESCO 营收", client: "客户净利", cumulative: "客户累计净现金流", year: "年度",
    esgTitle: "永续资产与政策红利", kwhSaved: "年度节电总度数", carbonCoef: "碳排系数 0.495 kgCO2e/kWh",
    policy1: "節能補助：申請資格與額度須依政府最新公告確認。",
    policy2: "投資抵減：適用資格及現行規定須向主管機關核對。",
    rateTitle: "台电电力计价原则（113 年 4 月 1 日实施版本）",
    rateTabs: ["营业用电 (累进)", "时间电价 (TOU)", "计费结构公式", "高压费率表"],
    range: "每月用电度数", summer: "夏月单价", nonSummer: "非夏月单价", close: "关闭费率表",
    tou: "二段式时间电价（周一至周五）：夏月尖峰 09:00–24:00、离峰 00:00–09:00；非夏月尖峰 06:00–11:00 与 14:00–24:00；周六、周日及国定假日全日离峰。",
    formula: "总电费 = 基本电费 + 流动电费。基本电费依契约容量计收；流动电费 = 尖峰度数 × 尖峰费率 + 离峰度数 × 离峰费率。超约 10% 以内按 2 倍、超过 10% 部分按 3 倍计收。",
    hv: "高压二段式：经常契约夏月 $223.6/kW、非夏月 $166.9/kW；尖峰夏月 $5.78/kWh、非夏月 $5.02/kWh；离峰夏月 $2.32/kWh、非夏月 $2.18/kWh。",
    note: "费率引用台电 113 年 4 月 1 日实施版本，仅供试算；实际费率以台电最新公告为准。" }
};
var EMS_COMPARE = [[30,20,40,30,20,20],[95,98,90,92,95,100]];
var EMS_RATES = {
  summer: [[330,2.61],[700,3.66],[1500,4.46],[3000,7.08],[Infinity,7.43]],
  nonSummer: [[330,2.18],[700,3.00],[1500,3.61],[3000,5.56],[Infinity,5.83]]
};
function emsProgressive(kwh, type){
  var remaining = kwh, bill = 0, last = 0;
  EMS_RATES[type].forEach(function(tier){
    if(remaining <= 0) return;
    var inTier = Math.min(remaining, tier[0] - last);
    bill += inTier * tier[1]; remaining -= inTier; last = tier[0];
  });
  return bill;
}
function emsCalc(st){
  var lightingRatio = 0.48, acRatio = 0.38, peakRate = 5.78, offPeakRate = 2.32, demandRate = 223.6;
  var totalKwh, monthlyBenefit, lightingBenefit, acBenefit, arbitrage = 0, demand = 0, shavedKw = 0;
  var savedRatio = lightingRatio * st.lightingSaving + acRatio * st.acSaving;
  if(st.rateType === "high_voltage"){
    totalKwh = st.bill / 4.2;
    lightingBenefit = totalKwh * lightingRatio * st.lightingSaving * peakRate;
    acBenefit = totalKwh * acRatio * st.acSaving * peakRate;
    arbitrage = totalKwh * 0.35 * 0.12 * (peakRate - offPeakRate);
    shavedKw = st.capacity * 0.15;
    demand = shavedKw * demandRate;
    monthlyBenefit = (lightingBenefit + acBenefit + arbitrage + demand) * st.stores;
    lightingBenefit *= st.stores; acBenefit *= st.stores; arbitrage *= st.stores; demand *= st.stores;
  } else {
    totalKwh = st.bill / 4.5;
    var savedKwh = totalKwh * savedRatio;
    var summerSaving = emsProgressive(totalKwh, "summer") - emsProgressive(totalKwh - savedKwh, "summer");
    var nonSummerSaving = emsProgressive(totalKwh, "nonSummer") - emsProgressive(totalKwh - savedKwh, "nonSummer");
    var avgSaving = (summerSaving * 4 + nonSummerSaving * 8) / 12;
    lightingBenefit = savedKwh ? avgSaving * (totalKwh * lightingRatio * st.lightingSaving / savedKwh) * st.stores : 0;
    acBenefit = savedKwh ? avgSaving * (totalKwh * acRatio * st.acSaving / savedKwh) * st.stores : 0;
    monthlyBenefit = avgSaving * st.stores;
  }
  var kwhSavedMonth = totalKwh * savedRatio * st.stores;
  return {
    totalKwh: totalKwh, savedRatio: savedRatio, monthlyBenefit: monthlyBenefit,
    yearlyBenefit: monthlyBenefit * 12, kwhSavedYear: kwhSavedMonth * 12,
    carbon: kwhSavedMonth * 12 * 0.495 / 1000,
    savingRate: st.bill * st.stores > 0 ? monthlyBenefit / (st.bill * st.stores) * 100 : 0,
    parts: [lightingBenefit, acBenefit, arbitrage, demand], shavedKw: shavedKw
  };
}
function emsSyncMv(st){
  var est = Math.round(st.rateType === "high_voltage" ? st.bill / 4.2 : st.bill / 4.5);
  var ratio = 0.48 * st.lightingSaving + 0.38 * st.acSaving;
  st.baseline = est;
  st.post = Math.round(est * (1 - ratio));
}
function emsFmt(n,d){return Number(n).toLocaleString("en-US",{minimumFractionDigits:d||0,maximumFractionDigits:d==null?2:d});}
function renderEms(p){
  var st = IX.ems_retail, t = EMS_LABELS[genLang()] || EMS_LABELS.zh;
  if(st.baseline == null) emsSyncMv(st);
  var r = emsCalc(st);
  var html = '<div class="ix-stack">';
  html += '<div class="ix-sub"><h4>' + ixEsc(t.compare) + '</h4><p class="ix-desc">' + ixEsc(t.compareDesc) + "</p>" +
    ixChips(t.roles, st.compare, "ems:compare") +
    radarBlock(t.subjects, [{ name: t.roles[st.compare], values: EMS_COMPARE[st.compare],
      color: "#e8b06a", fill: "rgba(232,176,106,.28)" }]) +
    ixMeter(t.match + " · " + t.roles[st.compare], st.compare ? 98 : 40, "warmth") + "</div>";
  html += '<div class="ix-sub"><h4>' + ixEsc(t.title) + '</h4><p class="ix-desc">' + ixEsc(t.subtitle) + "</p>" +
    '<div class="ix-tabs">' + t.tabs.map(function(label, i){
      var key = ["mv","financial","esg"][i];
      return '<button type="button" class="ix-chip' + (st.tab === key ? " on" : "") +
        '" data-ix="ems:tab" data-value="' + key + '">' + ixEsc(label) + "</button>";
    }).join("") + "</div>" +
    '<div class="ix-grid2"><div class="ix-card"><h5>' + ixEsc(t.params) + "</h5>" +
      '<div class="ix-tabs"><button type="button" class="ix-chip' + (st.rateType === "high_voltage" ? " on" : "") +
        '" data-ix="ems:rate" data-value="high_voltage">' + ixEsc(t.high) + "</button>" +
      '<button type="button" class="ix-chip' + (st.rateType === "low_commercial" ? " on" : "") +
        '" data-ix="ems:rate" data-value="low_commercial">' + ixEsc(t.low) + "</button></div>" +
      '<div class="ix-field"><label for="ems-bill">' + ixEsc(t.bill) + '</label>' +
        '<input id="ems-bill" type="text" inputmode="decimal" value="' + emsFmt(st.bill) + '" data-ix-input="ems:bill"></div>' +
      '<div class="ix-grid2"><div class="ix-field"><label for="ems-cap">' + ixEsc(t.capacity) + '</label>' +
        '<input id="ems-cap" type="text" inputmode="decimal" value="' + emsFmt(st.capacity) + '" data-ix-input="ems:capacity"></div>' +
      '<div class="ix-field"><label for="ems-stores">' + ixEsc(t.stores) + '</label>' +
        '<input id="ems-stores" type="text" inputmode="decimal" value="' + emsFmt(st.stores) + '" data-ix-input="ems:stores"></div></div>' +
      '<p class="ix-note">' + (st.rateType === "high_voltage" ?
        ixEsc(t.peak) + " $5.78/kWh · " + ixEsc(t.demand) + " $223.6/kW" :
        ixEsc(t.maxTier) + " $7.43/kWh") + "</p>" +
      '<button type="button" class="ix-chip" data-ix="ems:rates" style="margin-top:.8rem">' +
        ixEsc(st.rateOpen ? t.close : t.rateTable) + "</button></div>" +
    '<div class="ix-card"><h5>' + ixEsc(t.aiot) + "</h5>" +
      '<div class="ix-field"><label for="ems-light">' + ixEsc(t.light) + ' <output>' +
        Math.round(st.lightingSaving * 100) + '%</output></label>' +
        '<input id="ems-light" type="range" min="0.3" max="0.7" step="0.01" value="' + st.lightingSaving +
        '" data-ix-input="ems:lighting"></div>' +
      '<div class="ix-field"><label for="ems-ac">' + ixEsc(t.ac) + ' <output>' +
        Math.round(st.acSaving * 100) + '%</output></label>' +
        '<input id="ems-ac" type="range" min="0.15" max="0.45" step="0.01" value="' + st.acSaving +
        '" data-ix-input="ems:ac"></div>' +
      '<div class="ix-kpis" style="grid-template-columns:1fr 1fr;margin:0">' +
        '<div class="ix-kpi"><b>' + emsFmt(r.savingRate,1) + '%</b><span>' + ixEsc(t.savingRate) + "</span></div>" +
        '<div class="ix-kpi"><b>$' + ixNum(r.yearlyBenefit) + '</b><span>' +
        ixEsc(t.benefit) + "</span></div></div></div></div>";
  if(st.rateOpen){
    html += '<div class="ix-card" style="margin-top:1.1rem"><h5>' + ixEsc(t.rateTitle) + "</h5>" +
      '<div class="ix-tabs">' + t.rateTabs.map(function(label, i){
        return '<button type="button" class="ix-chip' + (st.rateTab === i ? " on" : "") +
          '" data-ix="ems:rateTab" data-value="' + i + '">' + ixEsc(label) + "</button>";
      }).join("") + "</div>";
    if(st.rateTab === 0){
      html += '<table class="ix-table"><thead><tr><th>' + ixEsc(t.range) + "</th><th>" + ixEsc(t.summer) +
        "</th><th>" + ixEsc(t.nonSummer) + "</th></tr></thead><tbody>" +
        EMS_RATES.summer.map(function(tier, i){
          return "<tr><td>" + (tier[0] === Infinity ? "3,001+" : ixNum(tier[0])) + "</td><td>$" + tier[1].toFixed(2) +
            "</td><td>$" + EMS_RATES.nonSummer[i][1].toFixed(2) + "</td></tr>";
        }).join("") + "</tbody></table>";
    } else {
      html += "<p>" + ixEsc([t.tou, t.formula, t.hv][st.rateTab - 1]) + "</p>";
    }
    html += '<p class="ix-note" style="margin-top:.8rem">' + ixEsc(t.note) + "</p></div>";
  }
  html += '<div class="ix-kpis" style="margin-top:1.2rem">' +
    '<div class="ix-kpi"><b>' + emsFmt(r.savingRate,1) + '%</b><span>' + ixEsc(t.savingRate) + "</span></div>" +
    '<div class="ix-kpi"><b>$' + ixNum(r.yearlyBenefit) + '</b><span>' + ixEsc(t.benefit) + "</span></div>" +
    '<div class="ix-kpi"><b>' + emsFmt(r.carbon,1) + ' t</b><span>' + ixEsc(t.carbon) + "</span></div></div>";
  if(st.tab === "mv"){
    var savings = (st.baseline - st.post) + st.adj;
    var rate = st.baseline > 0 ? savings / st.baseline * 100 : 0;
    var max = Math.max(st.baseline, st.post, Math.abs(st.adj), savings, 1);
    html += '<div class="ix-card"><h5>' + ixEsc(t.mvTitle) + '</h5><p style="margin-bottom:1.1rem">' +
      ixEsc(t.mvDesc) + '</p><div class="ix-grid3">' +
      [["baseline", t.baseline, st.baseline], ["post", t.post, st.post], ["adj", t.adj, st.adj]].map(function(f){
        return '<div class="ix-field"><label for="ems-' + f[0] + '">' + ixEsc(f[1]) + '</label>' +
          '<input id="ems-' + f[0] + '" type="text" inputmode="decimal" value="' + emsFmt(f[2]) +
          '" data-ix-input="ems:' + f[0] + '"></div>';
      }).join("") + '</div><div class="ix-bars">' +
      [[t.baseline.split(" (")[0], st.baseline], [t.post.split(" (")[0], st.post],
       [t.adj.split(" (")[0], Math.abs(st.adj)], [t.mvSavings, savings]].map(function(row){
        return '<div class="ix-bar"><span>' + ixEsc(row[0]) + '</span><div class="track"><div class="fill" style="width:' +
          Math.max(0, row[1] / max * 100) + '%"></div></div><output>' + ixNum(row[1]) + " kWh</output></div>";
      }).join("") + '</div><div class="ix-result" style="margin-top:1.1rem"><h5>' + ixEsc(t.mvSavings) + ": " +
      ixNum(savings) + ' kWh</h5><p>' + ixEsc(t.mvRate) + ": " + emsFmt(rate,1) + "%</p></div></div>";
  } else if(st.tab === "financial"){
    var cumulative = 0, rows = [1,2,3,4,5].map(function(year){
      var share = year <= 2 ? 0.70 : (year <= 4 ? 0.50 : 0.30);
      var esco = r.yearlyBenefit * share + 2500 * 12 * st.stores;
      var client = r.yearlyBenefit - esco;
      cumulative += client;
      return { year: year, share: share, esco: esco, client: client, cumulative: cumulative };
    });
    var maxFin = Math.max.apply(null, rows.map(function(x){ return Math.max(x.esco, x.client, x.cumulative); }).concat([1]));
    html += '<div class="ix-card"><h5>' + ixEsc(t.finTitle) + '</h5><p style="margin-bottom:1.1rem">' +
      ixEsc(t.finDesc) + '</p><div class="ix-bars">' +
      rows.map(function(x){
        return '<div class="ix-bar"><span>Y' + x.year + " · " + Math.round(x.share * 100) + '%</span>' +
          '<div class="track"><div class="fill" style="width:' + Math.max(0, x.cumulative / maxFin * 100) +
          '%"></div></div><output>$' + ixNum(x.cumulative) + "</output></div>";
      }).join("") + '</div><table class="ix-table" style="margin-top:1rem"><thead><tr><th>' + ixEsc(t.year) +
      "</th><th>" + ixEsc(t.esco) + "</th><th>" + ixEsc(t.client) + "</th><th>" + ixEsc(t.cumulative) +
      "</th></tr></thead><tbody>" + rows.map(function(x){
        return "<tr><td>Y" + x.year + "</td><td>$" + ixNum(x.esco) + "</td><td>$" + ixNum(x.client) +
          "</td><td>$" + ixNum(x.cumulative) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  } else {
    html += '<div class="ix-card"><h5>' + ixEsc(t.esgTitle) + '</h5><div class="ix-kpis">' +
      '<div class="ix-kpi"><b>' + emsFmt(r.carbon,1) + ' tCO2e</b><span>' + ixEsc(t.carbon) + "</span></div>" +
      '<div class="ix-kpi"><b>' + ixNum(r.kwhSavedYear) + '</b><span>' + ixEsc(t.kwhSaved) + "</span></div>" +
      '<div class="ix-kpi"><b>0.495</b><span>' + ixEsc(t.carbonCoef) + "</span></div></div>" +
      '<ul class="ix-list"><li>' + ixEsc(t.policy1) + "</li><li>" + ixEsc(t.policy2) + "</li></ul></div>";
  }
  return html + "</div></div>";
}

/* ---------- Fossil Q: brand matrix + Wear OS watch simulator ---------- */
function renderFossil(p){
  var sim = p.interactive, st = IX.fossil_q, data = sim.scenarios;
  var brand = data.brands[st.brand];
  var html = '<div class="ix-stack">';
  html += '<div class="ix-sub"><h4>' + ixL("4-Brand Matrix 矩陣策略", "4-Brand Matrix Strategy", "4-Brand Matrix 矩阵策略") +
    "</h4>" + ixChips(data.brands.map(function(b){ return b.name; }), st.brand, "fossil:brand") +
    '<div class="ix-card"><p class="ix-note">' + ixEsc(brand.scale || "") + "</p><h5 style=\"font-size:1.45rem\">" +
    ixEsc(genLoc(brand.title)) + '</h5><p style="color:var(--gold-soft);font-weight:800;margin-bottom:.6rem">' +
    ixEsc(genLoc(brand.goal)) + "</p><p>" + ixEsc(genLoc(brand.description)) +
    '</p><div class="ix-grid3" style="margin-top:1.1rem">' +
    brand.features.map(function(f){
      return '<div class="ix-card"><h5>' + ixEsc(genLoc(f.label)) + "</h5><p>" + ixEsc(genLoc(f.value)) + "</p></div>";
    }).join("") + "</div></div></div>";
  var screen = "";
  if(st.notice){
    screen = '<div class="watch-notice"><div class="glyph">' + ixEsc(st.notice.icon) + "</div><b>" +
      ixEsc(st.notice.title) + "</b><span>" + ixEsc(st.notice.msg) + "</span></div>";
  } else if(st.screen === "home"){
    screen = '<button type="button" class="watch-screen" data-ix="fossil:screen" data-value="menu" ' +
      'style="background:transparent;border:0;color:inherit;width:100%">' +
      '<span class="brand">FOSSIL Q</span><span class="time">10:09</span>' +
      '<span class="date">MON, JAN 6</span><span style="margin-top:.8rem;color:#7fd6a4">●</span></button>';
  } else if(st.screen === "menu"){
    var menu = [["home","←",genLoc(data.menu.back),"#5a4a50"],["hr","♥",genLoc(data.menu.hr),"#c04a68"],
      ["msg","✉",genLoc(data.menu.msg),"#4a7ac0"],["weather","☀",genLoc(data.menu.weather),"#c07a2d"],
      ["music","♪",genLoc(data.menu.music),"#3f9e63"],["maps","➤",genLoc(data.menu.map),"#6a5acd"]];
    screen = '<div class="watch-screen"><div class="watch-menu">' + menu.map(function(m){
      return '<button type="button" data-ix="fossil:screen" data-value="' + m[0] + '"><i style="background:' +
        m[3] + '">' + m[1] + "</i>" + ixEsc(m[2]) + "</button>";
    }).join("") + "</div></div>";
  } else if(st.screen === "hr"){
    screen = '<button type="button" class="watch-screen" data-ix="fossil:screen" data-value="menu" ' +
      'style="background:transparent;border:0;color:inherit;width:100%"><span class="glyph" style="color:#e88a8a">♥</span>' +
      '<span class="value">72</span><span class="unit">BPM</span></button>';
  } else if(st.screen === "weather"){
    screen = '<button type="button" class="watch-screen" data-ix="fossil:screen" data-value="menu" ' +
      'style="background:transparent;border:0;color:inherit;width:100%"><span class="glyph" style="color:#f0c084">☀</span>' +
      '<span class="value">24°C</span><span class="unit">Taipei</span></button>';
  } else if(st.screen === "msg"){
    screen = '<div class="watch-screen" style="justify-content:flex-start;padding-top:2.6rem">' +
      '<span class="unit" style="margin-bottom:.7rem">' + ixEsc(genLoc(data.menu.msg)) + '</span><div class="watch-list">' +
      data.messages.map(function(m){
        return '<button type="button" data-ix="fossil:screen" data-value="menu"><b>' +
          ixEsc(genLoc(m.sender)) + "</b>" + ixEsc(genLoc(m.text)) + "</button>";
      }).join("") + "</div></div>";
  } else if(st.screen === "music"){
    screen = '<div class="watch-screen"><span class="unit" style="color:#7fd6a4">' +
      ixEsc(genLoc(data.music.title)) + '</span><div class="glyph" style="margin:.6rem 0">♪</div>' +
      '<b style="line-height:1.4">' + ixEsc(data.music.playlist[st.song]) + '</b>' +
      '<span class="unit">My Playlist</span><div class="watch-controls">' +
      '<button type="button" data-ix="fossil:prevSong" aria-label="Previous">⏮</button>' +
      '<button type="button" class="play" data-ix="fossil:play" aria-label="Play / Pause">' +
      (st.playing ? "⏸" : "▶") + "</button>" +
      '<button type="button" data-ix="fossil:nextSong" aria-label="Next">⏭</button></div>' +
      '<button type="button" class="ix-chip" data-ix="fossil:screen" data-value="playlist" style="margin-top:.8rem">' +
      ixL("播放清單", "Playlist", "播放清单") + "</button></div>";
  } else if(st.screen === "playlist"){
    screen = '<div class="watch-screen" style="justify-content:flex-start;padding-top:2.6rem">' +
      '<span class="unit" style="margin-bottom:.7rem">' + ixL("播放清單", "Playlist", "播放清单") +
      '</span><div class="watch-list">' + data.music.playlist.map(function(song, i){
        return '<button type="button" class="' + (i === st.song ? "on" : "") +
          '" data-ix="fossil:song" data-value="' + i + '"><b>' + (i + 1) + ". " + ixEsc(song) + "</b></button>";
      }).join("") + "</div></div>";
  } else if(st.screen === "maps"){
    screen = '<div class="watch-map"><svg viewBox="0 0 300 300" aria-hidden="true">' +
      '<path d="M150 300 V150 H235" stroke="#6a9ae8" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<span class="pin">⌖</span><button type="button" class="bar" data-ix="fossil:screen" data-value="menu" ' +
      'style="border:0;color:inherit;width:100%;cursor:pointer"><b>➤ ' + ixEsc(genLoc(data.map.dist)) +
      "</b><span>" + ixEsc(genLoc(data.map.dir)) + " · " + ixEsc(genLoc(data.map.dest)) + "</span></button></div>";
  }
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.title)) + '</h4><div class="watch-wrap"><div class="watch" role="img" ' +
    'aria-label="Wear OS watch simulator">' + screen + '</div><div>' +
    sim.options.map(function(o){
      return '<button type="button" class="ix-option" data-ix="fossil:button" data-value="' + o.value +
        '"><b>' + ixEsc(genLoc(o.label)) + "</b><span>" + ixEsc(genLoc(o.result)) + "</span></button>";
    }).join("") + '<p class="ix-note">' +
    ixL("也可以直接點錶面與應用圖示操作。", "You can also tap the watch face and app icons.", "也可以直接点表面与应用图示操作。") +
    "</p></div></div></div></div>";
  return html;
}

/* ---------- Foundation: empathy transformation simulator ---------- */
function renderFoundation(p){
  var sim = p.interactive, st = IX.foundation;
  var sc = sim.scenarios[st.step], picked = st.picked[st.step];
  var metrics = sim.metrics[genLang()] || sim.metrics.zh;
  var html = '<div class="ix-sub"><div class="ix-nums">' + sim.scenarios.map(function(_, i){
      return '<button type="button" class="' + (i === st.step ? "on" : (st.picked[i] != null ? "done" : "")) +
        '" data-ix="foundation:step" data-value="' + i + '">' + (i + 1) + "</button>";
    }).join("") + '</div><div class="ix-card" style="margin-bottom:1rem"><p style="color:#fff6f0;font-weight:700">' +
    ixEsc(genLoc(sc.question)) + "</p></div>" +
    sc.options.map(function(o, i){
      return '<button type="button" class="ix-option' + (picked === i ? " on" : "") +
        '" data-ix="foundation:pick" data-value="' + i + '"><b>' + ixEsc(genLoc(o.label)) +
        "</b><span>" + ixEsc(genLoc(o.text)) + "</span></button>";
    }).join("");
  if(picked != null){
    var o = sc.options[picked];
    html += '<div class="ix-result" style="margin-top:1rem"><p>' + ixEsc(genLoc(o.impact)) + "</p>" +
      ixMeter(metrics.stress, o.result.stress, "stress") + ixMeter(metrics.warmth, o.result.warmth, "warmth") + "</div>";
  }
  html += '<div class="ix-navrow"><button type="button" class="ix-chip" data-ix="foundation:prev"' +
    (st.step === 0 ? " disabled" : "") + ">" + ixL("上一情境", "Previous", "上一情境") + "</button>" +
    '<button type="button" class="ix-chip" data-ix="foundation:next"' +
    (st.step >= sim.scenarios.length - 1 ? " disabled" : "") + ">" + ixL("下一情境", "Next", "下一情境") +
    "</button></div></div>";
  return html;
}

/* ---------- GCP: learning-mode radar + GSP Library demo ---------- */
var GSP_LABS = [{"key": "GSP329", "label": {"zh": "GSP329｜機器學習 API", "en": "GSP329 | Machine Learning APIs", "cn": "GSP329｜机器学习 API"}, "beginner": {"zh": "學習目標：把圖片中的文字擷取、翻譯後儲存。依序認識 Cloud Storage、Vision API、Translation API 與 BigQuery；完成 Python 處理流程，再檢查 BigQuery 的語言統計。", "en": "Learning goal: extract and translate text from images. Understand Cloud Storage, Vision API, Translation API and BigQuery; complete the Python workflow and verify the language counts in BigQuery.", "cn": "学习目标：把图片中的文字提取、翻译后储存。依序认识 Cloud Storage、Vision API、Translation API 与 BigQuery；完成 Python 处理流程，再检查 BigQuery 的语言统计。"}, "expert": {"zh": "重點：確認服務帳戶所需權限，串接 Vision 文字辨識及語系辨識、Translation 翻譯、Cloud Storage 存檔，最後寫入 BigQuery 並驗證各語言筆數。", "en": "Focus: configure required service-account access, integrate Vision text and locale detection, Translation, Cloud Storage output and BigQuery ingestion; validate record counts by locale.", "cn": "重点：确认服务账户所需权限，串接 Vision 文字识别及语言识别、Translation 翻译、Cloud Storage 存档，最后写入 BigQuery 并验证各语言笔数。"}}, {"key": "GSP294", "label": {"zh": "GSP294｜REST API 入門", "en": "GSP294 | Introduction to APIs", "cn": "GSP294｜REST API 入门"}, "beginner": {"zh": "學習目標：理解 API、HTTP 方法、Endpoint 與 OAuth 2.0。以 JSON 描述資源設定，透過 REST API 建立 Cloud Storage Bucket 並上傳圖片，確認結果。", "en": "Learning goal: understand APIs, HTTP methods, endpoints and OAuth 2.0. Define a resource with JSON, create a Cloud Storage bucket through REST, upload an image and verify the result.", "cn": "学习目标：理解 API、HTTP 方法、Endpoint 与 OAuth 2.0。以 JSON 描述资源设定，通过 REST API 建立 Cloud Storage Bucket 并上传图片，确认结果。"}, "expert": {"zh": "重點：區分身分驗證與授權，確認 OAuth Scope、JSON Request Body、POST Endpoint 及 Content-Type，檢查 API 回應與實際儲存物件是否一致。", "en": "Focus: distinguish authentication from authorization; check OAuth scope, JSON request body, POST endpoint and content type; verify API responses against stored objects.", "cn": "重点：区分身份验证与授权，确认 OAuth Scope、JSON Request Body、POST Endpoint 及 Content-Type，检查 API 回应与实际储存对象是否一致。"}}, {"key": "GSP499", "label": {"zh": "GSP499｜IAP 身分驗證", "en": "GSP499 | Identity-Aware Proxy", "cn": "GSP499｜IAP 身份验证"}, "beginner": {"zh": "學習目標：將 Python 網頁應用部署至 Cloud Run，再用 IAP 控制存取。理解登入、授權與身分驗證的差異，測試指定使用者能否安全使用服務。", "en": "Learning goal: deploy a Python web app on Cloud Run and use IAP to control access. Understand login, authorization and identity verification, then test authorized access.", "cn": "学习目标：将 Python 网页应用部署至 Cloud Run，再用 IAP 控制存取。理解登录、授权与身份验证的差异，测试指定用户能否安全使用服务。"}, "expert": {"zh": "重點：檢查 IAP 與 IAM 角色、Cloud Run 呼叫權及 JWT 簽章與 Audience，確認應用程式僅信任已驗證的身分資料。", "en": "Focus: check IAP and IAM roles, Cloud Run invocation rights, JWT signature and audience; ensure the app trusts only verified identity information.", "cn": "重点：检查 IAP 与 IAM 角色、Cloud Run 调用权限及 JWT 签章与 Audience，确认应用程序仅信任已验证的身份资料。"}}];
var GSP_CASES = [
  { key: "permission", label: { zh: "403 權限不足", en: "403 Permission Denied", cn: "403 权限不足" },
    beginner: { zh: "先確認你登入的是正確的 Google 帳號與專案，再請專案管理員檢查你的 IAM 角色是否包含需要的權限。",
      en: "Confirm the Google account and project first, then ask a project admin to check whether your IAM role includes the required permission.",
      cn: "先确认你登入的是正确的 Google 帐号与项目，再请项目管理员检查你的 IAM 角色是否包含需要的权限。" },
    expert: { zh: "檢查 Policy Analyzer 與 audit log 的 principal / permission / resource，確認是專案、資料夾或組織層級的 policy 阻擋，並以最小權限原則補上 custom role。",
      en: "Use Policy Analyzer and audit logs (principal / permission / resource) to locate the blocking policy level, then grant a least-privilege custom role.",
      cn: "检查 Policy Analyzer 与 audit log 的 principal / permission / resource，确认是项目、资料夹或组织层级的 policy 阻挡，并以最小权限原则补上 custom role。" } },
  { key: "quota", label: { zh: "Quota 超額", en: "Quota Exceeded", cn: "Quota 超额" },
    beginner: { zh: "到 IAM & Admin 的 Quotas 頁面查看是哪一項配額用完，刪除不用的資源，或申請提高配額。",
      en: "Open IAM & Admin → Quotas to see which quota is exhausted, delete unused resources, or request an increase.",
      cn: "到 IAM & Admin 的 Quotas 页面查看是哪一项配额用完，删除不用的资源，或申请提高配额。" },
    expert: { zh: "比對 region / zone 層級 quota 與目前用量，檢查是否有殭屍資源占用；申請增額時附上用量趨勢與預估峰值。",
      en: "Compare regional/zonal quota against usage, hunt zombie resources, and attach usage trends plus forecast peaks to the increase request.",
      cn: "比对 region / zone 层级 quota 与目前用量，检查是否有僵尸资源占用；申请增额时附上用量趋势与预估峰值。" } },
  { key: "billing", label: { zh: "Billing 未啟用", en: "Billing Not Enabled", cn: "Billing 未启用" },
    beginner: { zh: "確認專案已連結有效的帳單帳戶，且付款方式沒有過期或被銀行拒絕。",
      en: "Make sure the project is linked to an active billing account and the payment method is valid.",
      cn: "确认项目已连结有效的帐单帐户，且付款方式没有过期或被银行拒绝。" },
    expert: { zh: "檢查 billing account 狀態、專案連結與預算警示；若是組織政策限制，確認 constraints/billing 相關設定。",
      en: "Check billing account state, project linkage and budget alerts; if org policy is involved, review billing constraints.",
      cn: "检查 billing account 状态、项目连结与预算警示；若是组织政策限制，确认 constraints/billing 相关设定。" } },
  { key: "deploy", label: { zh: "部署失敗", en: "Deployment Failed", cn: "部署失败" },
    beginner: { zh: "先看部署 log 的第一個錯誤訊息，通常是 API 未啟用、權限不足或設定值打錯。",
      en: "Read the first error in the deployment log — usually a disabled API, missing permission, or a typo in configuration.",
      cn: "先看部署 log 的第一个错误讯息，通常是 API 未启用、权限不足或设定值打错。" },
    expert: { zh: "以 log 的 error code 回溯 service account 權限、API 啟用狀態與 region 可用性，並把修復步驟寫回 runbook。",
      en: "Trace the error code back to service-account permissions, API enablement and regional availability, then write the fix into the runbook.",
      cn: "以 log 的 error code 回溯 service account 权限、API 启用状态与 region 可用性，并把修复步骤写回 runbook。" } }
];
function renderGcp(p){
  var sim = p.interactive, st = IX.gcp_learner;
  var subjects = sim.subjects[genLang()] || sim.subjects.zh;
  var keys = Object.keys(subjects);
  var mode = sim.options[st.mode];
  var html = '<div class="ix-stack"><div class="ix-sub">' +
    ixChips(sim.options.map(function(o){ return genLoc(o.label); }), st.mode, "gcp:mode") +
    radarBlock(keys.map(function(k){ return subjects[k]; }),
      [{ name: genLoc(mode.label), values: keys.map(function(k){ return mode.scores[k]; }),
        color: "#e8b06a", fill: "rgba(232,176,106,.28)" }]) +
    ixMeter(ixL("示意效率指數", "Illustrative Efficiency Index", "示意效率指数") + " · " + genLoc(mode.label),
      parseInt(mode.efficiencyIndex, 10), "warmth") + "</div>";
  var themes = [["dark", ixL("深色", "Dark", "深色")], ["light", ixL("淺色", "Light", "浅色")], ["cyber", ixL("賽博龐克", "Cyberpunk", "赛博朋克")], ["chiikawa", ixL("吉伊卡哇", "Chiikawa", "吉伊卡哇")], ["ghibli", ixL("吉卜力", "Ghibli", "吉卜力")]];
  var models = ["Gemini 3.0 Pro (Future)", "Gemini 2.5 Flash", "Gemini 1.5 Pro", "Gemini 1.5 Flash"];
  var model = st.gspModel || models[1];
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.demo.title)) + '</h4><p class="ix-desc">' +
    ixEsc(genLoc(sim.demo.desc)) + '</p><div class="gsp-demo" data-theme="' + st.gspTheme + '">' +
    '<div class="ix-tabs">' + themes.map(function(th){
      return '<button type="button" class="ix-chip' + (st.gspTheme === th[0] ? " on" : "") +
        '" data-ix="gcp:theme" data-value="' + th[0] + '">' + ixEsc(th[1]) + "</button>";
    }).join("") + "</div>" +
    '<div class="ix-field"><label for="gsp-model">' + ixL("選擇 Gemini 模型（原版選項示意）", "Select Gemini Model (original options)", "选择 Gemini 模型（原版选项示意）") + '</label><select id="gsp-model" data-ix-input="gcp:model">' + models.map(function(m){return '<option' + (m === model ? ' selected' : '') + '>' + ixEsc(m) + '</option>';}).join("") + '</select></div>' +
    '<div class="ix-field"><label for="gsp-query">' + ixL("輸入 GSP Lab 編號或問題", "Enter a GSP Lab ID or issue", "输入 GSP Lab 编号或问题") + '</label><textarea id="gsp-query" data-ix-input="gcp:query" placeholder="GSP329 / GSP294 / GSP499">' + ixEsc(st.gspQuery) + '</textarea></div>' +
    '<div class="ix-tabs">' + GSP_LABS.map(function(c){ return '<button type="button" class="ix-chip' + ((st.gspQuery||'').trim().toUpperCase() === c.key ? ' on' : '') + '" data-ix="gcp:lab" data-value="' + c.key + '">' + ixEsc(genLoc(c.label)) + '</button>'; }).join("") + '</div>' +
    '<div class="ix-tabs"><button type="button" class="ix-chip' + (st.gspFormat === 'notion' ? ' on' : '') + '" data-ix="gcp:format" data-value="notion">' + ixL("Notion 筆記", "Notion Note", "Notion 笔记") + '</button><button type="button" class="ix-chip' + (st.gspFormat === 'markdown' ? ' on' : '') + '" data-ix="gcp:format" data-value="markdown">' + ixL("Markdown 筆記", "Markdown Note", "Markdown 笔记") + '</button></div>';
  if(st.gspResult && st.gspFormat){
    var lab = GSP_LABS.find(function(c){ return c.key === st.gspResult; });
    var heading = lab ? genLoc(lab.label) : ixL("示意學習筆記", "Sample Learning Note", "示意学习笔记");
    var note = lab ? genLoc(lab.beginner) : ixL("此展示僅收錄三個範例：GSP329、GSP294、GSP499。請選擇一個 Lab 體驗筆記輸出。", "This demo contains three examples: GSP329, GSP294 and GSP499. Select one to preview note output.", "此展示仅收录三个范例：GSP329、GSP294、GSP499。请选择一个 Lab 体验笔记输出。");
    var detail = lab ? genLoc(lab.expert) : "";
    var format = st.gspFormat === "markdown" ? "Markdown" : "Notion";
    var goal = ixL("學習目標", "Learning objectives", "学习目标"), focus = ixL("實作重點", "Practice focus", "实作重点");
    st.gspCopyText = st.gspFormat === "markdown" ? "# " + heading + "\n\n## " + goal + "\n" + note + "\n\n## " + focus + "\n" + detail : heading + "\n\n" + goal + "\n" + note + "\n\n" + focus + "\n" + detail;
    html += '<div class="gsp-result"><h5>' + ixEsc(format + ' · ' + heading) + '</h5>' + (st.gspFormat === "markdown" ? '<pre style="white-space:pre-wrap;overflow-wrap:anywhere">' + ixEsc(st.gspCopyText) + '</pre>' : '<p><strong>' + ixEsc(goal) + '</strong><br>' + ixEsc(note) + '</p><p><strong>' + ixEsc(focus) + '</strong><br>' + ixEsc(detail) + '</p>') + '<button type="button" class="ix-chip" data-ix="gcp:copy">' + (st.gspCopied ? ixL("已複製", "Copied", "已复制") : ixL("複製內容", "Copy Note", "复制内容")) + '</button></div>';
  }
  return html + "</div></div></div>";
}

/* ---------- Galaxy: course tabs + S Pen drawing canvas ---------- */
function renderGalaxy(p){
  var sim = p.interactive, st = IX.learn_with_galaxy;
  var cat = sim.options[st.cat];
  var colors = [["#202124","Black"],["#1428a0","Samsung Blue"],["#dc2626","Red"],["#9ca3af","Pencil"]];
  var html = '<div class="ix-stack"><div class="ix-sub">' +
    ixChips(sim.options.map(function(o){ return genLoc(o.label); }), st.cat, "galaxy:cat") +
    '<div class="ix-card"><h5>' + ixEsc(genLoc(cat.title)) + '</h5><div class="ix-grid3" style="margin:1rem 0">' +
    cat.courses.map(function(c){
      return '<div class="ix-card"><p class="ix-note">' + ixEsc(c.level) + "</p><h5>" +
        ixEsc(genLoc(c.name)) + "</h5><p>" + ixEsc(genLoc(c.desc)) + "</p></div>";
    }).join("") + '</div><p class="quote" style="font-family:var(--serif);color:var(--gold-soft)">' +
    ixEsc(genLoc(cat.scenario)) + "</p></div></div>";
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.title)) + '</h4><div class="ix-canvas-tools">' +
    colors.map(function(c){
      return '<button type="button" class="ix-swatch' + (st.tool === "pen" && st.color === c[0] ? " on" : "") +
        '" style="background:' + c[0] + '" data-ix="galaxy:color" data-value="' + c[0] +
        '" aria-label="' + c[1] + '"></button>';
    }).join("") +
    '<button type="button" class="ix-chip' + (st.tool === "eraser" ? " on" : "") +
      '" data-ix="galaxy:eraser">' + ixL("橡皮擦", "Eraser", "橡皮擦") + "</button>" +
    '<button type="button" class="ix-chip" data-ix="galaxy:clear">' +
      ixEsc(genLoc(sim.canvas.clear)) + "</button></div>" +
    '<canvas id="galaxy-canvas" class="ix-canvas" width="960" height="540" aria-label="S Pen drawing canvas"></canvas>' +
    '<p class="ix-note" style="margin-top:.7rem">' + ixEsc(genLoc(sim.canvas.hint)) + " · SAMSUNG NOTE</p></div></div>";
  return html;
}
function initGalaxyCanvas(){
  var canvas = document.getElementById("galaxy-canvas");
  if(!canvas) return;
  var ctx = canvas.getContext("2d"), st = IX.learn_with_galaxy, drawing = false, last = null;
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if(st.drawing){
    var img = new Image();
    img.onload = function(){ ctx.drawImage(img, 0, 0, canvas.width, canvas.height); };
    img.src = st.drawing;
  }
  function pos(e){
    var rect = canvas.getBoundingClientRect();
    return [(e.clientX - rect.left) * canvas.width / rect.width,
            (e.clientY - rect.top) * canvas.height / rect.height];
  }
  canvas.addEventListener("pointerdown", function(e){
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    drawing = true; last = pos(e);
    ctx.globalCompositeOperation = st.tool === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = st.color; ctx.lineWidth = st.tool === "eraser" ? 34 : 5;
    ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(last[0] + .1, last[1] + .1); ctx.stroke();
  });
  canvas.addEventListener("pointermove", function(e){
    if(!drawing) return;
    var p = pos(e);
    ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
    last = p;
  });
  function stop(){
    if(!drawing) return;
    drawing = false;
    try { st.drawing = canvas.toDataURL(); } catch(err) { st.drawing = null; }
  }
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
}

/* ---------- Resume: interview-to-portfolio prompt studio ---------- */
var RESUME_STUDIO = {
  goal:[["career","求職作品集","Career portfolio","求职作品集"],["research","研究展示","Research showcase","研究展示"],["skills","技能與作品","Skills & work","技能与作品"]],
  style:[["bento","Bento Grid","Bento Grid","Bento Grid"],["editorial","Editorial 極簡","Editorial minimal","Editorial 极简"],["tech","Dark Tech","Dark Tech","Dark Tech"]],
  host:[["github","GitHub Pages","GitHub Pages","GitHub Pages"],["static","免費靜態網站託管","Free static hosting","免费静态网站托管"],["local","本機預覽","Local preview","本机预览"]],
  phase:[["interview","01 AI 訪談","01 AI Interview","01 AI 访谈"],["database","02 資料庫","02 Knowledge Base","02 资料库"],["build","03 網站開發","03 Build","03 网站开发"],["review","04 驗收","04 Review","04 验收"],["deploy","05 部署","05 Deploy","05 部署"]]
};
function studioLoc(row){return ixL(row[1],row[2],row[3]);}
function studioChoice(k,v){return RESUME_STUDIO[k].find(function(o){return o[0]===v;})||RESUME_STUDIO[k][0];}
function studioPrompt(st){
  var goal=studioLoc(studioChoice("goal",st.goal)), style=studioLoc(studioChoice("style",st.style)), host=studioLoc(studioChoice("host",st.host));
  var topic=(st.topic||"").trim()||ixL("［填寫研究主題或代表作品］","[Enter research topic or representative work]","［填写研究主题或代表作品］");
  var intro=ixL("目標："+goal+"\n主題："+topic+"\n","Goal: "+goal+"\nTopic: "+topic+"\n","目标："+goal+"\n主题："+topic+"\n");
  var steps={
    interview:ixL("你是職涯訪談與教學設計助理。\n以大學生／新鮮人為對象，一次只問一題，逐步了解自我介紹、學習經歷、研究動機、研究方法、實作作品、個人貢獻與結果。追問具體例子及可公開的證據；無法確認時標示待補，不捏造資料。\n訪談結束後，請我確認摘要，再整理成可重複使用的個人資料庫。","Act as a career interviewer and learning designer.\nAsk a university student one question at a time about their introduction, learning experience, research motivation, methods, practical work, contribution and results. Ask for concrete examples and publishable evidence. Mark gaps; do not invent facts.\nAfter the interview, request approval of the summary before preparing a reusable personal knowledge base.","你是职业访谈与教学设计助理。\n以大学生／职场新人为对象，一次只问一题，逐步了解自我介绍、学习经历、研究动机、研究方法、实作作品、个人贡献与结果。追问具体例子及可公开的证据；无法确认时标示待补，不捏造资料。\n访谈结束后，请我确认摘要，再整理成可重复使用的个人资料库。"),
    database:ixL("請將已確認的訪談資料整理成 Markdown 或 Notion 可匯入的資料庫。\n欄位：主題｜類型｜背景｜我的行動｜工具／技術｜成果｜證據來源｜可否公開｜待確認項目。\n區分個人與團隊貢獻，移除私密資料。列出缺漏，再根據資料庫規劃首頁、自我介紹、研究與作品頁、聯絡方式。","Organize confirmed interview notes into a Markdown or Notion-ready knowledge base.\nFields: topic | type | context | my actions | tools | outcomes | evidence | public permission | open questions.\nDistinguish individual and team contributions and remove private data. List gaps; propose home, about, research/work and contact pages using only these records.","请将已确认的访谈资料整理成 Markdown 或 Notion 可导入的资料库。\n字段：主题｜类型｜背景｜我的行动｜工具／技术｜成果｜证据来源｜能否公开｜待确认项目。\n区分个人与团队贡献，移除私密资料。列出缺漏，再根据资料库规划首页、自我介绍、研究与作品页、联络方式。"),
    build:ixL("你是前端開發與 UI/UX 設計夥伴。\n以確認後的資料庫作為唯一內容來源。採用 "+style+" 視覺方向，規劃清楚的導覽、個人 Hero、研究與作品、能力、聯絡區。先提出頁面架構與設計規格，確認後分階段開發。\n使用 HTML/CSS/JS 靜態網站，Mobile-first、語意化 HTML、鍵盤可操作、清楚對比、相對路徑，避免不必要的套件。不得捏造作品資料或嵌入 API Key。提供可本機預覽的成品與 README。","Act as a frontend and UI/UX partner.\nUse the confirmed database as the sole content source. Design in "+style+" with clear navigation, a personal hero, research/work, skills and contact. Propose the structure and design specification first; implement in stages after approval.\nBuild a static HTML/CSS/JS site with mobile-first design, semantic HTML, keyboard access, accessible contrast and relative paths. Avoid unnecessary dependencies, invented facts and embedded API keys. Deliver a local preview and README.","你是前端开发与 UI/UX 设计伙伴。\n以确认后的资料库作为唯一内容来源。采用 "+style+" 视觉方向，规划清楚的导航、个人 Hero、研究与作品、能力、联络区。先提出页面架构与设计规格，确认后分阶段开发。\n使用 HTML/CSS/JS 静态网站，Mobile-first、语义化 HTML、键盘可操作、清楚对比、相对路径，避免不必要的套件。不得捏造作品资料或嵌入 API Key。提供可本机预览的成品与 README。"),
    review:ixL("請以招募主管與 QA 的角度驗收作品集；不要直接改動未指定內容。\n核對：1. 每筆資料與證據一致；2. 手機／桌面排版、無溢出；3. 導覽、連結、按鈕可用；4. 鍵盤與文字對比；5. 沒有私密資料、金鑰或假數據。\n列出問題、優先順序與修正方式。修正後重新測試，回報實際結果，未測試不得標示通過。","Review as a hiring manager and QA reviewer; do not change unrelated content.\nCheck: 1. Claims match evidence; 2. Mobile and desktop layout without overflow; 3. Navigation, links and buttons work; 4. Keyboard access and contrast; 5. No private data, keys or invented figures.\nList issues, priorities and fixes. Retest and report actual results; never mark untested items as passed.","请以招募主管与 QA 的角度验收作品集；不要直接改动未指定内容。\n核对：1. 每笔资料与证据一致；2. 手机／桌面排版、无溢出；3. 导航、链接、按钮可用；4. 键盘与文字对比；5. 没有私密资料、密钥或假数据。\n列出问题、优先顺序与修正方式。修正后重新测试，回报实际结果，未测试不得标示通过。"),
    deploy:ixL("部署目標："+host+"。\n請檢查網站是否可靜態部署，確認入口檔、資源路徑與 README，說明免費方案限制及公開風險。"+(st.host==="github"?" GitHub Free 的 Pages 需使用公開儲存庫；先確認資料可公開，再說明 Settings → Pages、來源分支及網址驗證。":st.host==="local"?" 示範本機啟動及跨裝置測試，不發布至網路。":" 比較適用的免費方案與配額，經確認後再提供步驟。")+"\n不自動付費或發布；待我確認後才部署，檢查實際網址、頁面及資源載入。","Target: "+host+".\nCheck static hosting readiness: entry file, asset paths and README. Explain free-plan limits and public exposure."+(st.host==="github"?" GitHub Free requires a public repository for Pages. Confirm that content can be public, then explain Settings → Pages, source branch and URL checks.":st.host==="local"?" Demonstrate local preview and responsive checks without publishing online.":" Compare appropriate free plans and quotas; provide steps after approval.")+"\nDo not pay or publish automatically; deploy only after approval, then verify the live URL, pages and assets.","部署目标："+host+"。\n请检查网站是否可静态部署，确认入口文件、资源路径与 README，说明免费方案限制及公开风险。"+(st.host==="github"?" GitHub Free 的 Pages 需使用公开仓库；先确认资料可公开，再说明 Settings → Pages、来源分支及网址验证。":st.host==="local"?" 示范本机启动及跨设备测试，不发布至网络。":" 比较适用的免费方案与配额，经确认后再提供步骤。")+"\n不自动付费或发布；待我确认后才部署，检查实际网址、页面及资源加载。")
  }; return intro+"\n"+(steps[st.phase]||steps.interview);
}
function renderResume(p){
  var st=IX.resume_creation, sim=p.interactive;
  st.goal=st.goal||"career";st.style=st.style||"bento";st.host=st.host||"github";st.phase=st.phase||"interview";
  function opts(key,label){
    return '<div class="rsp-group"><h5>'+ixEsc(label)+'</h5><div class="ix-tabs">'+RESUME_STUDIO[key].map(function(o){return '<button type="button" class="ix-chip'+(st[key]===o[0]?" on":"")+'" aria-pressed="'+(st[key]===o[0])+'" data-ix="resume:studio" data-value="'+key+':'+o[0]+'">'+ixEsc(studioLoc(o))+'</button>';}).join("")+'</div></div>';
  }
  var html='<div class="ix-stack resume-studio"><div class="ix-sub"><div class="ix-tabs">'+[["prompt",ixL("Prompt Studio","Prompt Studio","Prompt Studio")],["chat",ixL("AI 訪談示範","AI Interview Demo","AI 访谈示范")]].map(function(t){return '<button type="button" class="ix-chip'+(st.tab===t[0]?" on":"")+'" data-ix="resume:tab" data-value="'+t[0]+'">'+ixEsc(t[1])+'</button>';}).join("")+'</div>';
  if(st.tab==="chat"){
    var shown=sim.chatReplay.slice(0,st.chatStep);
    return html+'<p class="ix-note">'+ixL("示意對話，並非學生訪談紀錄。","Illustrative conversation, not a student interview transcript.","示意对话，并非学生访谈记录。")+'</p><div class="ix-chat" id="resume-chat">'+(shown.length?shown.map(function(m){return '<div class="ix-msg '+m.role+'"><b>'+ (m.role==="user"?ixL("學生","Student","学生"):"AI Agent")+'</b>'+ixEsc(genLoc(m.text))+'</div>';}).join(""):'<p class="ix-note">'+ixL("按下播放，體驗 AI 如何逐題訪談。","Press play to see AI interview one question at a time.","按下播放，体验 AI 如何逐题访谈。")+'</p>')+'</div><div class="ix-navrow"><button type="button" class="ix-chip on" data-ix="resume:chatPlay">'+(st.chatPlaying?ixL("暫停","Pause","暂停"):ixL("播放訪談","Play interview","播放访谈"))+'</button><button type="button" class="ix-chip" data-ix="resume:chatReset">'+ixL("重置","Reset","重置")+'</button></div></div></div>';
  }
  var topic=(st.topic||"").trim()||ixL("我的研究與作品","My Research & Work","我的研究与作品");
  html+='<div class="rsp-head"><span>PORTFOLIO WORKSPACE</span><h4>'+ixL("建立自己的作品集","Build your own portfolio","建立自己的作品集")+'</h4><p>'+ixL("設定目標與視覺方向，生成可複製到 AI 開發工具的 Prompt。","Set the goal and visual direction, then generate prompts for an AI coding tool.","设定目标与视觉方向，生成可复制到 AI 开发工具的 Prompt。")+'</p></div><div class="rsp-grid"><div class="rsp-config">'+opts("goal",ixL("01 作品集用途","01 Portfolio goal","01 作品集用途"))+opts("style",ixL("02 視覺風格","02 Visual style","02 视觉风格"))+opts("host",ixL("03 部署方式","03 Deployment","03 部署方式"))+'<div class="ix-field"><label for="rsp-topic">'+ixL("研究主題／代表作品（選填）","Research topic / work (optional)","研究主题／代表作品（选填）")+'</label><input id="rsp-topic" type="text" maxlength="120" data-ix-input="resume:topic" value="'+ixEsc(st.topic||"")+'" placeholder="'+ixEsc(ixL("例如：連鎖咖啡店的行銷策略","e.g. Coffee chain marketing strategy","例如：连锁咖啡店的营销策略"))+'"></div><button class="ix-chip on" type="button" data-ix="resume:refresh">'+ixL("更新工作區","Update workspace","更新工作区")+'</button></div><div><p class="ix-note">'+ixL("視覺方向預覽（示意）","Visual direction preview (mockup)","视觉方向预览（示意）")+'</p><div class="rsp-preview rsp-'+st.style+'"><div class="rsp-top"><b>PORTFOLIO.</b><span>ABOUT · WORK · CONTACT</span></div><div class="rsp-hero"><span>'+ixEsc(studioLoc(studioChoice("goal",st.goal)))+'</span><h4>'+ixEsc(topic)+'</h4><p>'+ixL("以作品展現實作能力","Show skills through work","以作品展现实作能力")+'</p></div><div class="rsp-cards"><div><b>01</b><span>'+ixL("個人介紹","About","个人介绍")+'</span></div><div><b>02</b><span>'+ixL("研究主題","Research","研究主题")+'</span></div><div><b>03</b><span>'+ixL("學習作品","Work","学习作品")+'</span></div></div></div><p class="ix-note">'+ixEsc(studioLoc(studioChoice("style",st.style)))+' · '+ixEsc(studioLoc(studioChoice("host",st.host)))+'</p></div></div><div class="rsp-steps">'+opts("phase",ixL("AI 工作流程｜選擇階段","AI workflow | choose a stage","AI 工作流程｜选择阶段"))+'</div>';
  st.promptText=studioPrompt(st);
  html+='<div class="rsp-output"><div class="rsp-output-head"><strong>'+ixEsc(studioLoc(studioChoice("phase",st.phase)))+'</strong><button type="button" class="ix-chip on" data-ix="resume:copy">'+(st.copied?ixL("已複製","Copied","已复制"):ixL("複製 Prompt","Copy Prompt","复制 Prompt"))+'</button></div><pre class="rsp-prompt">'+ixEsc(st.promptText)+'</pre></div><p class="ix-note">'+ixL("範例由本頁選項生成，可貼到 Codex、Claude Code 或其他 AI 開發工具；不會自動呼叫 AI、發布網站或儲存個資。","Generated locally from selections; paste into Codex, Claude Code or another AI coding tool. This demo does not call AI, publish a site or store personal information.","范例由本页选项生成，可贴到 Codex、Claude Code 或其他 AI 开发工具；不会自动调用 AI、发布网站或储存个人资料。")+'</p></div></div>'; return html;
}

function resumeChatTick(p, gen){
  var st = IX.resume_creation;
  if(!st.chatPlaying || gen !== st.chatGen) return;
  if(st.chatStep >= p.interactive.chatReplay.length){ st.chatPlaying = false; refreshGenericSim(); return; }
  st.chatStep += 1;
  refreshGenericSim();
  var box = document.getElementById("resume-chat");
  if(box) box.scrollTop = box.scrollHeight;
  if(st.chatStep < p.interactive.chatReplay.length) ixLater(function(){ resumeChatTick(p, gen); }, 1500);
  else { st.chatPlaying = false; refreshGenericSim(); }
}

/* ---------- SSS: role radar + modules + timed pitch simulator ---------- */
var SSS_ROLE_KEYS = ["Newcomer","Senior Sales","Telecom Training","Store Manager",
  "General Manager","Purchasing","Samsung Sales","Samsung TTT"];
function renderSss(p){
  var sim = p.interactive, st = IX.sss_master_trainer;
  var labels = sim.roleRadar.roles[genLang()] || sim.roleRadar.roles.zh;
  var roleIdx = SSS_ROLE_KEYS.indexOf(st.role);
  var roleData = (SSS_ROLES[genLang()] || SSS_ROLES.zh)[st.role];
  var html = '<div class="ix-stack"><div class="ix-sub"><h4>' + ixEsc(genLoc(sim.roleRadar.title)) +
    '</h4><p class="ix-desc">' + ixEsc(genLoc(sim.roleRadar.note)) + "</p>" +
    ixChips(labels, roleIdx, "sss:role") +
    '<div class="ix-grid2"><div>' + radarBlock(roleData.subjects,
      [{ name: labels[roleIdx], values: roleData.values, color: "#e8b06a", fill: "rgba(232,176,106,.28)" }]) +
    '</div><div class="ix-stack" style="gap:.8rem"><h5 style="margin:0;font-family:var(--serif);color:#fff6f0">' +
    ixL("新機培訓模組", "Launch Training Modules", "新机培训模组") + " · " + ixEsc(labels[roleIdx]) + "</h5>" +
    roleData.courses.map(function(c){
      return '<div class="ix-card ix-course"><p style="color:#fff6f0;font-weight:700">' + ixEsc(c.name) +
        '</p><div class="ix-tags"><span>' + ixEsc(c.type) + "</span><span>" + ixEsc(c.tag) + "</span></div></div>";
    }).join("") + "</div></div></div>";
  html += '<div class="ix-sub"><h4>' + ixEsc(genLoc(sim.title)) + '</h4><p class="ix-desc">' +
    ixEsc(genLoc(sim.description)) + "</p>";
  if(st.game === "intro"){
    html += '<button type="button" class="ix-chip on" data-ix="sss:start">' +
      ixL("開始挑戰", "Start Challenge", "开始挑战") + "</button>";
  } else if(st.game === "result"){
    var win = st.score === sim.scenarios.length;
    html += '<div class="ix-result" style="text-align:center"><h5 style="font-size:1.7rem">' +
      ixEsc(genLoc(win ? sim.result.success : sim.result.fail)) + "</h5><p>" +
      ixEsc(genLoc(win ? sim.result.successDesc : sim.result.failDesc)) + '</p>' +
      '<div class="ix-kpi" style="max-width:14rem;margin:1rem auto"><b>' + st.score + " / " +
      sim.scenarios.length + '</b><span>' + ixL("成交分數", "Score", "成交分数") + "</span></div>" +
      '<button type="button" class="ix-chip on" data-ix="sss:start">' + ixEsc(genLoc(sim.result.retry)) +
      "</button></div>";
  } else {
    var sc = sim.scenarios[st.q];
    html += '<div class="ix-kpis" style="grid-template-columns:1fr 1fr">' +
      '<div class="ix-kpi"><b id="sss-time">' + st.time + 's</b><span>' +
      ixL("剩餘時間", "Time Left", "剩余时间") + "</span></div>" +
      '<div class="ix-kpi"><b>' + st.score + '</b><span>' + ixL("成交分數", "Score", "成交分数") +
      "</span></div></div>" +
      '<div class="ix-card" style="margin-bottom:1rem"><p class="ix-note">' + ixEsc(genLoc(sc.customer)) +
      '</p><p style="color:#fff6f0;font-weight:700;margin-top:.4rem">「' + ixEsc(genLoc(sc.objection)) + '」</p></div>';
    if(st.feedback){
      html += '<div class="ix-result" style="text-align:center"><h5 style="font-size:1.8rem">' +
        (st.feedback === "success" ? "DEAL!" : "OOPS...") + "</h5></div>";
    } else {
      html += sc.options.map(function(o, i){
        return '<button type="button" class="ix-option" data-ix="sss:answer" data-value="' + i + '">' +
          ixEsc(genLoc(o.text)) + "</button>";
      }).join("");
    }
  }
  return html + "</div></div>";
}
function sssAdvance(p){
  var st = IX.sss_master_trainer;
  st.feedback = null;
  if(st.q >= p.interactive.scenarios.length - 1){ st.game = "result"; }
  else { st.q += 1; st.time = 10; sssStartTimer(p); }
  refreshGenericSim();
}
function sssStartTimer(p){
  var st = IX.sss_master_trainer;
  if(sssTimer) clearInterval(sssTimer);
  sssTimer = setInterval(function(){
    if(st.game !== "playing" || st.feedback) return;
    st.time -= 1;
    var el = document.getElementById("sss-time");
    if(el) el.textContent = Math.max(0, st.time) + "s";
    if(st.time <= 0){
      st.feedback = "fail";
      refreshGenericSim();
      ixLater(function(){ sssAdvance(p); }, 1300);
    }
  }, 1000);
}

var panelDemo={mode:"care",light:true,ac:false,fan:false,curtain:false,temp:25,brightness:70,admin:false,code:"",msg:"",updated:false,tab:"room"};
function renderEsp32Panel(){
 var st=panelDemo,L=ixL,E=ixEsc,mode=st.mode, care=mode==="care", retail=mode==="ems", home=mode==="home";
 var modes={home:L("智慧家庭","Smart Home","智能家居"),care:L("照護場域","Eldercare","照护场域"),ems:L("門市 EMS（規劃）","Retail EMS (planned)","门市 EMS（规划）")};
 var title=retail?L("門市能源控制","Store Energy Control","门市能源控制"):care?L("房間智慧控制","Room Control","房间智能控制"):L("智慧家庭中控","Smart Home Hub","智能家居中控");
 var btn=function(k,icon,name,detail){return '<button type="button" class="pd-device '+(st[k]?'on':'')+'" aria-pressed="'+st[k]+'" data-panel-device="'+k+'"><span class="pd-icon">'+icon+'</span><span><strong>'+E(name)+'</strong><small>'+E(detail)+'</small></span><span class="pd-switch" aria-hidden="true"></span></button>';};
 var tab=function(k,name){return '<button type="button" data-panel-tab="'+k+'" class="'+(st.tab===k?'active':'')+'">'+E(name)+'</button>';};
 var html='<div class="pd-demo"><div class="pd-modes">'+Object.keys(modes).map(function(k){return '<button type="button" data-panel-mode="'+k+'" class="'+(mode===k?'active':'')+'">'+E(modes[k])+'</button>';}).join("")+'</div><div class="pd-bezel"><div class="pd-screen"><header class="pd-top"><div><span class="pd-eyebrow">ESP32-S3 · HOME ASSISTANT</span><h4>'+E(title)+'</h4></div><div class="pd-state"><span>●</span> '+E(L("模擬連線","Simulated connection","模拟连接"))+'<small>'+E(retail?L("門市 01 · 規劃展示","Store 01 · Planned demo","门市 01 · 规划展示"):L("區域 01 · 示意","Zone 01 · Demo","区域 01 · 示意"))+'</small></div></header><nav class="pd-nav">'+tab("room",L("控制總覽","Controls","控制总览"))+(retail?tab("energy",L("電表監測","Meter","电表监测")):home?tab("weather",L("天氣","Weather","天气"))+tab("aviation",L("航空","Aviation","航空"))+tab("info",L("生活資訊","Information","生活信息")):"")+tab("settings",L("設定","Settings","设置"))+'</nav>';
 if(st.tab==="room"){
 html+='<div class="pd-metrics"><div><small>'+E(L("室內溫度","Indoor Temperature","室内温度"))+'</small><b>24.5<span>°C</span></b><em>'+E(L("溫度感測器","Temperature sensor","温度传感器"))+'</em></div><div><small>'+E(L("相對濕度","Humidity","相对湿度"))+'</small><b>58<span>%</span></b><em>'+E(L("濕度感測器","Humidity sensor","湿度传感器"))+'</em></div><div><small>'+E(retail?L("即時功率","Live Power","即时功率"):L("設備啟用","Active Devices","设备启用"))+'</small><b>'+(retail?((st.light?1.2:0)+(st.ac?2.4:0)+(st.fan?.15:0)+.8).toFixed(2):[st.light,st.ac,st.fan,st.curtain].filter(Boolean).length)+'<span>'+(retail?" kW":" / 4")+'</span></b><em>'+E(L("模擬數值","Illustrative value","模拟数值"))+'</em></div></div><div class="pd-devices">'+btn("light","☀",L("燈光","Lighting","灯光"),st.light?st.brightness+"%":L("關閉","Off","关闭"))+btn("ac","❄",L("空調","Air conditioning","空调"),st.ac?st.temp+" °C":L("關閉","Off","关闭"))+btn("fan","◉",L("風扇","Fan","风扇"),st.fan?L("運轉中","Running","运转中"):L("關閉","Off","关闭"))+btn("curtain","▥",L("窗簾","Curtains","窗帘"),st.curtain?L("開啟","Open","开启"):L("關閉","Closed","关闭"))+'</div><div class="pd-sliders"><label>'+E(L("照明亮度","Lighting brightness","照明亮度"))+' <output>'+st.brightness+'%</output><input type="range" min="0" max="100" value="'+st.brightness+'" data-panel-slider="brightness"></label><label>'+E(L("空調設定溫度","AC setpoint","空调设定温度"))+' <output>'+st.temp+' °C</output><input type="range" min="16" max="30" value="'+st.temp+'" data-panel-slider="temp"></label></div>';
 if(home) html+='<div class="pd-home-summary"><button type="button" data-panel-tab="weather"><span>☀</span><div><small>'+E(L("天氣預報","Weather forecast","天气预报"))+'</small><b>23°C · '+E(L("晴時多雲","Partly cloudy","晴时多云"))+'</b><em>'+E(L("查看逐時預報","Hourly forecast","查看逐时预报"))+' →</em></div></button><button type="button" data-panel-tab="aviation"><span>✈</span><div><small>'+E(L("附近航機","Nearby aircraft","附近航机"))+'</small><b>3 '+E(L("架航機","aircraft","架航机"))+'</b><em>'+E(L("查看航班資訊","Flight information","查看航班信息"))+' →</em></div></button></div>';
 }else if(st.tab==="weather" && home){
 html+='<div class="pd-info"><article><small>'+E(L("目前天氣（示意）","Current weather (demo)","目前天气（示意）"))+'</small><b>☀ 23°C</b><p>'+E(L("晴時多雲 · 體感 24°C","Partly cloudy · Feels like 24°C","晴时多云 · 体感 24°C"))+'</p></article><article><small>'+E(L("降雨機率","Rain chance","降雨机率"))+'</small><b>20%</b><p>'+E(L("相對濕度 65%","Humidity 65%","相对湿度 65%"))+'</p></article></div><div class="pd-chart"><h5>'+E(L("逐時預報（示意）","Hourly forecast (demo)","逐时预报（示意）"))+'</h5><div class="pd-forecast">'+[["09:00","☀","22°"],["12:00","☀","25°"],["15:00","⛅","24°"],["18:00","☁","21°"],["21:00","☁","19°"]].map(function(r){return '<div><small>'+r[0]+'</small><span>'+r[1]+'</span><b>'+r[2]+'</b></div>';}).join("")+'</div></div>';
 }else if(st.tab==="aviation" && home){
 html+='<div class="pd-chart"><h5>'+E(L("附近航機（示意）","Nearby aircraft (demo)","附近航机（示意）"))+'</h5><div class="pd-flightmap"><span class="pd-radar-center">⌖</span><span class="pd-flight f1">✈ A</span><span class="pd-flight f2">✈ B</span><span class="pd-flight f3">✈ C</span></div><div class="pd-flightlist">'+[["A","8,400 ft","220 kt"],["B","15,600 ft","310 kt"],["C","28,000 ft","410 kt"]].map(function(r){return '<div><b>'+E(L("示意航班","Demo flight","示意航班"))+' '+r[0]+'</b><span>'+r[1]+'</span><span>'+r[2]+'</span></div>';}).join("")+'</div></div>';
 }else if(st.tab==="energy" && retail){
 var power=((st.light?1.2:0)+(st.ac?2.4:0)+(st.fan?.15:0)+.8).toFixed(2);
 html+='<div class="pd-metrics"><div><small>'+E(L("即時功率","Live power","即时功率"))+'</small><b>'+power+'<span>kW</span></b></div><div><small>'+E(L("今日用電","Today","今日用电"))+'</small><b>26.8<span>kWh</span></b></div><div><small>'+E(L("本月用電","Monthly","本月用电"))+'</small><b>1,284<span>kWh</span></b></div></div><div class="pd-chart"><h5>'+E(L("今日用電趨勢（示意）","Daily consumption (illustrative)","今日用电趋势（示意）"))+'</h5><div class="pd-bars">'+[20,25,30,34,42,60,80,70,65,57,45,33].map(function(v,i){return '<div><i style="height:'+v+'%"></i><small>'+String(i*2).padStart(2,"0")+'</small></div>';}).join("")+'</div></div><div class="pd-note">'+E(L("HA 電表整合規劃：即時用電、累計用電與設備控制；實際功能依電表及控制設備支援。","Planned HA meter integration: live demand, cumulative consumption and supported device controls; actual features depend on hardware.","HA 电表整合规划：即时用电、累计用电与设备控制；实际功能依电表及控制设备支持。"))+'</div>';
 }else if(st.tab==="info" && home){
 html+='<div class="pd-info"><article><small>'+E(L("天氣","Weather","天气"))+'</small><b>☀ 23°C</b><p>'+E(L("晴時多雲 · 示意","Partly cloudy · Demo","晴时多云 · 示意"))+'</p></article><article><small>'+E(L("航空資訊","Aviation","航空信息"))+'</small><b>✈ 3</b><p>'+E(L("附近航機（示意）","Nearby aircraft (demo)","附近航机（示意）"))+'</p></article><article><small>'+E(L("股票","Stocks","股票"))+'</small><b>↗ 1.2%</b><p>'+E(L("市場變動（示意）","Market change (demo)","市场变动（示意）"))+'</p></article><article><small>Spotify</small><b>♫</b><p>'+E(L("個人音樂介面（無播放）","Personal music interface (no playback)","个人音乐界面（无播放）"))+'</p></article></div>';
 }else{
 html+='<div class="pd-settings"><h5>'+E(L("管理員設定與更新","Administrator Settings & Updates","管理员设置与更新"))+'</h5><p>'+E(L("一般操作與管理功能分離。此為示意驗證，請勿輸入真實密碼。","Routine operation is separated from admin functions. Demo verification only; never enter your real password.","一般操作与管理功能分离。此为示意验证，请勿输入真实密码。"))+'</p>';
 if(!st.admin){html+='<label>'+E(L("使用示意 PIN：1234","Use demo PIN: 1234","使用示意 PIN：1234"))+'<input data-panel-pin inputmode="numeric" maxlength="4" placeholder="1234" autocomplete="off" value="'+E(st.code)+'"></label><button type="button" class="pd-primary" data-panel-action="unlock">'+E(L("示意解鎖","Demo unlock","示意解锁"))+'</button>';}
 else{html+='<span class="pd-unlocked">✓ '+E(L("示意管理者已解鎖","Demo administrator unlocked","示意管理员已解锁"))+'</span><div class="pd-adminrow"><button data-panel-action="update" type="button">'+E(L("模擬系統更新","Simulate update","模拟系统更新"))+'</button><button data-panel-action="lock" type="button">'+E(L("鎖定設定","Lock settings","锁定设置"))+'</button></div>';}
 if(st.msg)html+='<p class="pd-msg" role="status">'+E(st.msg==="invalid"?L("請輸入示意 PIN 1234","Enter the demo PIN 1234","请输入示意 PIN 1234"):st.msg==="updated"?L("模擬更新完成，未更新真實設備。","Simulation complete; no real device was updated.","模拟更新完成，未更新真实设备。"):L("設定已鎖定","Settings locked","设置已锁定"))+'</p>';
 html+='</div>';
 }return html+'<div class="pd-footer"><span>'+E(L("示意介面 · 非客戶實機畫面","Illustrative interface · not customer footage","示意界面 · 非客户实机画面"))+'</span><span>Wi-Fi · HA · ESP32-S3</span></div></div></div></div>';
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-panel-mode],[data-panel-device],[data-panel-tab],[data-panel-action]");if(!b||!currentGeneric||currentGeneric.id!=="esp32_panel")return;
 if(b.dataset.panelMode){panelDemo.mode=b.dataset.panelMode;panelDemo.tab="room";panelDemo.admin=false;panelDemo.code="";panelDemo.msg="";}
 else if(b.dataset.panelTab){panelDemo.tab=b.dataset.panelTab;panelDemo.msg="";}
 else if(b.dataset.panelDevice){var k=b.dataset.panelDevice;panelDemo[k]=!panelDemo[k];}
 else if(b.dataset.panelAction==="unlock"){panelDemo.admin=panelDemo.code==="1234";panelDemo.msg=panelDemo.admin?"":"invalid";panelDemo.code="";}
 else if(b.dataset.panelAction==="lock"){panelDemo.admin=false;panelDemo.msg="locked";}
 else if(b.dataset.panelAction==="update"&&panelDemo.admin){panelDemo.msg="updated";}
 refreshGenericSim();});
document.addEventListener("input",function(e){if(!currentGeneric||currentGeneric.id!=="esp32_panel")return;var el=e.target;if(el.matches("[data-panel-pin]"))panelDemo.code=el.value;else if(el.dataset.panelSlider){var k=el.dataset.panelSlider;panelDemo[k]=Number(el.value);var o=el.parentElement.querySelector("output");if(o)o.textContent=el.value+(k==="temp"?" °C":"%");}});
document.addEventListener("change",function(e){if(currentGeneric&&currentGeneric.id==="esp32_panel"&&e.target.dataset.panelSlider)refreshGenericSim();});

/* AnAn demo: static, fictional examples; no microphone, AI or account access. */
var ANAN={scene:"seminar",stage:0,format:"md",selected:0};
var ANAN_CONTENT={
 seminar:{
  title:{zh:"AI 與學習效率研討會",en:"AI & Learning Efficiency Seminar",cn:"AI 与学习效率研讨会"},
  rows:[
   ["00:14",{zh:"講者：使用 AI 之前，先定義學習目標，找出真正的問題。",en:"Speaker: Before using AI, define the learning goal and identify the actual problem.",cn:"讲者：使用 AI 之前，先定义学习目标，找出真正的问题。"}],
   ["01:32",{zh:"講者：把資訊分類成概念、實作與待驗證事項，避免只是累積摘要。",en:"Speaker: Organize information into concepts, practice and items to verify instead of just accumulating summaries.",cn:"讲者：把信息分类成概念、实作与待验证事项，避免只是积累摘要。"}],
   ["02:48",{zh:"講者：把整理好的內容放進知識庫，下一次學習時重新利用。",en:"Speaker: Save the organized notes in a knowledge base and reuse them in future learning.",cn:"讲者：把整理好的内容放进知识库，下一次学习时重新利用。"}]],
  notes:[
   [{zh:"核心觀念",en:"Key concept",cn:"核心观念"},{zh:"先定義學習目標，再選擇 AI 工具。",en:"Define the learning objective before choosing an AI tool.",cn:"先定义学习目标，再选择 AI 工具。"}],
   [{zh:"實作方法",en:"Practice",cn:"实作方法"},{zh:"以概念、實作、待驗證事項整理筆記。",en:"Separate concepts, practical steps and items to verify.",cn:"以概念、实作、待验证事项整理笔记。"}],
   [{zh:"後續應用",en:"Next application",cn:"后续应用"},{zh:"建立可持續整理與複習的知識庫。",en:"Build a knowledge base for ongoing review and reuse.",cn:"建立可持续整理与复习的知识库。"}]]
 },
 meeting:{
  title:{zh:"產品開發進度會議",en:"Product Development Review",cn:"产品开发进度会议"},
  rows:[
   ["00:22",{zh:"PM：目前介面初版已完成，本週優先驗證匯出流程。",en:"PM: The first interface is complete. This week we will prioritize export validation.",cn:"PM：目前界面初版已完成，本周优先验证导出流程。"}],
   ["01:36",{zh:"開發：測試發現多語內容需要再次確認，週五前提交測試結果。",en:"Developer: Multilingual content needs another check; test results will be submitted by Friday.",cn:"开发：测试发现多语内容需要再次确认，周五前提交测试结果。"}],
   ["02:51",{zh:"PM：確認保留原始逐字稿，整理範本下次會議再討論。",en:"PM: Keep the original transcript. We will discuss note templates at the next meeting.",cn:"PM：确认保留原始逐字稿，整理模板下次会议再讨论。"}]],
  notes:[
   [{zh:"會議結論",en:"Summary",cn:"会议结论"},{zh:"介面初版已完成，優先驗證匯出流程。",en:"Initial interface complete; prioritize export validation.",cn:"界面初版已完成，优先验证导出流程。"}],
   [{zh:"待辦事項",en:"Action item",cn:"待办事项"},{zh:"開發：週五前提交多語內容測試結果。",en:"Developer: Submit multilingual content test results by Friday.",cn:"开发：周五前提交多语内容测试结果。"}],
   [{zh:"決議與待討論",en:"Decision & open item",cn:"决议与待讨论"},{zh:"保留原始逐字稿；整理範本於下次會議討論。",en:"Retain the original transcript; discuss templates at the next meeting.",cn:"保留原始逐字稿；整理模板于下次会议讨论。"}]]
 }
};
function renderAnanDemo(){
 var t=ANAN_CONTENT[ANAN.scene],lang=genLang(),st=ANAN.stage;
 var btn=function(v,label,active,kind){return '<button type="button" class="an-btn'+(active?' an-active':'')+'" data-an-'+kind+'="'+v+'">'+ixEsc(label)+'</button>';};
 var stages=[ixL("錄音／匯入","Import","录音／导入"),ixL("逐字稿","Transcript","逐字稿"),ixL("AI 整理","AI Notes","AI 整理"),ixL("匯出","Export","导出")];
 var html='<div class="an-demo"><div class="an-top"><b>安安 · AnAn</b><span>macOS · '+ixEsc(ixL("情境示範","Sample workflow","场景示范"))+'</span></div><div class="an-tabs">'+btn("seminar",ixL("研討會","Seminar","研讨会"),ANAN.scene==="seminar","scene")+btn("meeting",ixL("會議","Meeting","会议"),ANAN.scene==="meeting","scene")+'</div><div class="an-steps">'+stages.map(function(x,i){return btn(i,(i+1)+". "+x,i===st,"stage");}).join("")+'</div><div class="an-audio"><div><b>'+ixEsc(genLoc(t.title))+'</b><small>'+ixEsc(ixL("虛構示範錄音 · 03:00","Fictional sample recording · 03:00","虚构示范录音 · 03:00"))+'</small></div><div class="an-wave">'+Array.from({length:36},function(_,i){return '<i style="height:'+(9+(i*7%23))+'px"></i>';}).join("")+'</div></div>';
 if(st===0){html+='<div class="an-empty"><b>'+ixEsc(ixL("載入示範錄音","Load a sample recording","载入示范录音"))+'</b><p>'+ixEsc(ixL("選擇下一步，查看附時間戳記的模擬辨識結果。","Continue to view a simulated timestamped transcript.","选择下一步，查看附时间戳记的模拟识别结果。"))+'</p>'+btn(1,ixL("開始語音辨識 →","Transcribe →","开始语音识别 →"),true,"stage")+'</div>';}
 else {
 html+='<div class="an-grid"><section class="an-pane"><h4>'+ixEsc(ixL("逐字稿與時間軸","Transcript & Timeline","逐字稿与时间轴"))+'</h4>'+t.rows.map(function(row,i){return '<button type="button" class="an-row'+(ANAN.selected===i?' an-current':'')+'" data-an-row="'+i+'"><time>'+row[0]+'</time><span>'+ixEsc(genLoc(row[1]))+'</span></button>';}).join("")+'</section><section class="an-pane"><h4>'+ixEsc(ixL("AI 知識整理","AI Knowledge Notes","AI 知识整理"))+'</h4>';
 if(st<2){html+='<div class="an-empty">'+ixEsc(ixL("確認逐字稿後，依情境選擇整理範本。","Review the transcript, then apply the context-specific template.","确认逐字稿后，依场景选择整理模板。"))+'<br>'+btn(2,ixL("產生整理筆記 →","Generate notes →","生成整理笔记 →"),true,"stage")+'</div>';}
 else{html+=t.notes.map(function(note){return '<div class="an-note"><b>'+ixEsc(genLoc(note[0]))+'</b><p>'+ixEsc(genLoc(note[1]))+'</p></div>';}).join("");}
 html+='</section></div>';
 if(st===2)html+='<div class="an-actions">'+btn(3,ixL("選擇匯出格式 →","Choose export format →","选择导出格式 →"),true,"stage")+'</div>';
 if(st===3)html+='<div class="an-export"><b>'+ixEsc(ixL("下載示範筆記","Download sample notes","下载示范笔记"))+'</b><div class="an-tabs">'+btn("md","Markdown",ANAN.format==="md","format")+btn("txt","TXT",ANAN.format==="txt","format")+'</div><button class="an-btn an-active" type="button" data-an-download="true">'+ixEsc(ixL("下載檔案","Download file","下载文件"))+'</button><small>'+ixEsc(ixL("實際 App 另支援 Word、Notion、Google Drive；本站不連線。","The actual app also supports Word, Notion and Google Drive; this demo does not connect.","实际 App 另支持 Word、Notion、Google Drive；本站不连接。"))+'</small></div>';
 }
 return html+'<div class="an-foot">'+ixEsc(ixL("所有內容皆為虛構示意 · 不使用麥克風或外部服務","Fictional illustration · No microphone or external service access","所有内容皆为虚构示意 · 不使用麦克风或外部服务"))+'</div></div>';
}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-an-scene],[data-an-stage],[data-an-row],[data-an-format],[data-an-download]");
 if(!b||!currentGeneric||currentGeneric.id!=="anan")return;
 if(b.dataset.anScene){ANAN.scene=b.dataset.anScene;ANAN.stage=0;ANAN.selected=0;}
 else if(b.dataset.anStage!==undefined)ANAN.stage=Number(b.dataset.anStage);
 else if(b.dataset.anRow!==undefined)ANAN.selected=Number(b.dataset.anRow);
 else if(b.dataset.anFormat)ANAN.format=b.dataset.anFormat;
 else if(b.dataset.anDownload){
 var t=ANAN_CONTENT[ANAN.scene],md=ANAN.format==="md",content=(md?"# ":"")+genLoc(t.title)+"\n\n"+t.notes.map(function(x){return (md?"## ":"")+genLoc(x[0])+"\n"+genLoc(x[1]);}).join("\n\n")+"\n\n"+ixL("虛構示範內容","Fictional sample content","虚构示范内容");
 var url=URL.createObjectURL(new Blob([content],{type:md?"text/markdown;charset=utf-8":"text/plain;charset=utf-8"}));var a=document.createElement("a");a.href=url;a.download="AnAn-"+ANAN.scene+"."+ANAN.format;a.click();setTimeout(function(){URL.revokeObjectURL(url);},1000);return;
 }
 refreshGenericSim();
});

function renderProjectInteractive(p){
  switch(p.id){
    case "pgp_retail": return renderPgp(p);
    case "apac_leadership": return renderApac(p);
    case "ems_retail": return renderEms(p);
    case "fossil_q": return renderFossil(p);
    case "foundation": return renderFoundation(p);
    case "gcp_learner": return renderGcp(p);
    case "esp32_panel": return renderEsp32Panel();
    case "anan": return renderAnanDemo();
    case "learn_with_galaxy": return renderGalaxy(p);
    case "resume_creation": return renderResume(p);
    case "sss_master_trainer": return renderSss(p);
    default: return "";
  }
}
function refreshGenericSim(){
  if(!currentGeneric) return;
  var host = document.getElementById("gen-sim-body");
  if(!host) return;
  host.innerHTML = renderProjectInteractive(currentGeneric);
  if(currentGeneric.id === "learn_with_galaxy") initGalaxyCanvas();
}
document.addEventListener("click", function(e){
  var b = e.target.closest("[data-ix]");
  if(!b || b.disabled) return;
  var action = b.getAttribute("data-ix"), value = b.getAttribute("data-value");
  var p = currentGeneric;
  if(action === "triumph:role"){ IX.triumph.role = parseInt(value, 10); renderTriumphSim(); return; }
  if(!p) return;
  var st = IX[p.id];
  switch(action){
    case "pgp:series": st.series = parseInt(value, 10); break;
    case "pgp:step": st.step = parseInt(value, 10); break;
    case "pgp:pick": st.picked[st.step] = parseInt(value, 10); break;
    case "pgp:prev": st.step = Math.max(0, st.step - 1); break;
    case "pgp:next": st.step = Math.min(p.interactive.scenarios.length - 1, st.step + 1); break;
    case "apac:role": st.role = parseInt(value, 10); break;
    case "apac:start": st.started = true; st.q = 0; st.scores = {}; st.done = false; break;
    case "apac:restart": st.started = true; st.q = 0; st.scores = {}; st.done = false; st.role = 2; break;
    case "apac:answer": {
      var q = p.interactive.scenarios[st.q];
      st.scores[q.dimension] = q.options[parseInt(value, 10)].score;
      if(st.q >= p.interactive.scenarios.length - 1){ st.done = true; st.started = false; st.role = 3; }
      else st.q += 1;
      break;
    }
    case "ems:compare": st.compare = parseInt(value, 10); break;
    case "ems:tab": st.tab = value; break;
    case "ems:rate": st.rateType = value; emsSyncMv(st); break;
    case "ems:rates": st.rateOpen = !st.rateOpen; break;
    case "ems:rateTab": st.rateTab = parseInt(value, 10); break;
    case "fossil:brand": st.brand = parseInt(value, 10); break;
    case "fossil:screen": st.screen = value; st.notice = null; break;
    case "fossil:button":
      if(value === "mid") st.screen = st.screen === "home" ? "menu" : "home";
      else if(value === "bot") st.screen = "hr";
      else if(value === "top"){
        st.notice = { icon: "▣", title: "Google Pay", msg: "Hold near reader" };
        ixLater(function(){
          if(!currentGeneric || currentGeneric.id !== "fossil_q") return;
          st.notice = null; refreshGenericSim();
        }, 3000);
      }
      break;
    case "fossil:play": st.playing = !st.playing; break;
    case "fossil:prevSong": st.song = st.song > 0 ? st.song - 1 : p.interactive.scenarios.music.playlist.length - 1; break;
    case "fossil:nextSong": st.song = (st.song + 1) % p.interactive.scenarios.music.playlist.length; break;
    case "fossil:song": st.song = parseInt(value, 10); st.screen = "music"; st.playing = true; break;
    case "foundation:step": st.step = parseInt(value, 10); break;
    case "foundation:pick": st.picked[st.step] = parseInt(value, 10); break;
    case "foundation:prev": st.step = Math.max(0, st.step - 1); break;
    case "foundation:next": st.step = Math.min(p.interactive.scenarios.length - 1, st.step + 1); break;
    case "gcp:mode": st.mode = parseInt(value, 10); break;
    case "gcp:theme": st.gspTheme = value; break;
    case "gcp:level": st.gspLevel = value; break;
    case "gcp:case": st.gspResult = value; break;
    case "gcp:lab": st.gspQuery = value; st.gspResult = null; st.gspCopied = false; break;
    case "gcp:format": st.gspFormat = value; st.gspResult = (st.gspQuery || "").trim().replace(/\s/g," ").toUpperCase().replace(/^GSP\s+/,"GSP"); st.gspCopied = false; break;
    case "gcp:copy": if(st.gspCopyText && navigator.clipboard){ navigator.clipboard.writeText(st.gspCopyText).then(function(){st.gspCopied = true;refreshGenericSim();}).catch(function(){st.gspCopied = false;}); } return;
    case "gcp:diagnose": {
      var qtext = (st.gspQuery || "").toLowerCase();
      st.gspResult = /^gsp\s*\d+$/i.test(qtext.trim()) ? qtext.trim().replace(/\s/g, "").toUpperCase() : /403|permission|權限|权限/.test(qtext) ? "permission" :
        /quota|配額|配额/.test(qtext) ? "quota" :
        /billing|帳單|帐单/.test(qtext) ? "billing" :
        /deploy|部署/.test(qtext) ? "deploy" : "general";
      break;
    }
    case "galaxy:cat": st.cat = parseInt(value, 10); break;
    case "galaxy:color": st.color = value; st.tool = "pen"; break;
    case "galaxy:eraser": st.tool = "eraser"; break;
    case "galaxy:clear": st.drawing = null; break;
    case "resume:series": st.series = parseInt(value, 10); break;
    case "resume:tab": st.tab = value; break;
    case "resume:studio": {var parts=value.split(":"); if(RESUME_STUDIO[parts[0]] && RESUME_STUDIO[parts[0]].some(function(o){return o[0]===parts[1];})){st[parts[0]]=parts[1];st.copied=false;} break;}
    case "resume:refresh": st.copied=false; break;
    case "resume:copy": {if(navigator.clipboard){navigator.clipboard.writeText(st.promptText||"").then(function(){st.copied=true;refreshGenericSim();}).catch(function(){st.copied=false;});} return;}
    case "resume:role": st.role = value; break;
    case "resume:tone": st.tone = value; break;
    case "resume:chatPlay":
      if(st.chatPlaying){ st.chatPlaying = false; st.chatGen = (st.chatGen || 0) + 1; }
      else {
        if(st.chatStep >= p.interactive.chatReplay.length) st.chatStep = 0;
        st.chatPlaying = true;
        st.chatGen = (st.chatGen || 0) + 1;
        var chatGen = st.chatGen;
        refreshGenericSim();
        ixLater(function(){ resumeChatTick(p, chatGen); }, 650);
        return;
      }
      break;
    case "resume:chatReset":
      st.chatStep = 0; st.chatPlaying = false; st.chatGen = (st.chatGen || 0) + 1; break;
    case "sss:role": st.role = SSS_ROLE_KEYS[parseInt(value, 10)]; break;
    case "sss:start":
      stopProjectTimers();
      st.game = "playing"; st.q = 0; st.score = 0; st.time = 10; st.feedback = null;
      refreshGenericSim(); sssStartTimer(p); return;
    case "sss:answer": {
      if(st.feedback) return;
      var correct = p.interactive.scenarios[st.q].options[parseInt(value, 10)].correct;
      if(correct) st.score += 1;
      st.feedback = correct ? "success" : "fail";
      refreshGenericSim();
      ixLater(function(){ sssAdvance(p); }, 1300);
      return;
    }
    default: return;
  }
  refreshGenericSim();
});
document.addEventListener("input", function(e){
  var el = e.target.closest("[data-ix-input]");
  if(!el || !currentGeneric) return;
  var action = el.getAttribute("data-ix-input"), st = IX[currentGeneric.id];
  if(action === "gcp:model"){
    st.gspModel = el.value;
  } else if(action === "resume:topic"){
    st.topic=el.value;st.copied=false;
  } else if(action === "gcp:query"){
    st.gspQuery = el.value;
  } else if(action === "ems:lighting" || action === "ems:ac"){
    var label = el.closest(".ix-field").querySelector("output");
    if(label) label.textContent = Math.round(parseFloat(el.value) * 100) + "%";
  }
});
document.addEventListener("change", function(e){
  var el = e.target.closest("[data-ix-input]");
  if(!el || !currentGeneric || currentGeneric.id !== "ems_retail") return;
  var action = el.getAttribute("data-ix-input"), st = IX.ems_retail, v = Number(String(el.value).replace(/,/g,"").trim());
  if(isNaN(v)) v = 0;
  if(action === "ems:bill"){ st.bill = Math.max(0, v); emsSyncMv(st); }
  else if(action === "ems:capacity") st.capacity = Math.max(0, v);
  else if(action === "ems:stores") st.stores = Math.max(1, Math.round(v));
  else if(action === "ems:lighting"){ st.lightingSaving = v; emsSyncMv(st); }
  else if(action === "ems:ac"){ st.acSaving = v; emsSyncMv(st); }
  else if(action === "ems:baseline") st.baseline = v;
  else if(action === "ems:post") st.post = v;
  else if(action === "ems:adj") st.adj = v;
  else return;
  refreshGenericSim();
});
function maybeEnterProject(key){
  stopProjectTimers();
  if(key === "triumph"){ renderRail("triumph"); renderTriumphSim(); document.title = "Rick Sung | " + I18N[currentLang].pj_title; }
  else if(key === "bose"){ renderRail("bose"); }
  else if(key === "fossil_q" && !IX.fossil_q.noticeShown){
    IX.fossil_q.noticeShown = true;
    ixLater(function(){
      if(!currentGeneric || currentGeneric.id !== "fossil_q") return;
      var msg = genLoc(currentGeneric.interactive.scenarios.messages[0].text);
      IX.fossil_q.notice = { icon: "✉", title: "Line", msg: msg };
      refreshGenericSim();
      ixLater(function(){
        if(!currentGeneric || currentGeneric.id !== "fossil_q") return;
        IX.fossil_q.notice = null; refreshGenericSim();
      }, 4000);
    }, 8000);
  }
  updateRailActive();
}

/* ---------- integrated projects: generic template renderer ---------- */
function genLang(){ return currentLang === "en" ? "en" : (currentLang === "zh-CN" ? "cn" : "zh"); }
function genLoc(o){
  if(o == null) return "";
  if(typeof o === "string") return o;
  var l = genLang();
  return o[l] || o.zh || o.en || o.cn || "";
}
function genEsc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
var currentGeneric = null;
function genOptLabel(o){
  return genLoc(o.label || o.title || o.name || o.dimensionLabel || o.roleLabel || o.customer ||
    o.scenario || o.question || o.parameter || o.value) || "選項";
}
function genOptResult(o){
  var parts = [];
  var main = genLoc(o.result || o.outcome || o.body || o.desc || o.description);
  if(main) parts.push(main);
  if(!main && o.scenario) parts.push(genLoc(o.scenario));
  if(o.question && genLoc(o.question) !== genOptLabel(o)) parts.push(genLoc(o.question));
  if(Array.isArray(o.options)){
    o.options.forEach(function(x){
      var t = typeof x === "string" ? x : genLoc(x.label || x.title || x.text || x);
      if(t) parts.push("・" + t);
    });
  }
  if(Array.isArray(o.courses)){
    o.courses.forEach(function(c){ parts.push("・" + genLoc(c.title || c.name || c)); });
  }
  if(o.impact) parts.push(genLoc(o.impact));
  return parts.join("\n");
}

/* ---------- unified flow chart (all process sections, 2026-12-29) ----------
   One burgundy-to-gold track for every flow: story flows (Samsung/PGP/APAC/
   Fossil), Bose NPL, and generic sections whose body is an arrow chain, a
   numbered 01-0n sequence, or the Foundation positive cycle. Copy is parsed,
   never rewritten; trailing notes stay as a note under the chart. */
function uflowHTML(steps, cycle){
  return '<ol class="uflow" style="--n:' + steps.length + '">' + steps.map(function(st, i){
    var last = i === steps.length - 1;
    var title = typeof st === "string" ? st : st.title;
    var desc = typeof st === "string" ? "" : (st.desc || "");
    return '<li class="uflow-step' + (last ? " is-last" : "") + '">' +
      '<span class="uflow-node"><span class="uflow-num">0' + (i + 1) + "</span>" +
      (last && cycle ? '<span class="uflow-cycle" aria-hidden="true">↻</span>' : "") + "</span>" +
      '<span class="uflow-text"><b>' + genEsc(title) + "</b>" +
      (desc ? "<span>" + genEsc(desc) + "</span>" : "") + "</span></li>";
  }).join("") + "</ol>";
}
function parseArrowFlow(text){
  var parts = String(text || "").split(/\s*→\s*/).map(function(x){ return x.trim(); }).filter(Boolean);
  if(parts.length < 3) return null;
  var note = "", last = parts[parts.length - 1];
  var m = last.match(/^(.+?[。.])\s*(.+)$/);
  if(m){ parts[parts.length - 1] = m[1].replace(/[。.]$/, ""); note = m[2]; }
  else parts[parts.length - 1] = last.replace(/[。.]$/, "");
  return { steps: parts, note: note };
}
function parseNumberedFlow(text){
  var chunks = String(text || "").split("；").map(function(x){ return x.trim(); }).filter(Boolean);
  var intro = "", steps = [];
  chunks.forEach(function(c){
    var m = c.match(/^(\d+)\s+([^：:]+)[：:]([\s\S]*)$/);
    if(m) steps.push({ title: m[2].trim(), desc: m[3].trim() });
    else if(!steps.length) intro = intro ? intro + "；" + c : c;
    else steps[steps.length - 1].desc += "；" + c;
  });
  return steps.length >= 3 ? { intro: intro, steps: steps } : null;
}
function parseCycleFlow(text){
  var chunks = String(text || "").split("；").map(function(x){ return x.trim(); }).filter(Boolean);
  if(chunks.length < 3) return null;
  var intro = "", first = chunks[0];
  var m = first.match(/^([\s\S]*[。.])\s+([^。.]{1,60}?[：:][\s\S]*)$/);
  if(m){ intro = m[1]; chunks[0] = m[2]; }
  var steps = [];
  for(var i = 0; i < chunks.length; i++){
    var mm = chunks[i].match(/^([^：:]{1,60})[：:]([\s\S]*)$/);
    if(!mm) return null;
    steps.push({ title: mm[1].trim(), desc: mm[2].trim() });
  }
  return { intro: intro, steps: steps };
}
function flowSectionHTML(p, sec, idx){
  var body = genLoc(sec.body);
  var arrow = parseArrowFlow(body);
  if(arrow) return uflowHTML(arrow.steps, false) +
    (arrow.note ? '<p class="uflow-note">' + genEsc(arrow.note) + "</p>" : "");
  var numbered = parseNumberedFlow(body);
  if(numbered) return (numbered.intro ? '<p class="uflow-intro">' + genEsc(numbered.intro) + "</p>" : "") +
    uflowHTML(numbered.steps, false);
  if(p.id === "foundation" && (idx === 3 || /正向循環|正向循环|Positive Cycle/.test(genLoc(sec.heading) || ""))){
    var cycle = parseCycleFlow(body);
    if(cycle) return (cycle.intro ? '<p class="uflow-intro">' + genEsc(cycle.intro) + "</p>" : "") +
      uflowHTML(cycle.steps, true);
  }
  return null;
}
function renderGeneric(p){
  currentGeneric = p;
  document.getElementById("project-view-generic").setAttribute("data-project", p.id);
  document.getElementById("gen-tag").textContent = genLoc(p.badge) || p.category || "Project";
  document.getElementById("gen-title").textContent = genLoc(p.title);
  if(p.id === "anan") document.title = "Rick Sung | " + genLoc(p.title);
  document.getElementById("gen-lede").innerHTML = String(genLoc(p.subtitle)).split(/<br\s*\/?>/gi).map(genEsc).join("<br>");
  document.getElementById("gen-overview-h").textContent =
    currentLang === "en" ? "Project Overview" : (currentLang === "zh-CN" ? "项目总览" : "專案總覽");
  document.getElementById("gen-overview").textContent = genLoc(p.overview);
  document.getElementById("gen-stats").innerHTML = (p.stats || []).map(function(st){
    return '<div class="stat"><b>' + genEsc(genLoc(st.value)) + "</b><span>" + genEsc(genLoc(st.label)) + "</span></div>";
  }).join("");
  document.getElementById("gen-sections").innerHTML = (p.sections || []).map(function(sec, i){
    var flow = flowSectionHTML(p, sec, i);
    return '<div class="gen-sec" id="gen-sec-' + i + '"><div class="gen-sec-head"><span class="k">' +
      (i + 2 < 10 ? "0" : "") + (i + 2) + (sec.heading && sec.heading.en ? " · " + genEsc(sec.heading.en) : "") +
      "</span><h3>" + genEsc(genLoc(sec.heading)) + "</h3></div>" +
      (flow || "<p>" + genEsc(genLoc(sec.body)) + "</p>") + "</div>";
  }).join("");
  // Samsung follows the approved Bose chapter order; all other generic projects keep their current content.
  var overviewText = document.getElementById("gen-overview");
  var prevStory = document.getElementById("gen-sss-overview");
  if(prevStory) prevStory.remove();
  var prevOutcome = document.getElementById("gen-sss-outcomes");
  if(prevOutcome) prevOutcome.remove();
  overviewText.hidden = false;
  var simNo = (p.sections || []).length + 2;
  if((p.id === "sss_master_trainer" || p.id === "pgp_retail" || p.id === "apac_leadership" || p.id === "fossil_q" || p.id === "foundation" || p.id === "gcp_learner" || p.id === "resume_creation" || p.id === "esp32_panel" || p.id === "ems_retail" || p.id === "learn_with_galaxy" || p.id === "anan") && p.story){
    var story = p.story;
    overviewText.hidden = true;
    overviewText.insertAdjacentHTML("afterend", '<div class="overview-copy" id="gen-sss-overview">'+
      '<h3 class="overview-sub">'+ixEsc(ixL("挑戰","Challenge","挑战"))+'</h3><p>'+genEsc(genLoc(story.challenge))+'</p>'+
      '<h3 class="overview-sub">'+ixEsc((p.id === "gcp_learner" || p.id === "resume_creation" || p.id === "esp32_panel" || p.id === "anan") ? ixL("研究與開發","Research & Development","研究与开发") : ixL("我的責任","My Responsibility","我的职责"))+'</h3><p>'+genEsc(genLoc(story.responsibility))+'</p></div>');
    document.getElementById("gen-sections").innerHTML =
      '<section class="block gen-strategy" id="gen-sss-strategy"><div class="sec-head"><span class="k">02 · Strategy &amp; Execution</span><h2>'+ixEsc(ixL("戰略與執行","Strategy & Execution","战略与执行"))+'</h2></div>'+
      story.strategy.map(function(sec,i){ return '<div class="gen-sec" id="gen-sec-'+i+'"><div class="gen-sec-head"><span class="k">0'+(i+1)+'</span><h3>'+genEsc(genLoc(sec.heading))+'</h3></div><p>'+genEsc(genLoc(sec.body))+'</p></div>'; }).join("")+
      '</section><section class="block" id="gen-sss-flow"><div class="sec-head"><span class="k">03 · '+ixEsc(story.flowTitle ? story.flowTitle.en : "Certification Process")+'</span><h2>'+ixEsc(story.flowTitle ? genLoc(story.flowTitle) : ixL("認證流程","Certification Process","认证流程"))+'</h2></div>'+(function(){ var f = parseArrowFlow(genLoc(story.flow)); return f ? uflowHTML(f.steps, p.id === "apac_leadership") + (f.note ? '<p class="uflow-note">' + genEsc(f.note) + "</p>" : "") : '<p class="gen-overview">' + genEsc(genLoc(story.flow)) + "</p>"; })()+'</section>';
    document.getElementById("gen-simulator").insertAdjacentHTML("afterend", '<section class="block" id="gen-sss-outcomes"><div class="sec-head"><span class="k">05 · Outcomes</span><h2>'+ixEsc(ixL("成果","Outcomes","成果"))+'</h2></div><div class="outcomes gen-outcomes" style="--n:' + story.outcomes.length + '">'+
      story.outcomes.map(function(o){return '<div class="outcome"><h3>'+genEsc(genLoc(o.heading))+'</h3><span>'+genEsc(genLoc(o.body))+'</span></div>';}).join("")+'</div></section>');
    simNo = 4;
  }
  document.getElementById("gen-sim-k").textContent =
    (simNo < 10 ? "0" : "") + simNo + " · Interactive Simulator";
  var pack = PROJECT_RAIL[p.id] ? (PROJECT_RAIL[p.id][genLang()] || PROJECT_RAIL[p.id].zh) : null;
  var sb = pack ? pack.sidebar : {};
  var factRows = [
    ["Role", sb.roleVal],
    ["Period", sb.periodVal],
    ["Scope", sb.scaleVal],
    ["Category", genLoc(p.badge) || p.category],
    ["Status", sb.statusVal]
  ].filter(function(r){ return r[0] && r[1]; });
  document.getElementById("gen-facts").innerHTML =
    "<dl>" + factRows.map(function(r){
      return "<div><dt>" + ixEsc(r[0]) + "</dt><dd>" + ixEsc(r[1]) + "</dd></div>";
    }).join("") + "</dl>" +
    (sb.brandDesc ? '<p class="facts-comp"><span>' + ixEsc(sb.brand || ixL("核心能力", "Key Competencies", "核心能力")) +
      "</span>" + (Array.isArray(sb.coreTags) && sb.coreTags.length ? '<b style="display:flex;flex-wrap:wrap;column-gap:.85rem;row-gap:.35rem;font-weight:700">' + sb.coreTags.map(function(t){return '<span style="font-family:inherit;letter-spacing:normal;font-size:inherit;color:var(--gold);text-transform:none;white-space:nowrap">#'+ixEsc(t)+'</span>';}).join("") + '</b>' : "<b>" + ixEsc(sb.brandDesc) + "</b>") + "</p>" : "");
  var sim = p.interactive || {};
  if(p.id === "ems_retail"){
    var emsT = EMS_LABELS[genLang()] || EMS_LABELS.zh;
    document.getElementById("gen-sim-title").textContent = emsT.title;
    document.getElementById("gen-sim-intro").textContent = genLoc(sim.description);
  } else {
    document.getElementById("gen-sim-title").textContent = genLoc(sim.title);
    document.getElementById("gen-sim-intro").textContent = genLoc(sim.description || sim.intro || sim.summary);
  }
  // Use the same numbered section header outside Samsung's interactive card as the certification process.
  var oldSimHead = document.getElementById("gen-sss-sim-head");
  if(oldSimHead) oldSimHead.remove();
  var simK = document.getElementById("gen-sim-k"), simH = document.getElementById("gen-sim-title");
  simK.style.display = ""; simH.style.display = "";
  if(p.id === "sss_master_trainer" || p.id === "pgp_retail" || p.id === "apac_leadership" || p.id === "fossil_q" || p.id === "foundation" || p.id === "gcp_learner" || p.id === "resume_creation" || p.id === "esp32_panel" || p.id === "ems_retail" || p.id === "learn_with_galaxy" || p.id === "anan"){
    var simCard = document.getElementById("gen-sim-body").closest(".gen-sim");
    simCard.insertAdjacentHTML("beforebegin", '<div class="sec-head" id="gen-sss-sim-head"><span class="k">04 · Interactive Simulator</span><h2>'+genEsc(genLoc(sim.title))+'</h2></div>');
    simK.style.display = "none"; simH.style.display = "none";
  }
  moveSimIntro("gen-simulator");
  document.getElementById("gen-sim-body").innerHTML = renderProjectInteractive(p);
  if(p.id === "learn_with_galaxy") initGalaxyCanvas();
  var railEl = document.getElementById("gen-rail");
  railEl.setAttribute("data-rail", p.id);
  renderRail(p.id);
  var rel = document.getElementById("gen-related");
  rel.innerHTML = "";
  var all = [{id:"triumph", title:{zh:"傳產零售組織與人才制度重塑",en:"Traditional Retail Organization & Talent System Redesign",cn:"传统零售组织与人才制度重塑"}, badge:"Org Transformation"},
             {id:"bose", title:{zh:"Bose 大中華區培訓戰略",en:"Bose Greater China Training Strategy",cn:"Bose 大中华区培训战略"}, badge:"GC Strategy"}]
    .concat(PROJECT_DATA);
  var PROJECT_CATEGORY = {triumph:"hr",bose:"hr",sss_master_trainer:"hr",pgp_retail:"hr",apac_leadership:"hr",foundation:"hr",learn_with_galaxy:"hr",ems_retail:"pm",fossil_q:"pm",gcp_learner:"ai",resume_creation:"ai",esp32_panel:["pm","ai"],anan:["pm","ai"]};
  all.filter(function(x){ if(x.id === p.id) return false; var a = [].concat(PROJECT_CATEGORY[x.id] || []), b = [].concat(PROJECT_CATEGORY[p.id] || []); return a.some(function(c){ return b.indexOf(c) >= 0; }); }).slice(0, 3).forEach(function(x){
    var b = document.createElement("button");
    b.type = "button";
    b.innerHTML = genEsc(genLoc(x.title)) + "<span>" + genEsc(genLoc(x.badge)) + "</span>";
    b.addEventListener("click", function(){ openProjectPage(x.id); });
    rel.appendChild(b);
  });
}

/* ---------- shared template: home <-> project pages ---------- */
var homeView = document.getElementById("top");
var projectViews = {
  triumph: document.getElementById("project-view"),
  bose: document.getElementById("project-view-bose"),
  generic: document.getElementById("project-view-generic")
};
var projectHashes = { triumph: "#project/org-retail", bose: "#project/bose-gc" };
PROJECT_DATA.forEach(function(p){ projectHashes[p.id] = "#project/" + p.id; });
var quickPanel = document.getElementById("quick-panel");
var qnProjectsBtn = document.getElementById("qn-projects");

function visibleProjectView(){
  var found = null;
  Object.keys(projectViews).forEach(function(k){
    if(projectViews[k] && !projectViews[k].hidden) found = projectViews[k];
  });
  return found;
}
function setQuickActive(key){
  document.querySelectorAll("[data-qn]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-qn") === key);
  });
}
function closeQuickPanel(){
  quickPanel.hidden = true;
  qnProjectsBtn.setAttribute("aria-expanded", "false");
}
function openProjectPage(key){
  var generic = null;
  PROJECT_DATA.forEach(function(p){ if(p.id === key) generic = p; });
  var viewKey = generic ? "generic" : key;
  var view = projectViews[viewKey];
  if(!view) return;
  if(generic) renderGeneric(generic);
  homeView.hidden = true;
  Object.keys(projectViews).forEach(function(k){ projectViews[k].hidden = k !== viewKey; });
  document.body.setAttribute("data-view", "project");
  closeQuickPanel();
  setQuickActive("projects");
  window.__PAGE_PROJECT__ = key;
  navStateSet(NAV_STATE_KEYS.project, key);
  if(history.replaceState){
    try { history.replaceState(null, "", (PROJECT_FILES[key] || "") + projectHashes[key]); }
    catch(e){ try { history.replaceState(null, "", projectHashes[key]); } catch(e2){} }
  }
  window.scrollTo({top:0, behavior:"instant"});
  if(typeof maybeEnterProject === "function") maybeEnterProject(key);
  onScroll();
}
function goHome(anchor){
  navStateSet(NAV_STATE_KEYS.project, null);
  if(window.__PAGE_PROJECT__){ location.href="index.html"+(anchor&&anchor!=="top"?"#"+anchor:""); return; }
  if(typeof stopProjectTimers === "function") stopProjectTimers();
  Object.keys(projectViews).forEach(function(k){ projectViews[k].hidden = true; });
  homeView.hidden = false;
  renderRail("triumph");
renderRail("bose");
renderTriumphSim();
document.body.setAttribute("data-view", "home");
  closeQuickPanel();
  setQuickActive(anchor && anchor !== "top" ? anchor : "home");
  window.__PAGE_PROJECT__ = null;
  if(history.replaceState){
    try { history.replaceState(null, "", "index.html" + (anchor && anchor !== "top" ? "#" + anchor : "#top")); }
    catch(e){ try { history.replaceState(null, "", anchor && anchor !== "top" ? "#" + anchor : "#top"); } catch(e2){} }
  }
  if(anchor && anchor !== "top"){
    var el = document.getElementById(anchor);
    if(el){ el.scrollIntoView({behavior:"smooth"}); onScroll(); return; }
  }
  window.scrollTo({top:0, behavior:"smooth"});
  onScroll();
}
document.querySelectorAll("[data-open-project]").forEach(function(b){
  b.addEventListener("click", function(){ var id=b.getAttribute("data-open-project"); var f=PROJECT_FILES[id]; navStateSet(NAV_STATE_KEYS.project, id); if(f && window.__PAGE_PROJECT__!==id) location.href=f+(projectHashes[id]||""); else openProjectPage(id); });
});
document.querySelectorAll("[data-goto]").forEach(function(b){
  b.addEventListener("click", function(){
    var target = b.getAttribute("data-goto");
    var view = visibleProjectView();
    if(target === "contact" && view){
      closeQuickPanel(); setQuickActive("contact");
      view.querySelector("footer").scrollIntoView({behavior:"smooth"});
      return;
    }
    goHome(target === "home" ? "top" : target);
  });
});
qnProjectsBtn.addEventListener("click", function(e){
  e.stopPropagation();
  var willOpen = quickPanel.hidden;
  quickPanel.hidden = !willOpen;
  qnProjectsBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
  if(willOpen && !visibleProjectView()) setQuickActive("projects");
});
quickPanel.addEventListener("click", function(e){ e.stopPropagation(); });
document.addEventListener("click", function(){ if(!quickPanel.hidden) closeQuickPanel(); });
document.addEventListener("keydown", function(e){ if(e.key === "Escape") closeQuickPanel(); });

/* header / in-page anchors route back home from a project view */
document.querySelectorAll('header.top a[href^="#"], #mobile-menu a[href^="#"]').forEach(function(a){
  a.addEventListener("click", function(e){
    if(!visibleProjectView()) return;
    e.preventDefault();
    var id = a.getAttribute("href").slice(1);
    goHome(id === "top" ? "top" : id);
  });
});

/* interactive model tabs, scoped per project page */
document.querySelectorAll(".model").forEach(function(model){
  model.querySelectorAll("[data-model]").forEach(function(b){
    b.addEventListener("click", function(){
      var key = b.getAttribute("data-model");
      model.querySelectorAll("[data-model]").forEach(function(x){
        var on = x === b;
        x.classList.toggle("on", on);
        x.setAttribute("aria-selected", on ? "true" : "false");
      });
      model.querySelectorAll("[data-model-panel]").forEach(function(panel){
        panel.hidden = panel.getAttribute("data-model-panel") !== key;
      });
    });
  });
});

/* ---------- Bose page: portfolio radar + NPL flow + advantages + launch simulator
   Content ported from the original GitHub page (project_npl_sound.html) ---------- */
var BOSE_CATS = ["TWS", "Headphones", "Open", "Home"];
var BOSE_DATA = {
  "TWS": [["ANC",98],["Comfort",95],["Sound",90],["Battery",85],["Price",70]],
  "Headphones": [["ANC",95],["Comfort",98],["Sound",95],["Battery",90],["Price",60]],
  "Open": [["ANC",20],["Comfort",99],["Sound",80],["Awareness",100],["Price",80]],
  "Home": [["Immersion",100],["Clarity",95],["Bass",90],["Connectivity",85],["Price",60]]
};
var BOSE_I18N = {
  "zh-TW": {
    "cats": {
      "TWS": "真無線耳機",
      "Headphones": "耳罩式耳機",
      "Open": "開放式耳機",
      "Home": "家庭娛樂劇院"
    },
    "subjects": {
      "ANC": "主動降噪",
      "Comfort": "舒適度",
      "Sound": "音質",
      "Battery": "續航力",
      "Price": "價格",
      "Awareness": "環境感知",
      "Immersion": "沉浸感",
      "Clarity": "清晰度",
      "Bass": "低音",
      "Connectivity": "連線穩定"
    },
    "products": {
      "TWS": {
        "name": "真無線耳機",
        "desc": "針對通勤及日常使用，示範降噪、舒適度與操作。"
      },
      "Headphones": {
        "name": "耳罩式耳機",
        "desc": "對照長時間配戴與沉浸式聆聽情境設計體驗。"
      },
      "Open": {
        "name": "開放式耳機",
        "desc": "依環境感知、活動及佩戴需求安排體驗。"
      },
      "Home": {
        "name": "家庭劇院",
        "desc": "根據顧客空間及影音需求設計試聽與示範。"
      }
    },
    "flow": [
      [
        "01",
        "Roadmap",
        "規劃上市時程、培訓資源及 未上市新品資訊揭露。"
      ],
      [
        "02",
        "Segment",
        "依市場、客群與通路需求，定義產品賣點。"
      ],
      [
        "03",
        "GTM 策略",
        "共製產品簡報及影片，各市場在地化。"
      ],
      [
        "04",
        "Launch",
        "按上市進度分階段培訓，補足前線能力。"
      ],
      [
        "05",
        "Ecosystem",
        "培育通路講師、店長，依績效持續改善。"
      ]
    ],
    "adv": [
      [
        "產品價值轉譯",
        "把降噪、音質等技術轉化為顧客能感受的價值，依產品、客群與市場文化設計歌單、片單、情境展示及銷售帶教。"
      ],
      [
        "跨市場培訓整合",
        "以業績與重要性排序專案、儀表板追蹤進度，整合新品教材及影片共同製作、各市場在地化，將交付週期由約七週縮短至三週。"
      ],
      [
        "通路與人才發展",
        "透過店長能力標準、一對一輔導與經銷商講師、教材及評核制度，讓原廠團隊從重複授課轉為培育管理者與品質監督。"
      ]
    ],
    "simSteps": [
      "市場情報分析",
      "戰略賦能部署",
      "商務影響示意"
    ],
    "simWait": "等待管理決策…",
    "simReset": "重置演練",
    "outcomeK": "可能結果",
    "impactK": "示意影響",
    "scenarios": [
      {
        "signal": "競品發動價格戰，低價降噪耳機的吸引力正在提升。",
        "options": [
          {
            "label": "直接價格戰",
            "desc": "以折扣迎戰競品，由各區自行擬定促銷訊息。",
            "outcome": "可能短期增加吸引力，但品牌差異化與利潤空間面臨壓力。",
            "impact": "價格競爭 ↑｜毛利壓力 ↑"
          },
          {
            "label": "價值定位與共製賦能",
            "desc": "跨市場共製降噪體驗、比較話術與訓練素材，再依顧客情境在地化。",
            "outcome": "讓同仁更能說清楚產品價值，降低重複製作，支持價值銷售。",
            "impact": "差異化 ↑｜重複工時 ↓"
          }
        ]
      },
      {
        "signal": "開放式耳機上市後，顧客對環境感知與漏音存在疑慮。",
        "options": [
          {
            "label": "只強調舒適宣傳",
            "desc": "持續主打配戴特色，未具體處理疑慮。",
            "outcome": "產品特色可能被理解，但顧客預期落差與信任風險尚未解決。",
            "impact": "預期落差風險 ↑"
          },
          {
            "label": "情境展示與通路帶教",
            "desc": "以實際產品特性設計展示方式，提供講師與店長客觀說明及練習。",
            "outcome": "協助前線正確管理顧客期待，讓不同通路能一致說明產品適用情境。",
            "impact": "產品理解 ↑｜信任風險 ↓"
          }
        ]
      },
      {
        "signal": "節慶購物季將至，各市場家庭影音產品需求及上市進度不一。",
        "options": [
          {
            "label": "只推單品促銷",
            "desc": "各市場以單品優惠及自製內容快速應對。",
            "outcome": "可聚焦短期促銷，但可能出現重工與顧客整體需求未被辨識。",
            "impact": "短期執行快｜共製效益低"
          },
          {
            "label": "區域共製、分階段賦能",
            "desc": "共製家庭娛樂展示、片單及銷售流程；依市場進度與授權部署。",
            "outcome": "保留在地彈性和資訊治理，以體驗式銷售支援整體解決方案。",
            "impact": "上市準備度 ↑｜共製效益 ↑"
          }
        ]
      }
    ]
  },
  "en": {
    "cats": {
      "TWS": "True Wireless Earbuds",
      "Headphones": "Over-ear Headphones",
      "Open": "Open-ear Headphones",
      "Home": "Home Theater"
    },
    "subjects": {
      "ANC": "ANC",
      "Comfort": "Comfort",
      "Sound": "Sound",
      "Battery": "Battery",
      "Price": "Price",
      "Awareness": "Awareness",
      "Immersion": "Immersion",
      "Clarity": "Clarity",
      "Bass": "Bass",
      "Connectivity": "Connectivity"
    },
    "products": {
      "TWS": {
        "name": "True Wireless Earbuds",
        "desc": "Demonstrate noise cancellation, comfort and operation for commuting and everyday use."
      },
      "Headphones": {
        "name": "Over-ear Headphones",
        "desc": "Design listening experiences for extended wear and immersive listening."
      },
      "Open": {
        "name": "Open-ear Headphones",
        "desc": "Build demos around environmental awareness, activity and wearing preferences."
      },
      "Home": {
        "name": "Home Audio",
        "desc": "Tailor listening and demonstration to the customer's space and audiovisual needs."
      }
    },
    "flow": [
      [
        "01",
        "Roadmap",
        "Plan launch timing, training resources and unreleased-product disclosure."
      ],
      [
        "02",
        "Segment",
        "Define product value for each market, customer and channel."
      ],
      [
        "03",
        "GTM Strategy",
        "Co-produce launch slides and videos; adapt locally."
      ],
      [
        "04",
        "Launch",
        "Phase training by launch timing; close frontline capability gaps."
      ],
      [
        "05",
        "Ecosystem",
        "Develop channel trainers and managers; improve through performance feedback."
      ]
    ],
    "adv": [
      [
        "Product Value Translation",
        "Turn audio and noise-cancellation technology into customer-perceived value through product-specific playlists, video selections, demonstrations and localized sales coaching."
      ],
      [
        "Cross-market Training Integration",
        "Prioritize by sales impact, track progress in dashboards and produce shared materials and videos for local adaptation, shortening delivery from about seven to three weeks."
      ],
      [
        "Channel & Talent Development",
        "Use store-manager competency standards, individual coaching, distributor instructors, materials and assessments to shift from repeated direct delivery to developing managers and quality oversight."
      ]
    ],
    "simSteps": [
      "Market Intelligence",
      "Enablement Deployment",
      "Illustrative Business Impact"
    ],
    "simWait": "Awaiting a management decision…",
    "simReset": "Reset scenario",
    "outcomeK": "Potential outcome",
    "impactK": "Illustrative impact",
    "scenarios": [
      {
        "signal": "Competitors start a price war, increasing the appeal of low-cost noise-cancelling earbuds.",
        "options": [
          {
            "label": "Direct price competition",
            "desc": "Respond with discounts and separate local promotions.",
            "outcome": "May increase short-term appeal, but differentiation and margins are under pressure.",
            "impact": "Price competition ↑ | margin pressure ↑"
          },
          {
            "label": "Value positioning and shared enablement",
            "desc": "Share noise-cancellation demos, comparison scripts and training materials, then localize customer scenarios.",
            "outcome": "Supports clear product value, reduces duplicated production and enables value-led selling.",
            "impact": "Differentiation ↑ | duplicate work ↓"
          }
        ]
      },
      {
        "signal": "After an open-ear product launch, customers raise concerns about environmental awareness and sound leakage.",
        "options": [
          {
            "label": "Emphasize comfort alone",
            "desc": "Continue comfort-focused messaging without addressing concerns concretely.",
            "outcome": "Customers may understand comfort while expectation gaps and trust risks remain.",
            "impact": "Expectation-gap risk ↑"
          },
          {
            "label": "Scenario demonstrations and channel coaching",
            "desc": "Develop demonstrations based on product characteristics, training instructors and managers to explain limitations objectively.",
            "outcome": "Helps frontline staff manage expectations and consistently communicate suitable use cases across channels.",
            "impact": "Product understanding ↑ | trust risk ↓"
          }
        ]
      },
      {
        "signal": "Holiday shopping is approaching; home-audio demand and local launch timing differ across markets.",
        "options": [
          {
            "label": "Promote standalone products",
            "desc": "Each market reacts with product discounts and independently produced content.",
            "outcome": "May support immediate promotions but can duplicate work and miss broader customer needs.",
            "impact": "Fast short-term execution | limited sharing benefit"
          },
          {
            "label": "Shared production and phased enablement",
            "desc": "Co-produce home-audio demos, playlists and sales processes; deploy based on local launch timing and authorization.",
            "outcome": "Preserves localization and information governance, supporting experience-based solution selling.",
            "impact": "Readiness ↑ | sharing benefit ↑"
          }
        ]
      }
    ]
  },
  "zh-CN": {
    "cats": {
      "TWS": "真无线耳机",
      "Headphones": "耳罩式耳机",
      "Open": "开放式耳机",
      "Home": "家庭娱乐剧院"
    },
    "subjects": {
      "ANC": "主动降噪",
      "Comfort": "舒适度",
      "Sound": "音质",
      "Battery": "续航力",
      "Price": "价格",
      "Awareness": "环境感知",
      "Immersion": "沉浸感",
      "Clarity": "清晰度",
      "Bass": "低音",
      "Connectivity": "连线稳定"
    },
    "products": {
      "TWS": {
        "name": "真无线耳机",
        "desc": "针对通勤及日常使用，示范降噪、舒适度与操作。"
      },
      "Headphones": {
        "name": "耳罩式耳机",
        "desc": "对照长时间佩戴与沉浸式聆听情境设计体验。"
      },
      "Open": {
        "name": "开放式耳机",
        "desc": "依环境感知、活动及佩戴需求安排体验。"
      },
      "Home": {
        "name": "家庭影院",
        "desc": "根据顾客空间及影音需求设计试听与示范。"
      }
    },
    "flow": [
      [
        "01",
        "Roadmap",
        "规划上市时程、培训资源及 未上市新品信息披露。"
      ],
      [
        "02",
        "Segment",
        "依市场、客群与渠道需求，定义产品卖点。"
      ],
      [
        "03",
        "GTM 策略",
        "共制产品简报及影片，各市场本地化。"
      ],
      [
        "04",
        "Launch",
        "按上市进度分阶段培训，补足一线能力。"
      ],
      [
        "05",
        "Ecosystem",
        "培养渠道讲师、店长，依绩效持续改善。"
      ]
    ],
    "adv": [
      [
        "产品价值转译",
        "把降噪、音质等技术转化为顾客能感受的价值，依产品、客群与市场文化设计歌单、片单、情境展示及销售带教。"
      ],
      [
        "跨市场培训整合",
        "以业绩与重要性排序项目、仪表板追踪进度，整合新品教材及影片共同制作、各市场本地化，将交付周期由约七周缩短至三周。"
      ],
      [
        "渠道与人才发展",
        "通过店长能力标准、一对一辅导与经销商讲师、教材及评核制度，让原厂团队从重复授课转为培养管理者与质量监督。"
      ]
    ],
    "simSteps": [
      "市场情报分析",
      "战略赋能部署",
      "商务影响示意"
    ],
    "simWait": "等待管理决策…",
    "simReset": "重置演练",
    "outcomeK": "可能结果",
    "impactK": "示意影响",
    "scenarios": [
      {
        "signal": "竞品发起价格战，低价降噪耳机的吸引力正在提升。",
        "options": [
          {
            "label": "直接价格战",
            "desc": "以折扣迎战竞品，由各区自行拟定促销信息。",
            "outcome": "可能短期增加吸引力，但品牌差异化与利润空间面临压力。",
            "impact": "价格竞争 ↑｜毛利压力 ↑"
          },
          {
            "label": "价值定位与共制赋能",
            "desc": "跨市场共制降噪体验、比较话术与培训素材，再依顾客情境本地化。",
            "outcome": "让同仁更能说清楚产品价值，降低重复制作，支持价值销售。",
            "impact": "差异化 ↑｜重复工时 ↓"
          }
        ]
      },
      {
        "signal": "开放式耳机上市后，顾客对环境感知与漏音存在疑虑。",
        "options": [
          {
            "label": "只强调舒适宣传",
            "desc": "持续主打佩戴特色，未具体处理疑虑。",
            "outcome": "产品特色可能被理解，但顾客预期落差与信任风险尚未解决。",
            "impact": "预期落差风险 ↑"
          },
          {
            "label": "情境展示与渠道带教",
            "desc": "以实际产品特性设计展示方式，提供讲师与店长客观说明及练习。",
            "outcome": "协助一线正确管理顾客期待，让不同渠道能一致说明产品适用情境。",
            "impact": "产品理解 ↑｜信任风险 ↓"
          }
        ]
      },
      {
        "signal": "节庆购物季将至，各市场家庭影音产品需求及上市进度不一。",
        "options": [
          {
            "label": "只推单品促销",
            "desc": "各市场以单品优惠及自制内容快速应对。",
            "outcome": "可聚焦短期促销，但可能出现重工与顾客整体需求未被识别。",
            "impact": "短期执行快｜共制效益低"
          },
          {
            "label": "区域共制、分阶段赋能",
            "desc": "共制家庭娱乐展示、片单及销售流程；依市场进度与授权部署。",
            "outcome": "保留本地弹性和信息治理，以体验式销售支持整体解决方案。",
            "impact": "上市准备度 ↑｜共制效益 ↑"
          }
        ]
      }
    ]
  }
};
var boseCat = "TWS", simScenario = 0, simOption = null;

function boseEsc(t){ return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

function renderBose(){
  var L = BOSE_I18N[currentLang] || BOSE_I18N["zh-TW"];
  var tabs = document.getElementById("bose-cat-tabs");
  if(!tabs) return;
  tabs.innerHTML = BOSE_CATS.map(function(c){
    return '<button type="button" role="tab" data-bose-cat="' + c + '" aria-selected="' +
      (c === boseCat) + '" class="' + (c === boseCat ? "on" : "") + '">' + boseEsc(L.cats[c]) + "</button>";
  }).join("");

  /* radar chart (hand-authored SVG, same data as the original page) */
  var data = BOSE_DATA[boseCat], cx = 180, cy = 152, R = 92, n = data.length;
  function pt(i, v){
    var a = -Math.PI / 2 + i * 2 * Math.PI / n, r = R * v / 100;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function ring(v){
    return data.map(function(_, i){ var p = pt(i, v); return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
  }
  var svg = '<svg viewBox="0 0 360 304" aria-hidden="true">';
  [25, 50, 75, 100].forEach(function(v){ svg += '<polygon class="radar-grid" points="' + ring(v) + '"/>'; });
  data.forEach(function(_, i){
    var p = pt(i, 100);
    svg += '<line class="radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>';
  });
  svg += '<polygon class="radar-poly" points="' +
    data.map(function(d, i){ var p = pt(i, d[1]); return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>';
  data.forEach(function(d, i){
    var p = pt(i, d[1]);
    svg += '<circle class="radar-dot" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4"/>';
    var a = -Math.PI / 2 + i * 2 * Math.PI / n;
    var lx = cx + (R + 20) * Math.cos(a), ly = cy + (R + 20) * Math.sin(a);
    var anchor = Math.cos(a) > 0.35 ? "start" : (Math.cos(a) < -0.35 ? "end" : "middle");
    svg += '<text class="radar-label" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) +
      '" text-anchor="' + anchor + '">' + boseEsc(L.subjects[d[0]]) +
      ' <tspan class="radar-val">' + d[1] + "</tspan></text>";
  });
  svg += "</svg>";
  var radar = document.getElementById("bose-radar");
  radar.innerHTML = svg;
  radar.setAttribute("aria-label", L.cats[boseCat] + ": " +
    data.map(function(d){ return L.subjects[d[0]] + " " + d[1]; }).join(", "));
  document.getElementById("bose-prod-cat").textContent = L.cats[boseCat];
  document.getElementById("bose-prod-name").textContent = L.products[boseCat].name;
  document.getElementById("bose-prod-desc").textContent = L.products[boseCat].desc;

  document.getElementById("bose-flow").innerHTML = uflowHTML(L.flow.map(function(f){
    return { title: f[1], desc: f[2] };
  }), false);

  var advHost = document.getElementById("bose-adv");
  if(advHost) advHost.innerHTML = L.adv.map(function(a, i){
    return '<article class="adv"><div class="no">0' + (i + 1) + "</div><h3>" + boseEsc(a[0]) +
      "</h3><p>" + boseEsc(a[1]) + "</p></article>";
  }).join("");

  renderSim(L);
}

function renderSim(L){
  L = L || BOSE_I18N[currentLang] || BOSE_I18N["zh-TW"];
  var sc = L.scenarios[simScenario];
  var col1 = '<div class="sim-col' + (simOption !== null ? " dim" : "") + '">' +
    '<span class="step-k">STEP 1</span><h4>' + boseEsc(L.simSteps[0]) + "</h4>" +
    L.scenarios.map(function(s, i){
      return '<button type="button" class="sim-btn' + (i === simScenario ? " on" : "") +
        '" data-sim-scenario="' + i + '" aria-pressed="' + (i === simScenario) + '">' +
        boseEsc(s.signal) + "</button>";
    }).join("") + "</div>";
  var col2 = '<div class="sim-col' + (simOption !== null ? " dim" : "") + '">' +
    '<span class="step-k">STEP 2</span><h4>' + boseEsc(L.simSteps[1]) + "</h4>" +
    sc.options.map(function(o, i){
      return '<button type="button" class="sim-btn' + (i === simOption ? " picked" : "") +
        '" data-sim-option="' + i + '" aria-pressed="' + (i === simOption) + '"><b>' +
        boseEsc(o.label) + "</b><span>" + boseEsc(o.desc) + "</span></button>";
    }).join("") + "</div>";
  var col3;
  if(simOption !== null){
    var o = sc.options[simOption];
    col3 = '<div class="sim-col"><span class="step-k">STEP 3</span><h4>' + boseEsc(L.simSteps[2]) + "</h4>" +
      '<div class="sim-outcome"><div class="k2">' + boseEsc(L.outcomeK) + "</div><p>" + boseEsc(o.outcome) + "</p></div>" +
      '<div class="sim-impact"><div class="k2">' + boseEsc(L.impactK) + "</div><b>" + boseEsc(o.impact) + "</b></div>" +
      '<button type="button" class="sim-reset" data-sim-reset="1">' + boseEsc(L.simReset) + "</button></div>";
  } else {
    col3 = '<div class="sim-col dim"><span class="step-k">STEP 3</span><h4>' + boseEsc(L.simSteps[2]) + "</h4>" +
      '<div class="sim-wait">' + boseEsc(L.simWait) + "</div></div>";
  }
  document.getElementById("bose-sim").innerHTML = col1 + col2 + col3;
}

document.getElementById("bose-cat-tabs").addEventListener("click", function(e){
  var b = e.target.closest("[data-bose-cat]"); if(!b) return;
  boseCat = b.getAttribute("data-bose-cat");
  renderBose();
});
document.getElementById("bose-sim").addEventListener("click", function(e){
  var s = e.target.closest("[data-sim-scenario]");
  var o = e.target.closest("[data-sim-option]");
  var r = e.target.closest("[data-sim-reset]");
  if(s){ simScenario = parseInt(s.getAttribute("data-sim-scenario"), 10); simOption = null; renderSim(); }
  else if(o){ simOption = parseInt(o.getAttribute("data-sim-option"), 10); renderSim(); }
  else if(r){ simOption = null; renderSim(); }
});
renderBose();

/* Restore shared state before first project render: language and font
   scale survive refresh and page-to-page navigation. */
function moveSimIntro(secId){
  var sec = document.getElementById(secId); if(!sec) return;
  var intro = sec.querySelector(".sec-intro"), panel = sec.querySelector(".sim, .gen-sim");
  if(intro && panel && intro.parentNode !== panel){
    intro.classList.add("sim-intro");
    panel.insertBefore(intro, panel.firstChild);
  }
}
moveSimIntro("simulator-triumph");
moveSimIntro("simulator-bose");
moveSimIntro("gen-simulator");
setLang(savedLang());
setFont(savedFont());
document.body.setAttribute("data-view", "home");
setQuickActive("home");
var LEGACY={"org-retail":"triumph","org_retail":"triumph","bose-gc":"bose","npl-sound":"bose","npl_sound":"bose","pgp":"pgp_retail","pgp-retail":"pgp_retail","sss":"sss_master_trainer","galaxy":"learn_with_galaxy","resume":"resume_creation","apac":"apac_leadership","ems":"ems_retail","fossil":"fossil_q","gcp":"gcp_learner"};
function projectFromHash(){
  if(location.hash.indexOf("#project/") !== 0) return null;
  var lid = location.hash.slice(9);
  var key = LEGACY[lid] || lid;
  return PROJECT_FILES[key] ? key : null;
}
/* Priority: #project/<id> hash (the project last opened on screen, e.g.
   Samsung file + #project/pgp_retail after an in-page jump) wins over the
   loaded file's default project; otherwise the project file itself wins.
   openProjectPage then rewrites path + hash + currentProject to match.
   Plain home (no project path/hash) stays home and clears any stale
   currentProject, so refreshing home does not bounce back to a project. */
var hashProject = projectFromHash();
if(hashProject && hashProject !== window.__PAGE_PROJECT__) openProjectPage(hashProject);
else if(window.__PAGE_PROJECT__) openProjectPage(window.__PAGE_PROJECT__);
else {
  navStateSet(NAV_STATE_KEYS.project, null);
  if(location.hash.length > 1){ var el = document.getElementById(location.hash.slice(1)); if(el) el.scrollIntoView(); }
}
window.addEventListener("hashchange", function(){
  var key = projectFromHash();
  if(key && key !== window.__PAGE_PROJECT__) openProjectPage(key);
});
