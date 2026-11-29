# Graph Report - IM3047_GiaoTiepTrongKinhDoanh_L05  (2026-11-11)

## Corpus Check
- 90 files · ~64,742 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 11, .css 3)

## Summary
- 370 nodes · 661 edges · 43 communities (18 shown, 25 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- App Shell, Routing & Handbook
- Scam Simulation Lab Module
- Platform Docs & Video Walkthrough
- Pledge & Quiz Certificate Canvas
- Package Manifest & Build Deps
- Poster: 3-No 2-Must 1-Report Rules
- Web Audio Sound Engine
- Fanpage Cover Banner Graphic
- Poster: Three Digital Defense Pillars
- Poster: Digital Citizen Pledge
- Poster: Interactive Simulation Lab
- Lab Scam Scenarios Dataset
- Phishing Link Heuristic Scanner
- Social & Docs SVG Sprite
- Cyber Matrix Canvas Background
- Password Strength & Entropy Checker
- Hero Isometric Stack Illustration
- Walkthrough: Handbook Detail Scene
- Walkthrough: Handbook Filter Scene
- Walkthrough: Intro Hook Scene
- Favicon Lightning Icon Graphic
- Vite Logo Asset
- JavaScript Logo Asset

## God Nodes (most connected - your core abstractions)
1. `icon()` - 21 edges
2. `trackCommunityEvent()` - 15 edges
3. `downloadPledgeCertificate()` - 13 edges
4. `renderLabPage()` - 13 edges
5. `showToast()` - 13 edges
6. `SoundEngine` - 12 edges
7. `downloadQuizCertificate()` - 12 edges
8. `escapeHtml()` - 12 edges
9. `renderHome()` - 12 edges
10. `renderHandbook()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `HK261_IM3047_BTL_CySafe` --references--> `CySafe Vietnam — Nền Tảng Phòng Vệ Số Toàn Dân`  [INFERRED]
  README.md → index.html
- `HK261_IM3047_BTL_CySafe` --references--> `Nền tảng phòng vệ số CySafe`  [INFERRED]
  README.md → video_walkthrough.md
- `Nền tảng phòng vệ số CySafe` --semantically_similar_to--> `CySafe Vietnam — Nền Tảng Phòng Vệ Số Toàn Dân`  [INFERRED] [semantically similar]
  video_walkthrough.md → index.html
- `handleClueDiscovery()` --calls--> `trackCommunityEvent()`  [EXTRACTED]
  src/js/lab.js → src/js/analytics.js
- `shareLabScenario()` --calls--> `trackCommunityEvent()`  [EXTRACTED]
  src/js/lab.js → src/js/analytics.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **CySafe Core Digital Defense Modules** — video_walkthrough_cam_nang_module, video_walkthrough_cong_cu_module, video_walkthrough_phong_lab_module, video_walkthrough_kiem_tra_csi, video_walkthrough_ky_cam_ket_so [EXTRACTED 1.00]
- **3-Layer URL Protection Pipeline (Quét Link An Toàn)** — video_walkthrough_heuristic_scanner, video_walkthrough_anti_phishing_db, video_walkthrough_google_safe_browsing [EXTRACTED 1.00]
- **CySafe Vietnam Core Platform Pillars** — public_fanpage_00_anh_bia_fanpage_golden_rules_3_khong_2_phai_1_bao_cao, public_fanpage_00_anh_bia_fanpage_malicious_link_and_password_tool, public_fanpage_00_anh_bia_fanpage_multichannel_simulation_lab [EXTRACTED 1.00]
- **Three-Stage Citizen Digital Defense Workflow** — public_fanpage_00_anh_bia_fanpage_tinh_tao_nhan_dien, public_fanpage_00_anh_bia_fanpage_chu_dong_phong_ve, public_fanpage_00_anh_bia_fanpage_to_giac_lan_toa [EXTRACTED 1.00]
- **CySafe Vietnam Access & Reporting Channels** — public_fanpage_00_anh_bia_fanpage_cysafe_website_url, public_fanpage_00_anh_bia_fanpage_hotline_156, public_fanpage_00_anh_bia_fanpage_antoancungcysafe_hashtag [EXTRACTED 1.00]
- **3 Không: Defensive Non-Compliance Rules** — public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_khong_cung_cap_otp_mat_khau_cccd, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_khong_bam_link_la_sms_tai_apk, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_khong_chuyen_tien_gia_danh_co_quan_chuc_nang [EXTRACTED 1.00]
- **3-2-1 Online Scam Prevention and Reporting Workflow** — public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_khong_cung_cap_otp_mat_khau_cccd, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_khong_bam_link_la_sms_tai_apk, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_khong_chuyen_tien_gia_danh_co_quan_chuc_nang, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_xac_minh_danh_tinh_tong_dai_chinh_thuc, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_bao_mat_2_lop_2fa_va_sinh_trac_hoc, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_tong_dai_156, public_fanpage_01_quy_tac_3_khong_2_phai_1_bao_cao_canhbao_khonggianmang_vn [EXTRACTED 1.00]
- **3 Trụ Cột Phòng Tuyến Số Defense Lifecycle (Recognize -> Defend -> Report & Spread)** — public_fanpage_02_ba_tru_cot_phong_tuyen_so_pillar_01_tinh_tao_nhan_dien, public_fanpage_02_ba_tru_cot_phong_tuyen_so_pillar_02_chu_dong_phong_ve, public_fanpage_02_ba_tru_cot_phong_tuyen_so_pillar_03_to_giac_lan_toa [EXTRACTED 1.00]
- **4 Kênh Mô Phỏng Thực Chiến tại CySafe Vietnam** — public_fanpage_03_phong_lab_mo_phong_thuc_chien_simulation_lab, public_fanpage_03_phong_lab_mo_phong_thuc_chien_sms_brandname_scam, public_fanpage_03_phong_lab_mo_phong_thuc_chien_zalo_messenger_scam, public_fanpage_03_phong_lab_mo_phong_thuc_chien_deepfake_video_scam, public_fanpage_03_phong_lab_mo_phong_thuc_chien_malicious_email_scam [EXTRACTED 1.00]
- **Bộ Công Cụ Tự Vệ Số Miễn Phí Tích Hợp** — public_fanpage_03_phong_lab_mo_phong_thuc_chien_simulation_lab, public_fanpage_03_phong_lab_mo_phong_thuc_chien_link_scanner_tool, public_fanpage_03_phong_lab_mo_phong_thuc_chien_password_checker_tool [EXTRACTED 1.00]
- **3 Lời Cam Kết Vàng Anti-Scam Behavioral Framework** — public_fanpage_04_ky_cam_ket_cong_dan_so_ba_loi_cam_ket_vang, public_fanpage_04_ky_cam_ket_cong_dan_so_otp_password_cccd_protection, public_fanpage_04_ky_cam_ket_cong_dan_so_link_and_app_hygiene, public_fanpage_04_ky_cam_ket_cong_dan_so_family_vigilance_advocacy [EXTRACTED 1.00]
- **Civic Anti-Scam Conversion Funnel (Threat Urgency to Digital Certificate)** — public_fanpage_04_ky_cam_ket_cong_dan_so_scam_threat_metrics, public_fanpage_04_ky_cam_ket_cong_dan_so_citizen_pledge_adoption_metric, public_fanpage_04_ky_cam_ket_cong_dan_so_cong_dan_so_tien_phong_pledge, public_fanpage_04_ky_cam_ket_cong_dan_so_giay_chung_nhan_dien_tu, public_fanpage_04_ky_cam_ket_cong_dan_so_cysafe [INFERRED 0.85]
- **Exploded Isometric Dual-Layer Stack** — src_assets_hero_top_wireframe_layer, src_assets_hero_vertical_alignment_guides, src_assets_hero_bottom_purple_layer [EXTRACTED 1.00]
- **SVG Icon Sprite Sheet Symbols** — public_icons_bluesky_icon, public_icons_discord_icon, public_icons_documentation_icon, public_icons_github_icon, public_icons_social_icon, public_icons_x_icon [EXTRACTED 1.00]
- **Monochrome Platform Brand Icons (#08060d)** — public_icons_bluesky_icon, public_icons_discord_icon, public_icons_github_icon, public_icons_x_icon [INFERRED 0.95]

## Communities (43 total, 25 thin omitted)

### Community 0 - "App Shell, Routing & Handbook"
Cohesion: 0.07
Nodes (57): bumpCounter(), COMMUNITY_EVENTS, getCommunityCounters(), isDev, sanitizePayload(), trackCommunityEvent(), CAMPAIGN_HASHTAG, FACEBOOK_URL (+49 more)

### Community 1 - "Scam Simulation Lab Module"
Cohesion: 0.13
Nodes (41): bindLabTopEvents(), bindOutcomeModalEvents(), bindWorkspaceEvents(), buildConversationTurns(), CHANNEL_META, cleanupLabPage(), closeLabOutcomeModal(), DIFFICULTY_META (+33 more)

### Community 2 - "Platform Docs & Video Walkthrough"
Cohesion: 0.11
Nodes (22): Bộ Công An, Cục An ninh mạng, CySafe Vietnam — Nền Tảng Phòng Vệ Số Toàn Dân, index.html Web Entrypoint, Phong trào toàn dân bảo vệ không gian mạng, /src/main.js Module Script, Google Fonts Stack (Source Serif 4, Be Vietnam Pro, JetBrains Mono), HK261_IM3047_BTL_CySafe (+14 more)

### Community 3 - "Pledge & Quiz Certificate Canvas"
Cohesion: 0.27
Nodes (16): C, canvasToPNG(), createCanvas(), downloadPledgeCertificate(), downloadQuizCertificate(), drawFooter(), drawFrame(), drawHeader() (+8 more)

### Community 4 - "Package Manifest & Build Deps"
Cohesion: 0.15
Nodes (14): dependencies, @vercel/analytics@^2.0.1, devDependencies, vite@^8.3.0, name, private, scripts, build (+6 more)

### Community 5 - "Poster: 3-No 2-Must 1-Report Rules"
Cohesion: 0.23
Nodes (7): Cẩm nang An toàn số, canhbao.khonggianmang.vn, CySafe Vietnam, cysafe-website.vercel.app, Infographic: Quy tắc vàng 3 Không - 2 Phải - 1 Báo cáo, Lừa đảo trực tuyến, Tổng đài 156

### Community 7 - "Fanpage Cover Banner Graphic"
Cohesion: 0.29
Nodes (12): #AnToanCungCySafe, Chủ động phòng vệ, CySafe Vietnam (Nền Tảng Phòng Vệ Số Toàn Dân), cysafe-website.vercel.app, Multi-Generational Family Online Scam Protection, CySafe Vietnam Fanpage Cover Banner (00-anh-bia-fanpage), Quy tắc vàng: 3 Không – 2 Phải – 1 Báo cáo, Tổng đài phản ánh 156 (+4 more)

### Community 8 - "Poster: Three Digital Defense Pillars"
Cohesion: 0.28
Nodes (12): CySafe Platform (cysafe-website.vercel.app / #AnToanCungCySafe), Deepfake Video Call Relative Impersonation, Website Domain Verification Before Login, Tổng Đài 156 (Scam Message & Call Reporting Hotline), Police & Court Phone Transfer Scam Rule, Intergenerational Family Digital Self-Defense, Mặt Trận An Ninh Mạng Toàn Dân (All-People Cybersecurity Front), Pillar 01: Tỉnh Táo Nhận Diện (Vigilant Threat Recognition) (+4 more)

### Community 9 - "Poster: Digital Citizen Pledge"
Cohesion: 0.28
Nodes (13): 3 Lời Cam Kết Vàng (Three Golden Pledges), Citizen Pledge Social Proof Metric (12.840+ citizens signed), Cam Kết Công Dân Số Tiên Phong (Pioneer Digital Citizen Pledge), CySafe Vietnam (cysafe-website.vercel.app), Family & Community Scam Awareness Advocacy, Giấy Chứng Nhận Điện Tử (Electronic Certificate), Hành Động Vì Tổ Quốc Số (Community Campaign), Lá Chắn Số (Digital Shield Emblem) (+5 more)

### Community 10 - "Poster: Interactive Simulation Lab"
Cohesion: 0.26
Nodes (10): CySafe Vietnam (#AnToanCungCySafe), Cuộc gọi Video Deepfake AI giả mạo khuôn mặt & giọng nói, Fanpage Post 03: Phòng Lab Mô Phỏng & Công Cụ Tự Vệ Số Infographic, cysafe-website.vercel.app/#/lab, Công cụ Quét Link Độc Hại 3 Lớp (miễn phí), Email giả mạo tổ chức đính kèm mã độc chiếm quyền điều khiển (support@vn-post-service.com), Công cụ Kiểm Tra Độ Mạnh Mật Khẩu (miễn phí), Phòng Lab Mô Phỏng & Công Cụ Tự Vệ Số (+2 more)

### Community 11 - "Lab Scam Scenarios Dataset"
Cohesion: 0.18
Nodes (10): LAB_SCENARIOS, WEB_CORP_TAX_PORTAL, WEB_CSGT_LOOKUP, WEB_EVN_BILL, WEB_SH_LOTTERY, WEB_SHOPEE_TASK, WEB_TELECOM_PRIZE, WEB_VCB_PHISH (+2 more)

### Community 12 - "Phishing Link Heuristic Scanner"
Cohesion: 0.33
Nodes (8): analyzeHeuristic(), BRAND_DOMAINS, checkChongLuaDao(), checkSafeBrowsing(), HOMOGRAPH_MAP, parseDomain(), scanURL(), SUSPICIOUS_TLDS

### Community 13 - "Social & Docs SVG Sprite"
Cohesion: 0.29
Nodes (7): Bluesky Icon Clip Path (bluesky-clip), Bluesky Brand Icon (bluesky-icon), Discord Brand Icon (discord-icon), Documentation Section Icon (documentation-icon), GitHub Brand Icon (github-icon), Social Section Icon (social-icon), X Brand Icon (x-icon)

### Community 14 - "Cyber Matrix Canvas Background"
Cohesion: 0.47
Nodes (5): initCyberMatrix(), drawConnections(), init(), loop(), resize()

### Community 15 - "Password Strength & Entropy Checker"
Cohesion: 0.47
Nodes (5): analyzePassword(), calculateEntropy(), COMMON_PASSWORDS, COMMON_PATTERNS, estimateCrackTime()

### Community 16 - "Hero Isometric Stack Illustration"
Cohesion: 0.70
Nodes (5): Lower Isometric Purple-Textured 3D Slab, Hero Stacked Isometric Layers Graphic (hero.png), Isometric Layered Architecture Hero Design Pattern, Upper Isometric Wireframe Rounded-Square Slab, Vertical Dashed Projection Alignment Lines

### Community 20 - "Favicon Lightning Icon Graphic"
Cohesion: 0.83
Nodes (3): Display-P3 Violet-Lavender-Cyan Color Palette, Favicon SVG Icon (public/favicon.svg), Stepped Lightning Bolt Silhouette (48x46)

### Community 40 - "Vite Logo Asset"
Cohesion: 0.67
Nodes (3): Adaptive Light/Dark Color-Scheme SVG Styling (.parenthesis), Vite, Vite Logo SVG (77x47 glowing lightning bolt framed by parentheses)

## Knowledge Gaps
- **22 isolated node(s):** `/src/main.js Module Script`, `Google Fonts Stack (Source Serif 4, Be Vietnam Pro, JetBrains Mono)`, `Kịch bản Video Walkthrough CySafe (02:30)`, `Cơ sở dữ liệu Chống Lừa Đảo`, `Google Safe Browsing` (+17 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@vercel/analytics` connect `Package Manifest & Build Deps` to `App Shell, Routing & Handbook`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **What connects `/src/main.js Module Script`, `Google Fonts Stack (Source Serif 4, Be Vietnam Pro, JetBrains Mono)`, `Kịch bản Video Walkthrough CySafe (02:30)` to the rest of the system?**
  _22 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Shell, Routing & Handbook` be split into smaller, more focused modules?**
  _Cohesion score 0.07459505541346974 - nodes in this community are weakly interconnected._
- **Why does `initCyberMatrix()` connect `Cyber Matrix Canvas Background` to `App Shell, Routing & Handbook`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `Scam Simulation Lab Module` be split into smaller, more focused modules?**
  _Cohesion score 0.13356562137049943 - nodes in this community are weakly interconnected._
- **Should `Platform Docs & Video Walkthrough` be split into smaller, more focused modules?**
  _Cohesion score 0.10666666666666667 - nodes in this community are weakly interconnected._