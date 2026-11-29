const { seg, eo, eio, eob, lerp, clamp01 } = kit;

kit.scene('s01-intro', {
  init(kit) {
    kit.css(kit.module('app.css'));

    kit.stage.append(kit.h(
      '<div class="ground" style="position:absolute;inset:0;background:var(--bg-primary);overflow:hidden;font-family:var(--font-sans)">' +
      // Real Navbar
      window.renderRealNavbar('home') +

      // 3 Scam Toasts (Authentic .cy-toast style from website)
      '<div class="s01-toasts" style="position:absolute;top:120px;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:18px;z-index:20">' +
        '<div class="s01-toast-0 cy-toast cy-toast-danger visible" style="position:relative;width:580px;box-shadow:var(--shadow-lg);border-left:6px solid #B42318;opacity:0">' +
          '<div class="cy-toast-icon" style="background:#B4231817;color:#B42318">' + window.CyIcon('ban', 22) + '</div>' +
          '<div class="cy-toast-body">' +
            '<div class="cy-toast-title" style="font-weight:800;color:#B42318">CẢNH BÁO LỪA ĐẢO CẤP CỨU</div>' +
            '<div class="cy-toast-msg">"Con đang cấp cứu ở Bệnh viện Chợ Rẫy, chuyển gấp 50 triệu viện phí!"</div>' +
          '</div>' +
          '<div class="s01-block-badge-0" style="position:absolute;right:18px;top:18px;background:#B42318;color:#FFF;padding:5px 14px;border-radius:6px;font-size:13px;font-weight:800;opacity:0;transform-origin:center">✕ ĐÃ CHẶN</div>' +
        '</div>' +

        '<div class="s01-toast-1 cy-toast cy-toast-danger visible" style="position:relative;width:580px;box-shadow:var(--shadow-lg);border-left:6px solid #B42318;opacity:0">' +
          '<div class="cy-toast-icon" style="background:#B4231817;color:#B42318">' + window.CyIcon('ban', 22) + '</div>' +
          '<div class="cy-toast-body">' +
            '<div class="cy-toast-title" style="font-weight:800;color:#B42318">SMS GIẢ MẠO NGÂN HÀNG</div>' +
            '<div class="cy-toast-msg">"Tài khoản VCB của bạn bị khóa tạm thời. Xác thực ngay: http://vcb-ebanking.xyz"</div>' +
          '</div>' +
          '<div class="s01-block-badge-1" style="position:absolute;right:18px;top:18px;background:#B42318;color:#FFF;padding:5px 14px;border-radius:6px;font-size:13px;font-weight:800;opacity:0;transform-origin:center">✕ ĐÃ CHẶN</div>' +
        '</div>' +

        '<div class="s01-toast-2 cy-toast cy-toast-danger visible" style="position:relative;width:580px;box-shadow:var(--shadow-lg);border-left:6px solid #B42318;opacity:0">' +
          '<div class="cy-toast-icon" style="background:#B4231817;color:#B42318">' + window.CyIcon('ban', 22) + '</div>' +
          '<div class="cy-toast-body">' +
            '<div class="cy-toast-title" style="font-weight:800;color:#B42318">GIẢ DANH CƠ QUAN CHỨC NĂNG</div>' +
            '<div class="cy-toast-msg">"Cập nhật định danh VNeID mức 2 trước 24h hôm nay kẻo bị khóa mã định danh."</div>' +
          '</div>' +
          '<div class="s01-block-badge-2" style="position:absolute;right:18px;top:18px;background:#B42318;color:#FFF;padding:5px 14px;border-radius:6px;font-size:13px;font-weight:800;opacity:0;transform-origin:center">✕ ĐÃ CHẶN</div>' +
        '</div>' +
      '</div>' +

      // Real 3D Shield (Exact SVG mesh & filters from src/main.js lines 478-554)
      '<div class="s01-shield-wrap" style="position:absolute;left:770px;top:310px;width:380px;height:440px;opacity:0;z-index:30">' +
        '<div class="shield-3d-card" style="width:100%;height:100%">' +
          '<svg class="shield-svg" viewBox="0 0 340 400" fill="none" style="width:100%;height:100%;filter:drop-shadow(0 18px 36px rgba(166,70,31,0.35))">' +
            '<defs>' +
              '<linearGradient id="s01_shieldPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '<stop offset="0%" stop-color="#A83B1B"/>' +
                '<stop offset="52%" stop-color="#872B10"/>' +
                '<stop offset="100%" stop-color="#631C08"/>' +
              '</linearGradient>' +
              '<linearGradient id="s01_shieldRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '<stop offset="0%" stop-color="#F5D08A"/>' +
                '<stop offset="50%" stop-color="#E09B45"/>' +
                '<stop offset="100%" stop-color="#B85D24"/>' +
              '</linearGradient>' +
              '<linearGradient id="s01_vietnamStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '<stop offset="0%" stop-color="#FFF3B0"/>' +
                '<stop offset="40%" stop-color="#F6C445"/>' +
                '<stop offset="80%" stop-color="#D99116"/>' +
                '<stop offset="100%" stop-color="#B4690E"/>' +
              '</linearGradient>' +
            '</defs>' +
            '<path d="M170 14 L310 60 C310 240 245 338 170 390 C95 338 30 240 30 60 L170 14 Z" fill="url(#s01_shieldPlateGrad)" stroke="url(#s01_shieldRimGrad)" stroke-width="5"/>' +
            '<path d="M170 36 L288 74 C288 226 232 312 170 358 C108 312 52 226 52 74 L170 36 Z" fill="none" stroke="#F5D08A" stroke-width="2" stroke-opacity="0.6"/>' +
            '<polygon points="170,118 188,172 245,172 199,206 216,260 170,227 124,260 141,206 95,172 152,172" fill="url(#s01_vietnamStarGrad)" stroke="#FEF08A" stroke-width="2.5"/>' +
          '</svg>' +
        '</div>' +
        // 3 Radar pulse waves (expanding perfect 1:1 circles centered on shield)
        '<div class="s01-radar-pulse-0" style="position:absolute;left:50%;top:50%;width:400px;height:400px;margin-left:-200px;margin-top:-200px;border-radius:50%;border:3px solid #A6461F;box-shadow:0 0 24px rgba(166,70,31,0.35);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
        '<div class="s01-radar-pulse-1" style="position:absolute;left:50%;top:50%;width:400px;height:400px;margin-left:-200px;margin-top:-200px;border-radius:50%;border:3px solid #A6461F;box-shadow:0 0 24px rgba(166,70,31,0.35);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
        '<div class="s01-radar-pulse-2" style="position:absolute;left:50%;top:50%;width:400px;height:400px;margin-left:-200px;margin-top:-200px;border-radius:50%;border:3px solid #A6461F;box-shadow:0 0 24px rgba(166,70,31,0.35);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
      '</div>' +

      // Real Homepage Hero Section (from src/main.js lines 415-465)
      '<div class="s01-hero-content" style="position:absolute;top:100px;left:80px;right:80px;bottom:30px;display:flex;flex-direction:column;justify-content:center;opacity:0">' +
        '<div style="max-width:1120px;margin:0 auto;text-align:center">' +
          '<div style="display:inline-flex;align-items:center;gap:8px;padding:6px 18px;border-radius:999px;background:rgba(166,70,31,0.1);color:#A6461F;font-weight:700;font-size:15px;margin-bottom:18px">' +
            window.CyIcon('shield-check', 18) + ' MẶT TRẬN AN NINH MẠNG TOÀN DÂN' +
          '</div>' +
          '<h1 style="font-family:var(--font-heading);font-size:60px;font-weight:800;color:#141413;line-height:1.15;margin-bottom:20px">' +
            'Xây dựng <span style="background:linear-gradient(135deg,#A6461F,#9A6700);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Lá chắn số</span> vì một Việt Nam an toàn' +
          '</h1>' +
          '<p style="font-size:22px;color:#383734;line-height:1.6;max-width:880px;margin:0 auto 36px">' +
            'Mỗi công dân là một chiến sĩ trên mặt trận số. Chủ động nhận diện các thủ đoạn lừa đảo trực tuyến, bảo vệ gia đình bằng những nguyên tắc cốt lõi.' +
          '</p>' +

          // 3 Golden Rules Badges Row
          '<div class="s01-rules-row" style="display:flex;justify-content:center;gap:20px;margin-bottom:40px">' +
            '<div style="background:#A6461F;color:#FAF9F5;padding:14px 32px;border-radius:12px;display:flex;align-items:center;gap:12px;box-shadow:0 6px 20px rgba(166,70,31,0.25)">' +
              window.CyIcon('ban', 24) + '<span style="font-size:24px;font-weight:800">3 Không</span>' +
            '</div>' +
            '<div style="background:#1D4E7A;color:#FAF9F5;padding:14px 32px;border-radius:12px;display:flex;align-items:center;gap:12px;box-shadow:0 6px 20px rgba(29,78,122,0.25)">' +
              window.CyIcon('shield', 24) + '<span style="font-size:24px;font-weight:800">2 Phải</span>' +
            '</div>' +
            '<div style="background:#1E6B52;color:#FAF9F5;padding:14px 32px;border-radius:12px;display:flex;align-items:center;gap:12px;box-shadow:0 6px 20px rgba(30,107,82,0.25)">' +
              window.CyIcon('megaphone', 24) + '<span style="font-size:24px;font-weight:800">1 Báo cáo</span>' +
            '</div>' +
          '</div>' +

          // Real Hero Stats Dashboard
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;background:#FFF;border:2px solid #D2CBB8;border-radius:16px;padding:24px 36px;box-shadow:var(--shadow-md)">' +
            '<div style="text-align:center">' +
              '<div style="font-size:36px;font-weight:800;color:#A6461F;font-family:var(--font-heading)">3,420+</div>' +
              '<div style="font-size:15px;color:#57564F;font-weight:600;margin-top:4px">Tin giả phát hiện mỗi ngày</div>' +
            '</div>' +
            '<div style="text-align:center;border-left:1px solid #D2CBB8;border-right:1px solid #D2CBB8">' +
              '<div style="font-size:36px;font-weight:800;color:#9A6700;font-family:var(--font-heading)">8,650+</div>' +
              '<div style="font-size:15px;color:#57564F;font-weight:600;margin-top:4px">Trang web độc hại bị chặn</div>' +
            '</div>' +
            '<div style="text-align:center">' +
              '<div style="font-size:36px;font-weight:800;color:#1D4E7A;font-family:var(--font-heading)">145,000+</div>' +
              '<div style="font-size:15px;color:#57564F;font-weight:600;margin-top:4px">Cuộc gọi lừa đảo đã xác định</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '</div>'
    ));

    this.toasts = [];
    this.blockBadges = [];
    this.radarPulses = [];
    for (let i = 0; i < 3; i++) {
      this.toasts.push(kit.stage.querySelector('.s01-toast-' + i).style);
      this.blockBadges.push(kit.stage.querySelector('.s01-block-badge-' + i).style);
      this.radarPulses.push(kit.stage.querySelector('.s01-radar-pulse-' + i).style);
    }
    this.shieldWrap = kit.stage.querySelector('.s01-shield-wrap').style;
    this.heroContent = kit.stage.querySelector('.s01-hero-content').style;
  },

  render(t) {
    // 0-4.5s: 3 scam toast notifications slide in staggered
    // When the radar wave strikes and badge stamps at [4.80, 5.30, 5.80], each threat is blocked and dissolves away
    const badgeTimes = [4.80, 5.30, 5.80];
    const badgeDur = 0.25;

    for (let i = 0; i < 3; i++) {
      const tIn = 0.3 + i * 0.7;
      // Danger disappears synchronized with the blocking X stamp
      const tOut = badgeTimes[i] + 0.30;
      const inProg = eo(seg(t, tIn, tIn + 0.45));
      const outProg = eo(seg(t, tOut, tOut + 0.35));
      this.toasts[i].opacity = clamp01(inProg - outProg);
      this.toasts[i].transform = 'translateY(' + lerp(20, 0, inProg) + 'px) scale(' + lerp(1, 0.94, outProg) + ')';
    }

    // 4.0-7.5s: Real 3D Shield enters & sweeps radar
    const shieldIn = eob(seg(t, 4.0, 4.8), 1.25);
    const shieldOut = eo(seg(t, 7.5, 8.5));
    this.shieldWrap.opacity = clamp01(shieldIn - shieldOut);
    this.shieldWrap.transform = 'scale(' + lerp(0.5, 1, shieldIn) + ') translateY(' + lerp(0, -60, shieldOut) + 'px)';

    // Radar pulse waves (expanding perfect 1:1 circles emitting in sync with audio clicks & blocking stamps)
    for (let i = 0; i < 3; i++) {
      const rt = badgeTimes[i];
      const p = seg(t, rt, rt + 1.0);
      if (p > 0 && p < 1) {
        this.radarPulses[i].opacity = lerp(0.9, 0, eo(p));
        this.radarPulses[i].transform = 'scale(' + lerp(0.2, 2.8, eo(p)) + ')';
      } else {
        this.radarPulses[i].opacity = 0;
      }
    }

    // 3 "ĐÃ CHẶN" badges appear sequentially at constant speed (equal 0.50s interval, identical 0.25s duration)
    for (let i = 0; i < 3; i++) {
      const bt = badgeTimes[i];
      const p = seg(t, bt, bt + badgeDur);
      this.blockBadges[i].opacity = eo(p);
      this.blockBadges[i].transform = 'scale(' + eob(p, 1.45) + ')';
    }

    // 8.0s+: Real Homepage Hero fades in
    const heroIn = eo(seg(t, 8.0, 9.2));
    this.heroContent.opacity = heroIn;
    this.heroContent.transform = 'translateY(' + lerp(30, 0, heroIn) + 'px)';
  },
});
