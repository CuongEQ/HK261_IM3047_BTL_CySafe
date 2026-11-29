const { seg, eo, eio, eob, lerp, clamp01 } = kit;

kit.scene('s05-quiz', {
  init(kit) {
    kit.css(kit.module('app.css'));

    kit.stage.append(kit.h(
      '<div class="ground" style="position:absolute;inset:0;background:var(--bg-primary);overflow:hidden;font-family:var(--font-sans)">' +
      // Real Navbar (Kiểm Tra CSI is active)
      window.renderRealNavbar('quiz') +

      // Main Container: Centered 2x2 Unified Grid (1240x600)
      '<div class="s05-container" style="position:absolute;top:90px;left:0;right:0;display:flex;justify-content:center;opacity:0">' +
        '<div class="s05-grid" style="display:grid;grid-template-columns:740px 480px;grid-template-rows:370px 210px;gap:20px;width:1240px;height:600px;box-sizing:border-box">' +

          // Cell 1 (Row 1, Col 1): CSI Quiz Question Card (Height: 370px)
          '<div style="background:#FFF;border:2px solid #D2CBB8;border-radius:20px;padding:24px 28px;box-shadow:var(--shadow-md);box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">' +
                '<div style="display:flex;align-items:center;gap:8px">' +
                  '<span style="color:#A6461F">' + window.CyIcon('award', 20) + '</span>' +
                  '<span style="font-weight:800;font-size:16px;color:#141413">ĐO CHỈ SỐ CSI TOÀN DIỆN</span>' +
                '</div>' +
                '<span style="background:rgba(166,70,31,0.1);color:#A6461F;padding:3px 10px;border-radius:6px;font-size:13px;font-weight:700">Câu 15 / 15</span>' +
              '</div>' +

              // Progress bar
              '<div style="height:7px;background:#EAE5D9;border-radius:4px;overflow:hidden;margin-bottom:14px">' +
                '<div class="s05-progress-bar" style="height:100%;width:0%;background:linear-gradient(90deg,#A6461F,#9A6700);border-radius:4px"></div>' +
              '</div>' +

              // Question
              '<div style="font-size:17px;font-weight:700;color:#141413;line-height:1.4;margin-bottom:14px">' +
                'Khi nhận được cuộc gọi thông báo người thân gặp tai nạn cần chuyển tiền gấp, phản xạ an toàn đầu tiên là gì?' +
              '</div>' +
            '</div>' +

            // Options
            '<div style="display:flex;flex-direction:column;gap:8px">' +
              '<div style="padding:10px 16px;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px;font-size:14px;color:#383734">' +
                'A. Chuyển tiền ngay vì tình huống nguy cấp' +
              '</div>' +
              '<div class="s05-quiz-opt-b" style="padding:10px 16px;background:rgba(30,107,82,0.08);border:2px solid #1E6B52;border-radius:10px;font-size:14px;font-weight:700;color:#1E6B52;display:flex;justify-content:space-between;align-items:center">' +
                '<span>B. Giữ bình tĩnh, ngắt máy và gọi lại số điện thoại di động thông thường để xác minh</span>' +
                '<span>✓</span>' +
              '</div>' +
              '<div style="padding:10px 16px;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px;font-size:14px;color:#383734">' +
                'C. Đăng bài lên mạng xã hội nhờ cộng đồng hỗ trợ' +
              '</div>' +
            '</div>' +
          '</div>' +

          // Cell 2 (Row 1, Col 2): Real Website CSI Evaluation Result & 4 Pillar Scores (Height: 370px)
          '<div class="s05-csi-card" style="background:#FFF;border:2px solid #D2CBB8;border-radius:20px;padding:20px 24px;box-shadow:var(--shadow-md);box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;opacity:0">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
                '<span style="background:rgba(166,70,31,0.1);color:#A6461F;padding:3px 10px;border-radius:6px;font-size:11px;font-weight:800">KẾT QUẢ ĐÁNH GIÁ</span>' +
                '<span style="background:rgba(30,107,82,0.1);color:#1E6B52;padding:3px 10px;border-radius:6px;font-size:11px;font-weight:800">XUẤT SẮC</span>' +
              '</div>' +
              '<div style="font-size:14px;font-weight:800;color:#141413;text-align:center">CHỈ SỐ AN TOÀN SỐ (CSI)</div>' +
              '<div style="display:flex;align-items:baseline;justify-content:center;gap:8px;margin-top:2px">' +
                '<span style="font-family:var(--font-heading);font-size:46px;font-weight:900;color:#1E6B52;line-height:1">92</span>' +
                '<span style="font-size:16px;color:#57564F;font-weight:700">/ 100 điểm</span>' +
              '</div>' +
            '</div>' +

            // 4 Pillars Grid (Authentic src/main.js .pillar-scores)
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0">' +
              // Pillar 1: Nhận diện (95%)
              '<div style="padding:10px 12px;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
                  '<span style="font-size:12px;font-weight:700;color:#57564F">👁️ Nhận diện</span>' +
                  '<span style="font-size:14px;font-weight:800;color:#A6461F">95%</span>' +
                '</div>' +
                '<div style="height:6px;background:#EAE5D9;border-radius:999px;overflow:hidden">' +
                  '<div class="s05-pbar-0" style="height:100%;width:0%;background:#A6461F;border-radius:999px"></div>' +
                '</div>' +
              '</div>' +
              // Pillar 2: Phòng vệ (90%)
              '<div style="padding:10px 12px;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
                  '<span style="font-size:12px;font-weight:700;color:#57564F">🛡️ Phòng vệ</span>' +
                  '<span style="font-size:14px;font-weight:800;color:#1D4E7A">90%</span>' +
                '</div>' +
                '<div style="height:6px;background:#EAE5D9;border-radius:999px;overflow:hidden">' +
                  '<div class="s05-pbar-1" style="height:100%;width:0%;background:#1D4E7A;border-radius:999px"></div>' +
                '</div>' +
              '</div>' +
              // Pillar 3: Ứng phó (92%)
              '<div style="padding:10px 12px;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
                  '<span style="font-size:12px;font-weight:700;color:#57564F">⚡ Ứng phó</span>' +
                  '<span style="font-size:14px;font-weight:800;color:#1E6B52">92%</span>' +
                '</div>' +
                '<div style="height:6px;background:#EAE5D9;border-radius:999px;overflow:hidden">' +
                  '<div class="s05-pbar-2" style="height:100%;width:0%;background:#1E6B52;border-radius:999px"></div>' +
                '</div>' +
              '</div>' +
              // Pillar 4: Lan toả (90%)
              '<div style="padding:10px 12px;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">' +
                  '<span style="font-size:12px;font-weight:700;color:#57564F">📢 Lan toả</span>' +
                  '<span style="font-size:14px;font-weight:800;color:#9A6700">90%</span>' +
                '</div>' +
                '<div style="height:6px;background:#EAE5D9;border-radius:999px;overflow:hidden">' +
                  '<div class="s05-pbar-3" style="height:100%;width:0%;background:#9A6700;border-radius:999px"></div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            // Bottom CySafe Certified status badge
            '<div style="padding:8px 14px;background:rgba(166,70,31,0.08);border:1.5px dashed #A6461F;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:8px">' +
              '<span style="color:#A6461F">' + window.CyIcon('award', 18) + '</span>' +
              '<span style="font-size:13px;font-weight:800;color:#A6461F;letter-spacing:0.04em">CHỨNG CHỈ CYSAFE CERTIFIED</span>' +
            '</div>' +
          '</div>' +

          // Cell 3 (Row 2, Col 1): Real Citizen Pledge Form Box (Height: 210px)
          '<div class="s05-pledge-box" style="background:#FFF;border:2px solid #D2CBB8;border-radius:20px;padding:22px 28px;box-shadow:var(--shadow-md);box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;opacity:0">' +
            '<div style="display:flex;align-items:center;gap:10px">' +
              '<span style="color:#A6461F">' + window.CyIcon('shield-check', 22) + '</span>' +
              '<div style="font-family:var(--font-heading);font-size:20px;font-weight:800;color:#141413">Ký Cam Kết Công Dân Số</div>' +
            '</div>' +
            '<div style="display:flex;gap:12px">' +
              '<div class="s05-name-box" style="flex:1;background:#FAF9F5;border:1.5px solid #D2CBB8;border-radius:10px;padding:0 18px;font-size:16px;font-weight:600;color:#141413;display:flex;align-items:center;height:46px;box-sizing:border-box;transition:border-color 0.15s,box-shadow 0.15s">' +
                '<span class="s05-name-val" style="color:#141413"></span>' +
                '<span class="s05-name-placeholder" style="color:#8C877A;font-weight:500;font-size:15px">Nhập họ và tên công dân...</span>' +
                '<span class="s05-name-caret" style="display:inline-block;width:2px;height:20px;background:#A6461F;margin-left:2px;opacity:0"></span>' +
              '</div>' +
              '<div class="s05-btn-pledge" style="background:#A6461F;color:#FFF;padding:0 24px;border-radius:10px;font-size:15px;font-weight:700;user-select:none;cursor:pointer;display:flex;align-items:center;justify-content:center;height:46px;box-sizing:border-box;box-shadow:0 2px 8px rgba(166,70,31,0.25)">Ký Cam Kết</div>' +
            '</div>' +
            // Code badge without copy button (pure centered certificate code)
            '<div class="s05-code-badge" style="background:rgba(166,70,31,0.08);border:1.5px dashed #A6461F;border-radius:10px;padding:0 18px;display:flex;align-items:center;justify-content:center;gap:10px;opacity:0;height:44px;box-sizing:border-box">' +
              '<span style="font-size:13px;color:#57564F;font-weight:600">Mã Chứng Nhận Công Dân Số:</span>' +
              '<span style="font-family:var(--font-mono);font-size:19px;font-weight:800;color:#A6461F;letter-spacing:1px">CYSAFE-8942E</span>' +
            '</div>' +
          '</div>' +

          // Cell 4 (Row 2, Col 2): Authentic Real Website Citizen Badge Card (.citizen-badge-card)
          '<div class="s05-cert-card citizen-badge-card" style="background:linear-gradient(180deg,#FFFDF8 0%,#F4EFE2 100%);border:2px solid #A6461F;border-radius:20px;padding:14px 18px;box-shadow:0 8px 24px rgba(166,70,31,0.12);text-align:center;box-sizing:border-box;position:relative;display:flex;flex-direction:column;justify-content:space-between;align-items:center;opacity:0">' +
            // Real Seal Stamp (-12deg rotated dashed seal)
            '<div class="seal-stamp" style="position:absolute;top:10px;right:14px;width:56px;height:56px;border:1.5px dashed #A6461F;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#A6461F;font-size:8px;font-weight:800;text-transform:uppercase;transform:rotate(-12deg);line-height:1.2;pointer-events:none">' +
              '<span>XÁC NHẬN</span>' +
              '<span style="font-size:7px;font-family:var(--font-mono)">13/11/2026</span>' +
            '</div>' +

            // Badge Icon & Title
            '<div style="width:100%">' +
              '<div class="citizen-badge-icon" style="color:#A6461F;margin-bottom:2px">' + window.CyIcon('award', 24) + '</div>' +
              '<div class="citizen-badge-kicker" style="font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:#A6461F;font-weight:800;margin-bottom:2px">CHỨNG NHẬN CÔNG DÂN SỐ TIÊN PHONG</div>' +
              '<div class="citizen-name" style="font-family:var(--font-heading);font-size:18px;font-weight:800;color:#141413;margin-bottom:2px">Nguyễn Văn An</div>' +
              '<div class="citizen-serial" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:#1D4E7A;letter-spacing:0.06em;margin-bottom:4px">MÃ CHỨNG NHẬN: CYSAFE-8942E</div>' +
              '<p class="citizen-pledge-desc" style="font-size:11px;color:#57564F;line-height:1.35;margin:0 auto 6px;max-width:390px">' +
                'Đã ký <strong>Cam kết Công dân số tiên phong</strong> — thực hành nghiêm <strong>“3 Không – 2 Phải – 1 Báo cáo”</strong> bảo vệ gia đình và cộng đồng.' +
              '</p>' +
              '<div class="citizen-site-host" style="font-family:var(--font-mono);font-size:10px;color:#1D4E7A;font-weight:700">cysafe-website.vercel.app</div>' +
            '</div>' +

            // Actions row (Copy / Share button)
            '<div>' +
              '<button class="s05-btn-share-cert" style="background:#A6461F;color:#FFF;padding:6px 20px;border-radius:8px;font-size:12px;font-weight:700;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;box-shadow:0 2px 8px rgba(166,70,31,0.25);transform-origin:center;transition:background 0.15s,box-shadow 0.15s">' +
                '📋 Sao chép / Chia sẻ' +
              '</button>' +
            '</div>' +
          '</div>' +

        '</div>' +
      '</div>' +

      // High-resolution OS Mouse Cursor & Click Ripple
      '<div class="s05-cursor-wrap" style="position:absolute;left:0;top:0;pointer-events:none;z-index:150;opacity:0;will-change:transform">' +
        '<div class="s05-click-ring" style="position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;border:2.5px solid #A6461F;background:rgba(166,70,31,0.25);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" style="position:absolute;left:-3px;top:-2px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.35))">' +
          '<path d="M3 2 L19 12 L11.5 13.5 L7.5 21 L3 2 Z" fill="#141413" stroke="#FFF" stroke-width="1.8" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '</div>'
    ));

    this.container = kit.stage.querySelector('.s05-container').style;
    this.progressBar = kit.stage.querySelector('.s05-progress-bar').style;
    this.csiCard = kit.stage.querySelector('.s05-csi-card').style;
    this.pBars = [
      kit.stage.querySelector('.s05-pbar-0').style,
      kit.stage.querySelector('.s05-pbar-1').style,
      kit.stage.querySelector('.s05-pbar-2').style,
      kit.stage.querySelector('.s05-pbar-3').style
    ];

    this.pledgeBox = kit.stage.querySelector('.s05-pledge-box').style;
    this.nameBoxEl = kit.stage.querySelector('.s05-name-box');
    this.nameBox = this.nameBoxEl.style;
    this.nameVal = kit.stage.querySelector('.s05-name-val');
    this.namePlaceholder = kit.stage.querySelector('.s05-name-placeholder').style;
    this.nameCaret = kit.stage.querySelector('.s05-name-caret').style;

    this.btnPledgeEl = kit.stage.querySelector('.s05-btn-pledge');
    this.btnPledge = this.btnPledgeEl.style;
    this.codeBadge = kit.stage.querySelector('.s05-code-badge').style;

    this.certCard = kit.stage.querySelector('.s05-cert-card').style;
    this.btnShareCertEl = kit.stage.querySelector('.s05-btn-share-cert');

    this.cursorWrap = kit.stage.querySelector('.s05-cursor-wrap').style;
    this.clickRing = kit.stage.querySelector('.s05-click-ring').style;

    this.fullName = 'Nguyễn Văn An';

    // Exact theoretical centers based on 1240x600 grid layout
    this.P_NAME_INPUT = { x: 614, y: 567 };
    this.P_BTN_PLEDGE = { x: 956, y: 567 };
    this.P_BTN_SHARE = { x: 1340, y: 656 };
  },

  render(t) {
    // 0-2s: Quiz interface enters
    const pageIn = eo(seg(t, 0.5, 1.8));
    this.container.opacity = pageIn;
    this.container.transform = 'translateY(' + lerp(20, 0, pageIn) + 'px)';

    // Progress bar fills 0% -> 100%
    this.progressBar.width = (eo(seg(t, 0.8, 2.5)) * 100) + '%';

    // 2.8s - 5.5s: CSI Result card reveals & 4 pillar bars expand
    const resultIn = eo(seg(t, 2.8, 3.8));
    this.csiCard.opacity = resultIn;
    this.csiCard.transform = 'scale(' + lerp(0.9, 1, resultIn) + ')';

    const expand = eo(seg(t, 3.5, 5.2));
    this.pBars[0].width = lerp(0, 95, expand) + '%';
    this.pBars[1].width = lerp(0, 90, expand) + '%';
    this.pBars[2].width = lerp(0, 92, expand) + '%';
    this.pBars[3].width = lerp(0, 90, expand) + '%';

    // 5.8s+: Pledge Box enters BEFORE Certificate
    const pledgeIn = eo(seg(t, 5.8, 6.8));
    this.pledgeBox.opacity = pledgeIn;
    this.pledgeBox.transform = 'translateY(' + lerp(15, 0, pledgeIn) + 'px)';

    // Dynamic measurement of target element centers
    const getCenter = (el, fallback) => {
      if (!el) return fallback;
      const stageR = kit.stage.getBoundingClientRect();
      if (!stageR || stageR.width === 0) return fallback;
      const elR = el.getBoundingClientRect();
      const scaleX = 1920 / stageR.width;
      const scaleY = 1080 / stageR.height;
      return {
        x: (elR.left - stageR.left + elR.width / 2) * scaleX,
        y: (elR.top - stageR.top + elR.height / 2) * scaleY
      };
    };

    const targetName = getCenter(this.nameBoxEl, this.P_NAME_INPUT);
    const targetPledge = getCenter(this.btnPledgeEl, this.P_BTN_PLEDGE);
    const targetShare = getCenter(this.btnShareCertEl, this.P_BTN_SHARE);

    // Cursor position & state variables (strictly continuous)
    let cursorOpacity = 0;
    let cursorX = 500;
    let cursorY = 700;
    let cursorScale = 1;

    let rippleOpacity = 0;
    let rippleScale = 0.2;
    let rippleX = 0;
    let rippleY = 0;
    let ringColor = '#A6461F';

    // Cursor movement and interaction sequence
    if (t < 6.8) {
      cursorOpacity = 0;
      cursorX = 500;
      cursorY = 700;
    } else if (t < 9.8) {
      // 6.8s - 7.4s: Glide directly into center of Name Input Box
      cursorOpacity = clamp01(eo(seg(t, 6.8, 7.3)));
      const pIn = eio(seg(t, 6.8, 7.4));
      cursorX = lerp(500, targetName.x, pIn);
      cursorY = lerp(700, targetName.y, pIn);

      // Click Name Input at 7.4s
      const clickName = seg(t, 7.35, 7.65);
      if (clickName > 0 && clickName < 1) {
        cursorScale = 1 - Math.sin(clickName * Math.PI) * 0.22;
        rippleOpacity = lerp(0.85, 0, eo(clickName));
        rippleScale = lerp(0.2, 2.2, eo(clickName));
        rippleX = targetName.x;
        rippleY = targetName.y;
        ringColor = '#A6461F';
      }
    } else if (t < 11.2) {
      // 9.8s - 10.5s: Glide from Name Input to center of "Ký Cam Kết" Button
      cursorOpacity = 1;
      const pBtn = eio(seg(t, 9.8, 10.5));
      cursorX = lerp(targetName.x, targetPledge.x, pBtn);
      cursorY = lerp(targetName.y, targetPledge.y, pBtn);

      // Click "Ký Cam Kết" at 10.5s
      const clickPledge = seg(t, 10.45, 10.75);
      if (clickPledge > 0 && clickPledge < 1) {
        cursorScale = 1 - Math.sin(clickPledge * Math.PI) * 0.22;
        this.btnPledge.transform = 'scale(' + (1 - Math.sin(clickPledge * Math.PI) * 0.08) + ')';
        rippleOpacity = lerp(0.85, 0, eo(clickPledge));
        rippleScale = lerp(0.2, 2.4, eo(clickPledge));
        rippleX = targetPledge.x;
        rippleY = targetPledge.y;
        ringColor = '#A6461F';
      } else {
        this.btnPledge.transform = 'scale(1)';
      }
    } else if (t < 12.0) {
      // 10.8s - 12.0s: Rest steadily at "Ký Cam Kết" as Certificate reveals on right
      cursorOpacity = 1;
      cursorX = targetPledge.x;
      cursorY = targetPledge.y;
    } else if (t < 14.8) {
      // 12.0s - 13.2s: Glide across to center of "Sao chép / Chia sẻ" Button
      cursorOpacity = 1;
      const pShare = eio(seg(t, 12.0, 13.2));
      cursorX = lerp(targetPledge.x, targetShare.x, pShare);
      cursorY = lerp(targetPledge.y, targetShare.y, pShare);

      // Hover on Share button
      if (t >= 13.2) {
        this.btnShareCertEl.style.transform = 'scale(1.05)';
        this.btnShareCertEl.style.boxShadow = '0 4px 14px rgba(166,70,31,0.4)';
      }

      // Click Share at 13.6s
      const clickShare = seg(t, 13.55, 13.85);
      if (clickShare > 0 && clickShare < 1) {
        cursorScale = 1 - Math.sin(clickShare * Math.PI) * 0.22;
        rippleOpacity = lerp(0.85, 0, eo(clickShare));
        rippleScale = lerp(0.2, 2.2, eo(clickShare));
        rippleX = targetShare.x;
        rippleY = targetShare.y;
        ringColor = '#1E6B52';
      }
    } else {
      // 14.8s - 17.5s: Glide aside to 1460, 720 and gently fade out
      const pDrift = eio(seg(t, 14.8, 17.0));
      cursorX = lerp(targetShare.x, 1460, pDrift);
      cursorY = lerp(targetShare.y, 720, pDrift);
      cursorOpacity = lerp(1, 0, pDrift);
    }

    // Name typing logic (7.4s - 9.8s)
    if (t >= 7.4 && t < 10.5) {
      this.nameBox.borderColor = '#A6461F';
      this.nameBox.boxShadow = '0 4px 16px rgba(166,70,31,0.18)';
      this.namePlaceholder.display = 'none';

      if (t >= 7.6 && t <= 9.8) {
        const typeProg = clamp01(seg(t, 7.6, 9.8));
        const count = Math.floor(typeProg * this.fullName.length);
        this.nameVal.textContent = this.fullName.slice(0, count);
        this.nameCaret.opacity = Math.sin((t - 7.6) * 12) > 0 ? 1 : 0;
      } else if (t > 9.8) {
        this.nameVal.textContent = this.fullName;
        this.nameCaret.opacity = 0;
      }
    } else if (t >= 10.5) {
      this.nameBox.borderColor = '#D2CBB8';
      this.nameBox.boxShadow = 'none';
      this.namePlaceholder.display = 'none';
      this.nameVal.textContent = this.fullName;
      this.nameCaret.opacity = 0;
    } else {
      this.nameBox.borderColor = '#D2CBB8';
      this.nameBox.boxShadow = 'none';
      this.namePlaceholder.display = 'inline';
      this.nameVal.textContent = '';
      this.nameCaret.opacity = 0;
    }

    // Code Badge reveals after "Ký Cam Kết" click (10.8s)
    if (t >= 10.8) {
      const codeIn = eob(seg(t, 10.8, 11.6), 1.25);
      this.codeBadge.opacity = codeIn;
      this.codeBadge.transform = 'scale(' + lerp(0.92, 1, codeIn) + ')';
    } else {
      this.codeBadge.opacity = 0;
    }

    // Certificate Card reveals AFTER Pledge is clicked (10.8s)
    if (t >= 10.8) {
      const certIn = eob(seg(t, 10.8, 11.8), 1.25);
      this.certCard.opacity = certIn;
      this.certCard.transform = 'translateY(' + lerp(20, 0, certIn) + 'px)';
    } else {
      this.certCard.opacity = 0;
    }

    // Button Share feedback
    if (t >= 13.7) {
      this.btnShareCertEl.innerHTML = '✓ Đã sao chép liên kết!';
      this.btnShareCertEl.style.background = '#1E6B52';
    } else {
      this.btnShareCertEl.innerHTML = '📋 Sao chép / Chia sẻ';
      this.btnShareCertEl.style.background = '#A6461F';
    }

    // Update cursor and ripple DOM
    this.cursorWrap.opacity = cursorOpacity;
    this.cursorWrap.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) scale(' + cursorScale + ')';

    this.clickRing.opacity = rippleOpacity;
    this.clickRing.transform = 'scale(' + rippleScale + ')';
    this.clickRing.borderColor = ringColor;
    this.clickRing.background = ringColor === '#1E6B52' ? 'rgba(30,107,82,0.25)' : 'rgba(166,70,31,0.25)';
  },
});
