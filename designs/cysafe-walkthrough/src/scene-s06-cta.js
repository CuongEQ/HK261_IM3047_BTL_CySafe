const { seg, eo, eio, eob, lerp, clamp01 } = kit;

kit.scene('s06-cta', {
  init(kit) {
    kit.css(kit.module('app.css'));

    const qrDataUri = "data:image/png;base64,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";

    kit.stage.append(kit.h(
      '<div class="ground" style="position:absolute;inset:0;background:var(--bg-primary);overflow:hidden;font-family:var(--font-sans)">' +
      // Real Navbar
      window.renderRealNavbar('home') +

      // Center CTA Content
      '<div class="s06-container" style="position:absolute;top:90px;left:80px;right:80px;bottom:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0">' +
        // Badge
        '<div style="display:inline-flex;align-items:center;gap:8px;padding:6px 18px;border-radius:999px;background:rgba(166,70,31,0.1);color:#A6461F;font-weight:700;font-size:14px;margin-bottom:12px">' +
          window.CyIcon('shield-check', 18) + ' THÔNG ĐIỆP HÀNH ĐỘNG VÌ TỔ QUỐC SỐ' +
        '</div>' +

        // Golden Rules Headline
        '<h2 style="font-family:var(--font-heading);font-size:46px;font-weight:800;color:#141413;text-align:center;margin-bottom:24px">' +
          'Khắc ghi quy tắc vàng <span style="background:linear-gradient(135deg,#A6461F,#9A6700);-webkit-background-clip:text;-webkit-text-fill-color:transparent">3 Không – 2 Phải – 1 Báo cáo</span>' +
        '</h2>' +

        // 3 Cards: 3 Không, 2 Phải, 1 Báo Cáo (from src/main.js lines 655-720)
        '<div class="s06-rules-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;width:100%;max-width:1120px;margin-bottom:28px">' +
          // 3 Không
          '<div style="background:#FFF;border:2px solid #A6461F;border-radius:16px;padding:22px;box-shadow:var(--shadow-sm)">' +
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">' +
              '<div style="width:36px;height:36px;border-radius:8px;background:#A6461F;color:#FFF;display:flex;align-items:center;justify-content:center">' + window.CyIcon('ban', 20) + '</div>' +
              '<div style="font-size:20px;font-weight:800;color:#A6461F">3 KHÔNG</div>' +
            '</div>' +
            '<div style="font-size:14px;color:#383734;line-height:1.6">' +
              '• KHÔNG cung cấp mật khẩu, OTP, CCCD<br>' +
              '• KHÔNG bấm link lạ / tải file APK trôi nổi<br>' +
              '• KHÔNG chuyển tiền khi bị đe dọa qua điện thoại' +
            '</div>' +
          '</div>' +

          // 2 Phải
          '<div style="background:#FFF;border:2px solid #1D4E7A;border-radius:16px;padding:22px;box-shadow:var(--shadow-sm)">' +
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">' +
              '<div style="width:36px;height:36px;border-radius:8px;background:#1D4E7A;color:#FFF;display:flex;align-items:center;justify-content:center">' + window.CyIcon('shield', 20) + '</div>' +
              '<div style="font-size:20px;font-weight:800;color:#1D4E7A">2 PHẢI</div>' +
            '</div>' +
            '<div style="font-size:14px;color:#383734;line-height:1.6">' +
              '• PHẢI xác minh danh tính qua tổng đài chính thức<br>' +
              '• PHẢI bật bảo mật 2 lớp 2FA & sinh trắc học' +
            '</div>' +
          '</div>' +

          // 1 Báo cáo
          '<div style="background:#FFF;border:2px solid #1E6B52;border-radius:16px;padding:22px;box-shadow:var(--shadow-sm)">' +
            '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">' +
              '<div style="width:36px;height:36px;border-radius:8px;background:#1E6B52;color:#FFF;display:flex;align-items:center;justify-content:center">' + window.CyIcon('megaphone', 20) + '</div>' +
              '<div style="font-size:20px;font-weight:800;color:#1E6B52">1 BÁO CÁO</div>' +
            '</div>' +
            '<div style="font-size:14px;color:#383734;line-height:1.6">' +
              '• BÁO CÁO NGAY khi phát hiện dấu hiệu lừa đảo đến cơ quan Công an hoặc Tổng đài 156' +
            '</div>' +
          '</div>' +
        '</div>' +

        // 3 Trang Thông Tin Chính Thống Hỗ Trợ An Ninh Mạng Quốc Gia (from src/main.js lines 794-825)
        '<div class="s06-hotlines-bar" style="display:flex;align-items:center;justify-content:center;gap:32px;background:#EAE5D9;border-radius:14px;padding:14px 32px;margin-bottom:28px;box-shadow:var(--shadow-sm)">' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<span style="color:#A6461F">' + window.CyIcon('shield-check', 20) + '</span>' +
            '<span style="font-size:14px;color:#141413">Tín nhiệm mạng: <b style="color:#A6461F;font-size:16px;font-family:var(--font-mono)">tinnhiemmang.vn</b></span>' +
          '</div>' +
          '<div style="width:1px;height:24px;background:#D2CBB8"></div>' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<span style="color:#1D4E7A">' + window.CyIcon('shield', 20) + '</span>' +
            '<span style="font-size:14px;color:#141413">Cảnh báo quốc gia: <b style="color:#1D4E7A;font-size:16px;font-family:var(--font-mono)">canhbao.khonggianmang.vn</b></span>' +
          '</div>' +
          '<div style="width:1px;height:24px;background:#D2CBB8"></div>' +
          '<div style="display:flex;align-items:center;gap:10px">' +
            '<span style="color:#1E6B52">' + window.CyIcon('alert-triangle', 20) + '</span>' +
            '<span style="font-size:14px;color:#141413">Chống lừa đảo: <b style="color:#1E6B52;font-size:16px;font-family:var(--font-mono)">chongluadao.vn</b></span>' +
          '</div>' +
        '</div>' +

        // Big Website URL Banner & Prominent Enlarged QR Code
        '<div class="s06-url-banner" style="display:flex;align-items:center;gap:36px;background:#FFF;border:3px solid #A6461F;border-radius:24px;padding:22px 42px;box-shadow:0 16px 48px rgba(166,70,31,0.2),0 4px 14px rgba(0,0,0,0.06)">' +
          // Enlarged High-contrast QR Code Box
          '<div style="display:flex;flex-direction:column;align-items:center">' +
            '<div style="font-size:11px;font-weight:800;color:#FFF;background:#A6461F;padding:3px 12px;border-radius:6px;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;box-shadow:0 2px 6px rgba(166,70,31,0.3)">' +
              '📱 QUÉT MÃ TRUY CẬP' +
            '</div>' +
            '<div class="s06-qr-box" style="width:156px;height:156px;background:#FFF;border:3px solid #A6461F;border-radius:18px;padding:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px rgba(166,70,31,0.28);box-sizing:border-box">' +
              '<img src="' + qrDataUri + '" alt="QR CySafe" style="width:100%;height:100%;object-fit:contain;image-rendering:pixelated;display:block" />' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<div style="font-size:13px;font-weight:800;color:#9A6700;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">' +
              'ĐỊA CHỈ TRUY CẬP CHÍNH THỨC' +
            '</div>' +
            '<div style="font-family:var(--font-mono);font-size:44px;font-weight:900;color:#A6461F;letter-spacing:0.02em;line-height:1.1">' +
              'cysafe-website.vercel.app' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:12px;margin-top:10px">' +
              '<span style="display:inline-flex;align-items:center;gap:6px;padding:6px 14px;background:rgba(30,107,82,0.1);border-radius:8px;color:#1E6B52;font-size:15px;font-weight:700">' +
                window.CyIcon('shield-check', 18) + ' Miễn phí 100% · Không cần cài đặt' +
              '</span>' +
              '<span style="font-size:15px;color:#57564F;font-weight:600">' +
                'Bảo vệ bạn và gia đình ngay hôm nay!' +
              '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '</div>'
    ));

    this.container = kit.stage.querySelector('.s06-container').style;
    this.rulesGrid = kit.stage.querySelector('.s06-rules-grid').style;
    this.hotlines = kit.stage.querySelector('.s06-hotlines-bar').style;
    this.urlBanner = kit.stage.querySelector('.s06-url-banner').style;
  },

  render(t) {
    // 0-2s: CTA content container enters
    const pageIn = eo(seg(t, 0.4, 1.6));
    this.container.opacity = pageIn;
    this.container.transform = 'translateY(' + lerp(20, 0, pageIn) + 'px)';

    // Rules grid pop in
    const rulesIn = eob(seg(t, 1.2, 2.2), 1.2);
    this.rulesGrid.transform = 'scale(' + lerp(0.95, 1, rulesIn) + ')';

    // Hotlines reveal
    const hotIn = eo(seg(t, 2.8, 3.8));
    this.hotlines.opacity = hotIn;

    // URL Banner & QR reveal
    const urlIn = eob(seg(t, 4.2, 5.4), 1.25);
    this.urlBanner.opacity = urlIn;
    this.urlBanner.transform = 'scale(' + lerp(0.92, 1, urlIn) + ')';

    // Gentle breathing on final hold
    if (t > 7) {
      const breathe = 1 + Math.sin(t * 1.5) * 0.005;
      this.urlBanner.transform = 'scale(' + breathe + ')';
    }
  },
});
