const { seg, eo, eio, eob, lerp, clamp01 } = kit;

kit.scene('s02-handbook', {
  init(kit) {
    kit.css(kit.module('app.css'));

    kit.stage.append(kit.h(
      '<div class="ground" style="position:absolute;inset:0;background:var(--bg-primary);overflow:hidden;font-family:var(--font-sans)">' +
      // Real Navbar (Cẩm Nang is active)
      window.renderRealNavbar('handbook') +

      // Handbook Page Container
      '<div class="s02-page-container" style="position:absolute;top:90px;left:80px;right:80px;bottom:20px;display:flex;flex-direction:column;opacity:0">' +
        // Section Header
        '<div style="text-align:center;margin-bottom:24px">' +
          '<h2 style="font-family:var(--font-heading);font-size:38px;font-weight:800;color:#141413;margin-bottom:8px">' +
            'Cẩm Nang <span style="background:linear-gradient(135deg,#A6461F,#9A6700);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Các Hình Thức Lừa Đảo</span>' +
          '</h2>' +
          '<p style="font-size:16px;color:#57564F;max-width:840px;margin:0 auto">' +
            'Bộ nhận diện 24 thủ đoạn tội phạm mạng lừa đảo trực tuyến phổ biến — Tham khảo Cục An toàn thông tin & Cục An ninh mạng (Bộ Công an)' +
          '</p>' +
        '</div>' +

        // Toolbar: Search + Elder Mode Toggle
        '<div class="s02-toolbar" style="display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:20px">' +
          '<div style="flex:1;max-width:680px;display:flex;align-items:center;gap:12px;background:#FFF;border:1.5px solid #D2CBB8;border-radius:12px;padding:12px 20px;box-shadow:var(--shadow-sm)">' +
            '<span style="color:#A6461F">' + window.CyIcon('search', 20) + '</span>' +
            '<input type="text" value="Người cao tuổi" readonly style="border:none;outline:none;font-size:16px;font-family:var(--font-sans);color:#141413;width:100%;background:transparent">' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:10px;background:#FFF;border:1.5px solid #D2CBB8;border-radius:12px;padding:8px 16px">' +
            '<span style="font-size:14px;color:#57564F;font-weight:600">Khó đọc chữ nhỏ?</span>' +
            '<div style="background:#A6461F;color:#FFF;padding:4px 12px;border-radius:6px;font-size:13px;font-weight:700">Chữ lớn: Bật</div>' +
          '</div>' +
        '</div>' +

        // Filter Tabs
        '<div class="s02-tabs" style="display:flex;gap:10px;margin-bottom:24px">' +
          '<div style="display:flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;background:#FFF;border:1px solid #D2CBB8;font-size:15px;font-weight:600;color:#383734">' +
            window.CyIcon('layers', 18) + ' Tất cả (24)' +
          '</div>' +
          '<div class="s02-tab-elder" style="display:flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;background:#A6461F;color:#FAF9F5;font-size:15px;font-weight:700;box-shadow:0 4px 12px rgba(166,70,31,0.25)">' +
            window.CyIcon('user-elder', 18) + ' Người cao tuổi (6)' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;background:#FFF;border:1px solid #D2CBB8;font-size:15px;font-weight:600;color:#383734">' +
            window.CyIcon('users', 18) + ' Phụ huynh & Gia đình (7)' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;background:#FFF;border:1px solid #D2CBB8;font-size:15px;font-weight:600;color:#383734">' +
            window.CyIcon('briefcase', 18) + ' Người lao động & Công sở (6)' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;padding:10px 20px;border-radius:10px;background:#FFF;border:1px solid #D2CBB8;font-size:15px;font-weight:600;color:#383734">' +
            window.CyIcon('graduation', 18) + ' Học sinh - SV (5)' +
          '</div>' +
        '</div>' +

        // 3 Real Scam Cards Grid
        '<div class="s02-cards-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:22px">' +
          // Card 1
          '<article class="s02-scam-card-0" style="background:#FFF;border:2px solid #D2CBB8;border-radius:16px;padding:24px;box-shadow:var(--shadow-md);display:flex;flex-direction:column;gap:14px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<div style="width:42px;height:42px;border-radius:10px;background:rgba(180,35,24,0.1);color:#B42318;display:flex;align-items:center;justify-content:center">' + window.CyIcon('phone', 22) + '</div>' +
              '<span style="background:rgba(180,35,24,0.1);color:#B42318;border:1px solid rgba(180,35,24,0.3);padding:4px 12px;border-radius:6px;font-size:12px;font-weight:700">Cực kỳ nguy hiểm</span>' +
            '</div>' +
            '<h3 style="font-size:20px;font-weight:700;color:#141413;line-height:1.3">Giả danh cơ quan Công an, Viện kiểm sát gọi điện</h3>' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:#A6461F;font-weight:600">' +
              window.CyIcon('target', 14) + ' Người cao tuổi' +
            '</div>' +
            '<p style="font-size:14px;color:#57564F;line-height:1.6">Đe dọa bắt giữ, yêu cầu bảo mật thông tin và chuyển tiền vào tài khoản tạm giữ để "chứng minh vô tội".</p>' +
            '<div class="s02-card-link-0" style="margin-top:auto;font-size:14px;font-weight:700;color:#A6461F">Xem chi tiết kịch bản & cách xử lý →</div>' +
          '</article>' +

          // Card 2
          '<article class="s02-scam-card-1" style="background:#FFF;border:2px solid #D2CBB8;border-radius:16px;padding:24px;box-shadow:var(--shadow-md);display:flex;flex-direction:column;gap:14px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<div style="width:42px;height:42px;border-radius:10px;background:rgba(180,35,24,0.1);color:#B42318;display:flex;align-items:center;justify-content:center">' + window.CyIcon('video', 22) + '</div>' +
              '<span style="background:rgba(180,35,24,0.1);color:#B42318;border:1px solid rgba(180,35,24,0.3);padding:4px 12px;border-radius:6px;font-size:12px;font-weight:700">Cực kỳ nguy hiểm</span>' +
            '</div>' +
            '<h3 style="font-size:20px;font-weight:700;color:#141413;line-height:1.3">Cuộc gọi Deepfake video giả mạo con cháu</h3>' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:#A6461F;font-weight:600">' +
              window.CyIcon('target', 14) + ' Người cao tuổi' +
            '</div>' +
            '<p style="font-size:14px;color:#57564F;line-height:1.6">Dùng AI giả mạo khuôn mặt và giọng nói con cháu gọi video vài giây rồi ngắt để vay tiền gấp.</p>' +
            '<div style="margin-top:auto;font-size:14px;font-weight:700;color:#A6461F">Xem chi tiết kịch bản & cách xử lý →</div>' +
          '</article>' +

          // Card 3
          '<article class="s02-scam-card-2" style="background:#FFF;border:2px solid #D2CBB8;border-radius:16px;padding:24px;box-shadow:var(--shadow-md);display:flex;flex-direction:column;gap:14px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<div style="width:42px;height:42px;border-radius:10px;background:rgba(138,90,0,0.1);color:#8A5A00;display:flex;align-items:center;justify-content:center">' + window.CyIcon('shield-check', 22) + '</div>' +
              '<span style="background:rgba(138,90,0,0.1);color:#8A5A00;border:1px solid rgba(138,90,0,0.3);padding:4px 12px;border-radius:6px;font-size:12px;font-weight:700">Nguy hiểm cao</span>' +
            '</div>' +
            '<h3 style="font-size:20px;font-weight:700;color:#141413;line-height:1.3">Mạo danh cơ quan BHXH thông báo lương hưu</h3>' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:13px;color:#A6461F;font-weight:600">' +
              window.CyIcon('target', 14) + ' Người cao tuổi' +
            '</div>' +
            '<p style="font-size:14px;color:#57564F;line-height:1.6">Yêu cầu cài đặt ứng dụng VssID giả mạo chứa mã độc chiếm quyền điều khiển điện thoại.</p>' +
            '<div style="margin-top:auto;font-size:14px;font-weight:700;color:#A6461F">Xem chi tiết kịch bản & cách xử lý →</div>' +
          '</article>' +
        '</div>' +
      '</div>' +

      // Real Modal Window (Exact markup from src/main.js renderScamModalContent)
      '<div class="s02-modal-overlay" style="position:absolute;inset:0;background:rgba(20,20,19,0.65);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:200;opacity:0;pointer-events:none">' +
        '<div class="s02-modal-box" style="background:#FFF;border:2px solid #D2CBB8;border-radius:24px;width:820px;padding:40px;box-shadow:var(--shadow-lg);max-height:86vh;overflow-y:auto">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px">' +
            '<div style="display:flex;align-items:center;gap:14px">' +
              '<div style="width:48px;height:48px;border-radius:12px;background:rgba(180,35,24,0.1);color:#B42318;display:flex;align-items:center;justify-content:center">' + window.CyIcon('phone', 26) + '</div>' +
              '<div>' +
                '<h2 style="font-family:var(--font-heading);font-size:26px;font-weight:800;color:#141413">Giả danh cơ quan Công an, Tòa án</h2>' +
                '<div style="font-size:14px;color:#A6461F;font-weight:600;margin-top:4px">Đối tượng nhắm tới: Người cao tuổi, người về hưu</div>' +
              '</div>' +
            '</div>' +
            '<span style="background:#B42318;color:#FFF;padding:6px 14px;border-radius:8px;font-size:13px;font-weight:800">Cực kỳ nguy hiểm</span>' +
          '</div>' +

          // Psychological scenario
          '<div style="background:#FAF9F5;border-left:4px solid #A6461F;padding:16px 20px;border-radius:0 12px 12px 0;margin-bottom:20px">' +
            '<div style="font-weight:700;color:#A6461F;font-size:16px;margin-bottom:6px">🧠 Kịch bản thao túng tâm lý:</div>' +
            '<div style="font-size:15px;color:#383734;line-height:1.6">Kẻ gian xưng là Đại úy/Thiếu tá công an, thông báo số CCCD của nạn nhân liên quan đến đường dây rửa tiền ma túy. Yêu cầu giữ bí mật tuyệt đối, kể cả với con cái.</div>' +
          '</div>' +

          // Signs
          '<div style="margin-bottom:24px">' +
            '<div style="font-weight:700;color:#141413;font-size:16px;margin-bottom:10px">⚠️ Dấu hiệu nhận diện:</div>' +
            '<ul style="margin:0;padding-left:24px;font-size:15px;color:#383734;line-height:1.7">' +
              '<li>Cơ quan Công an, Tòa án KHÔNG làm việc qua điện thoại hay gửi "Lệnh bắt giữ" qua Zalo.</li>' +
              '<li>Yêu cầu chuyển tiền vào "Tài khoản bảo lãnh / tạm giữ" của cá nhân cán bộ.</li>' +
              '<li>Hối thúc thời gian, đe dọa niêm phong tài sản nếu không thực hiện ngay.</li>' +
            '</ul>' +
          '</div>' +

          // 3 Urgent Action Steps
          '<div style="background:rgba(30,107,82,0.08);border:1.5px solid rgba(30,107,82,0.3);border-radius:14px;padding:20px">' +
            '<div style="font-weight:800;color:#1E6B52;font-size:17px;margin-bottom:12px">🛡️ 3 Bước xử lý khẩn cấp:</div>' +
            '<div style="display:flex;flex-direction:column;gap:10px;font-size:15px;color:#141413">' +
              '<div><b>Bước 1:</b> Giữ bình tĩnh, ngắt cuộc gọi ngay lập tức, tuyệt đối KHÔNG chuyển tiền.</div>' +
              '<div><b>Bước 2:</b> Gọi điện cho người thân hoặc đến trụ sở Công an phường/xã gần nhất xác minh.</div>' +
              '<div><b>Bước 3:</b> Phản ánh số điện thoại lừa đảo đến Tổng đài 156 hoặc canhbao.khonggianmang.vn.</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // High-resolution OS Mouse Cursor & Click Ripple
      '<div class="s02-cursor-wrap" style="position:absolute;left:0;top:0;pointer-events:none;z-index:150;opacity:0;will-change:transform">' +
        '<div class="s02-click-ring" style="position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;border:2.5px solid #A6461F;background:rgba(166,70,31,0.25);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,0.35))">' +
          '<path d="M3 2 L19 12 L11.5 13.5 L7.5 21 L3 2 Z" fill="#141413" stroke="#FFF" stroke-width="1.8" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '</div>'
    ));

    this.container = kit.stage.querySelector('.s02-page-container').style;
    this.modalOverlay = kit.stage.querySelector('.s02-modal-overlay').style;
    this.modalBox = kit.stage.querySelector('.s02-modal-box').style;
    this.card0 = kit.stage.querySelector('.s02-scam-card-0').style;
    this.cardLink0 = kit.stage.querySelector('.s02-card-link-0').style;
    this.cursorWrap = kit.stage.querySelector('.s02-cursor-wrap').style;
    this.clickRing = kit.stage.querySelector('.s02-click-ring').style;
  },

  render(t) {
    // 0-2s: Handbook page layout enters smoothly
    const pageIn = eo(seg(t, 0.5, 1.8));
    this.container.opacity = pageIn;
    this.container.transform = 'translateY(' + lerp(20, 0, pageIn) + 'px)';

    // Cursor movement & interaction
    // - 7.5s - 8.3s: Cursor fades in near elder filter tab (x: 460, y: 250)
    // - 8.5s - 11.2s: Moves down to Card 0 ("Giả danh cơ quan Công an")
    // - 11.2s - 15.8s: Hovers over Card 0, highlighting the card
    // - 15.8s - 16.3s: Clicks on "Xem chi tiết kịch bản & cách xử lý →"
    // - 16.5s - 17.2s: Fades out as modal dialog opens
    let cursorOpacity = 0;
    let cursorX = 460;
    let cursorY = 250;
    let cursorScale = 1;

    if (t >= 7.5 && t < 17.5) {
      const cursorIn = eo(seg(t, 7.5, 8.3));
      const cursorOut = eo(seg(t, 16.5, 17.2));
      cursorOpacity = clamp01(cursorIn - cursorOut);

      const moveProg = eio(seg(t, 8.5, 11.2));
      cursorX = lerp(460, 290, moveProg);
      cursorY = lerp(250, 580, moveProg);

      // Subtle natural breathing drift while reading
      if (t >= 11.2 && t < 15.8) {
        const drift = Math.sin((t - 11.2) * 2.0);
        cursorX += drift * 6;
        cursorY += Math.cos((t - 11.2) * 1.5) * 3;
      }

      // Click animation on the cursor
      const clickProg = seg(t, 15.8, 16.2);
      if (clickProg > 0 && clickProg < 1) {
        cursorScale = 1 - Math.sin(clickProg * Math.PI) * 0.22;
      }
    }

    this.cursorWrap.opacity = cursorOpacity;
    this.cursorWrap.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) scale(' + cursorScale + ')';

    // Click ripple effect
    const rippleProg = seg(t, 15.9, 16.5);
    if (rippleProg > 0 && rippleProg < 1) {
      this.clickRing.opacity = lerp(0.85, 0, eo(rippleProg));
      this.clickRing.transform = 'scale(' + lerp(0.2, 2.4, eo(rippleProg)) + ')';
    } else {
      this.clickRing.opacity = 0;
    }

    // Card 0 Highlight: ONLY highlighted when cursor arrives (t >= 11.2s until modal opens at 16.5s)
    const hoverIn = eo(seg(t, 11.2, 12.0));
    const hoverOut = eo(seg(t, 16.5, 17.0));
    const hoverActive = clamp01(hoverIn - hoverOut);

    if (hoverActive > 0.001) {
      this.card0.borderColor = '#A6461F';
      this.card0.boxShadow = '0 ' + lerp(4, 18, hoverActive) + 'px ' + lerp(12, 40, hoverActive) + 'px rgba(166,70,31,' + (0.08 + 0.22 * hoverActive) + ')';
      
      // Slight press down during the click moment
      let pressOffset = 0;
      const clickProg = seg(t, 15.8, 16.2);
      if (clickProg > 0 && clickProg < 1) {
        pressOffset = Math.sin(clickProg * Math.PI) * 3;
      }

      const translateY = lerp(0, -6, hoverActive) + pressOffset;
      const scale = lerp(1, 1.025, hoverActive) - (pressOffset ? 0.01 : 0);
      this.card0.transform = 'translateY(' + translateY + 'px) scale(' + scale + ')';
      this.cardLink0.color = '#B42318';
      this.cardLink0.textDecoration = 'underline';
    } else {
      this.card0.borderColor = '#D2CBB8';
      this.card0.boxShadow = 'var(--shadow-md)';
      this.card0.transform = 'none';
      this.cardLink0.color = '#A6461F';
      this.cardLink0.textDecoration = 'none';
    }

    // 16.5-29s: Modal dialog opens
    const modalIn = eob(seg(t, 16.5, 17.5), 1.15);
    const modalOut = eo(seg(t, 28.5, 29.5));
    const active = clamp01(modalIn - modalOut);
    this.modalOverlay.opacity = active;
    this.modalOverlay.pointerEvents = t > 16.5 && t < 29 ? 'auto' : 'none';
    this.modalBox.transform = 'scale(' + lerp(0.9, 1, modalIn) + ') translateY(' + lerp(20, 0, modalIn) + 'px)';
  },
});
