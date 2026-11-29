const { seg, eo, eio, eob, lerp, clamp01 } = kit;

kit.scene('s03-tools', {
  init(kit) {
    kit.css(kit.module('app.css'));

    kit.stage.append(kit.h(
      '<div class="ground" style="position:absolute;inset:0;background:var(--bg-primary);overflow:hidden;font-family:var(--font-sans)">' +
      // Real Navbar (Công Cụ is active)
      window.renderRealNavbar('tools') +

      // Tools Container
      '<div class="s03-container" style="position:absolute;top:96px;left:80px;right:80px;bottom:24px;display:flex;flex-direction:column;align-items:center;opacity:0">' +
        // Tab Navigation
        '<div style="display:flex;gap:8px;background:#EAE5D9;padding:6px;border-radius:14px;margin-bottom:28px">' +
          '<button class="s03-tab-scan" style="display:flex;align-items:center;gap:10px;padding:12px 28px;border-radius:10px;border:none;font-size:16px;font-weight:700;background:#A6461F;color:#FAF9F5;cursor:pointer;box-shadow:0 2px 8px rgba(166,70,31,0.25)">' +
            window.CyIcon('link', 18) + ' Quét Link An Toàn' +
          '</button>' +
          '<button class="s03-tab-pass" style="display:flex;align-items:center;gap:10px;padding:12px 28px;border-radius:10px;border:none;font-size:16px;font-weight:600;background:transparent;color:#383734;cursor:pointer">' +
            window.CyIcon('key', 18) + ' Kiểm Tra Mật Khẩu' +
          '</button>' +
        '</div>' +

        // Scanner Panel
        '<div class="s03-panel-scan" style="width:100%;max-width:880px;position:relative">' +
          '<div style="background:#FFF;border:2px solid #D2CBB8;border-radius:20px;padding:36px;box-shadow:var(--shadow-md)">' +
            '<h3 style="font-family:var(--font-heading);font-size:26px;font-weight:800;color:#141413;text-align:center;margin-bottom:8px">' +
              'Kiểm Tra Đường Link An Toàn' +
            '</h3>' +
            '<p style="text-align:center;color:#57564F;font-size:15px;margin-bottom:28px">' +
              'Đối chiếu qua 3 lớp phòng vệ: Phân tích Heuristic, Dữ liệu Chống Lừa Đảo VN và Google Safe Browsing' +
            '</p>' +

            // Scanner Input Box (Authentic .scanner-box style from website)
            '<div class="s03-scan-box" style="display:flex;align-items:center;gap:12px;background:#FAF9F5;border:2px solid #D2CBB8;border-radius:14px;padding:8px 12px 8px 18px;margin-bottom:24px;box-shadow:var(--shadow-sm);transition:border-color 0.15s,box-shadow 0.15s">' +
              '<span style="color:#A6461F">' + window.CyIcon('link', 22) + '</span>' +
              '<div class="s03-scan-input-area" style="flex:1;font-family:var(--font-mono);font-size:18px;font-weight:600;min-height:28px;display:flex;align-items:center;overflow:hidden">' +
                '<span class="s03-scan-val" style="color:#141413"></span>' +
                '<span class="s03-scan-placeholder" style="color:#8C877A;font-weight:500;font-size:16px">Dán đường link cần kiểm tra (ví dụ: https://...)...</span>' +
                '<span class="s03-scan-caret" style="display:inline-block;width:2px;height:22px;background:#A6461F;margin-left:2px;opacity:0"></span>' +
              '</div>' +
              '<div class="s03-btn-scan" style="background:#A6461F;color:#FFF;padding:12px 28px;border-radius:10px;font-size:16px;font-weight:700;user-select:none;transform-origin:center;box-shadow:0 2px 8px rgba(166,70,31,0.25)">Quét Ngay</div>' +
            '</div>' +

            // 3 Layers Inspection Strip
            '<div class="s03-layers" style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:24px;opacity:0">' +
              '<div style="background:#FAF9F5;border:1px solid #D2CBB8;border-radius:12px;padding:14px;display:flex;align-items:center;gap:10px">' +
                '<div class="s03-chk-0" style="width:24px;height:24px;border-radius:50%;background:#1E6B52;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;opacity:0">✓</div>' +
                '<div style="font-size:13px;font-weight:700;color:#141413">1. Heuristic Phân tích</div>' +
              '</div>' +
              '<div style="background:#FAF9F5;border:1px solid #D2CBB8;border-radius:12px;padding:14px;display:flex;align-items:center;gap:10px">' +
                '<div class="s03-chk-1" style="width:24px;height:24px;border-radius:50%;background:#1E6B52;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;opacity:0">✓</div>' +
                '<div style="font-size:13px;font-weight:700;color:#141413">2. Chống Lừa Đảo VN</div>' +
              '</div>' +
              '<div style="background:#FAF9F5;border:1px solid #D2CBB8;border-radius:12px;padding:14px;display:flex;align-items:center;gap:10px">' +
                '<div class="s03-chk-2" style="width:24px;height:24px;border-radius:50%;background:#1E6B52;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;opacity:0">✓</div>' +
                '<div style="font-size:13px;font-weight:700;color:#141413">3. Safe Browsing API</div>' +
              '</div>' +
            '</div>' +

            // Scan Result Card Danger (Authentic website layout)
            '<div class="s03-result-card" style="background:rgba(180,35,24,0.06);border:2px solid #B42318;border-radius:16px;padding:22px;opacity:0">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">' +
                '<div style="display:flex;align-items:center;gap:10px">' +
                  '<span style="color:#B42318">' + window.CyIcon('ban', 28) + '</span>' +
                  '<div style="font-size:22px;font-weight:800;color:#B42318">CỰC KỲ NGUY HIỂM (Điểm an toàn: 0/100)</div>' +
                '</div>' +
                '<span style="background:#B42318;color:#FFF;padding:4px 12px;border-radius:6px;font-size:13px;font-weight:800">TRANG WEB LỪA ĐẢO</span>' +
              '</div>' +
              '<div style="font-size:15px;color:#383734;line-height:1.6">' +
                '• <b>Tên miền giả mạo:</b> Đuôi <code>.xyz</code> có tỷ lệ lừa đảo cao, không thuộc hệ thống Vietcombank.<br>' +
                '• <b>Thiếu bảo mật:</b> Không có chứng chỉ mã hóa SSL/HTTPS (kết nối HTTP không an toàn).<br>' +
                '• <b>Khuyến nghị:</b> Tuyệt đối không bấm vào link, không nhập mật khẩu ngân hàng hoặc mã OTP.' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        // Password Checker Panel (Hidden initially)
        '<div class="s03-panel-pass" style="width:100%;max-width:880px;position:absolute;top:70px;opacity:0">' +
          '<div style="background:#FFF;border:2px solid #D2CBB8;border-radius:20px;padding:36px;box-shadow:var(--shadow-md)">' +
            '<h3 style="font-family:var(--font-heading);font-size:26px;font-weight:800;color:#141413;text-align:center;margin-bottom:8px">' +
              'Kiểm Tra Độ Mạnh Mật Khẩu' +
            '</h3>' +
            '<p style="text-align:center;color:#57564F;font-size:15px;margin-bottom:28px">' +
              'Phân tích hoàn toàn trên trình duyệt của bạn — mật khẩu KHÔNG bao giờ được gửi đến máy chủ' +
            '</p>' +

            // Password Input Box
            '<div class="s03-pass-box" style="display:flex;align-items:center;gap:12px;background:#FAF9F5;border:2px solid #D2CBB8;border-radius:14px;padding:12px 18px;margin-bottom:24px;box-shadow:var(--shadow-sm);transition:border-color 0.15s,box-shadow 0.15s">' +
              '<span style="color:#A6461F">' + window.CyIcon('lock', 22) + '</span>' +
              '<div class="s03-pass-input-area" style="flex:1;font-family:var(--font-mono);font-size:20px;font-weight:600;min-height:30px;display:flex;align-items:center;overflow:hidden">' +
                '<span class="s03-pass-val" style="color:#141413"></span>' +
                '<span class="s03-pass-placeholder" style="color:#8C877A;font-weight:500;font-size:16px">Nhập mật khẩu thử nghiệm...</span>' +
                '<span class="s03-pass-caret" style="display:inline-block;width:2px;height:22px;background:#A6461F;margin-left:2px;opacity:0"></span>' +
              '</div>' +
              '<span style="color:#57564F">' + window.CyIcon('eye', 22) + '</span>' +
            '</div>' +

            // Strength Progressbar
            '<div style="height:12px;background:#EAE5D9;border-radius:6px;overflow:hidden;margin-bottom:24px">' +
              '<div class="s03-strength-fill" style="height:100%;width:0%;background:#B42318;border-radius:6px"></div>' +
            '</div>' +

            // Strength Metrics Grid
            '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:18px">' +
              '<div style="background:#FAF9F5;border:1px solid #D2CBB8;border-radius:12px;padding:18px">' +
                '<div style="font-size:14px;color:#57564F;font-weight:600">Độ hỗn loạn (Entropy):</div>' +
                '<div style="font-size:28px;font-weight:800;color:#1E6B52;margin-top:4px">94.8 bits</div>' +
              '</div>' +
              '<div style="background:#FAF9F5;border:1px solid #D2CBB8;border-radius:12px;padding:18px">' +
                '<div style="font-size:14px;color:#57564F;font-weight:600">Thời gian bẻ khóa dự tính:</div>' +
                '<div style="font-size:28px;font-weight:800;color:#1E6B52;margin-top:4px">~120 tỷ năm</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // High-resolution OS Mouse Cursor & Click Ripple
      '<div class="s03-cursor-wrap" style="position:absolute;left:0;top:0;pointer-events:none;z-index:150;opacity:0;will-change:transform">' +
        '<div class="s03-click-ring" style="position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;border:2.5px solid #A6461F;background:rgba(166,70,31,0.25);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" style="filter:drop-shadow(0 3px 6px rgba(0,0,0,0.35))">' +
          '<path d="M3 2 L19 12 L11.5 13.5 L7.5 21 L3 2 Z" fill="#141413" stroke="#FFF" stroke-width="1.8" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '</div>'
    ));

    this.container = kit.stage.querySelector('.s03-container').style;
    this.panelScan = kit.stage.querySelector('.s03-panel-scan').style;
    this.panelPass = kit.stage.querySelector('.s03-panel-pass').style;
    this.tabScan = kit.stage.querySelector('.s03-tab-scan').style;
    this.tabPass = kit.stage.querySelector('.s03-tab-pass').style;

    this.scanBox = kit.stage.querySelector('.s03-scan-box').style;
    this.scanVal = kit.stage.querySelector('.s03-scan-val');
    this.scanPlaceholder = kit.stage.querySelector('.s03-scan-placeholder').style;
    this.scanCaret = kit.stage.querySelector('.s03-scan-caret').style;
    this.btnScan = kit.stage.querySelector('.s03-btn-scan').style;

    this.layers = kit.stage.querySelector('.s03-layers').style;
    this.resultCard = kit.stage.querySelector('.s03-result-card').style;

    this.passBox = kit.stage.querySelector('.s03-pass-box').style;
    this.passVal = kit.stage.querySelector('.s03-pass-val');
    this.passPlaceholder = kit.stage.querySelector('.s03-pass-placeholder').style;
    this.passCaret = kit.stage.querySelector('.s03-pass-caret').style;
    this.strengthFill = kit.stage.querySelector('.s03-strength-fill').style;

    this.cursorWrap = kit.stage.querySelector('.s03-cursor-wrap').style;
    this.clickRing = kit.stage.querySelector('.s03-click-ring').style;

    this.chks = [];
    for (let i = 0; i < 3; i++) {
      this.chks.push(kit.stage.querySelector('.s03-chk-' + i).style);
    }

    this.urlText = 'http://vcb-ebanking.xyz';
    this.passText = 'M@tKh4u_Si3uM@nh!2026';
  },

  render(t) {
    // 0-2s: Tools page layout enters
    const pageIn = eo(seg(t, 0.5, 1.8));
    this.container.opacity = pageIn;
    this.container.transform = 'translateY(' + lerp(20, 0, pageIn) + 'px)';

    // Cursor coordinates and states
    let cursorOpacity = 0;
    let cursorX = 800;
    let cursorY = 500;
    let cursorScale = 1;

    let rippleOpacity = 0;
    let rippleScale = 0.2;
    let rippleX = 0;
    let rippleY = 0;

    // Phase 1: URL Scanner interaction (4.0s - 16.5s)
    if (t >= 4.0 && t < 16.8) {
      // Cursor enters from bottom-center to URL input
      const curIn = eo(seg(t, 4.0, 4.8));
      cursorOpacity = curIn;

      // 4.2s - 5.0s: Glide to input box
      const moveIn = eio(seg(t, 4.2, 5.0));
      cursorX = lerp(800, 680, moveIn);
      cursorY = lerp(500, 335, moveIn);

      // 5.0s: Click inside input box
      const clickInput = seg(t, 4.95, 5.25);
      if (clickInput > 0 && clickInput < 1) {
        cursorScale = 1 - Math.sin(clickInput * Math.PI) * 0.2;
        rippleOpacity = lerp(0.85, 0, eo(clickInput));
        rippleScale = lerp(0.2, 2.2, eo(clickInput));
        rippleX = 680;
        rippleY = 335;
      }

      // 5.0s - 7.5s: Input focused & typing URL
      if (t >= 5.0 && t < 8.2) {
        this.scanBox.borderColor = '#A6461F';
        this.scanBox.boxShadow = '0 4px 16px rgba(166,70,31,0.18)';
        this.scanPlaceholder.display = 'none';

        if (t >= 5.2 && t <= 7.5) {
          const typeProg = clamp01(seg(t, 5.2, 7.5));
          const count = Math.floor(typeProg * this.urlText.length);
          this.scanVal.textContent = this.urlText.slice(0, count);
          this.scanCaret.opacity = Math.sin((t - 5.2) * 12) > 0 ? 1 : 0;
        } else if (t > 7.5) {
          this.scanVal.textContent = this.urlText;
          this.scanCaret.opacity = 0;
        }
      } else if (t < 5.0) {
        this.scanBox.borderColor = '#D2CBB8';
        this.scanBox.boxShadow = 'var(--shadow-sm)';
        this.scanPlaceholder.display = 'inline';
        this.scanVal.textContent = '';
        this.scanCaret.opacity = 0;
      }

      // 7.5s - 8.3s: Cursor moves to "Quét Ngay" button (x: 1310, y: 335)
      if (t >= 7.5 && t < 8.3) {
        const moveToBtn = eio(seg(t, 7.5, 8.25));
        cursorX = lerp(680, 1310, moveToBtn);
        cursorY = 335;
      }

      // 8.3s: Click "Quét Ngay" button
      if (t >= 8.25 && t < 8.6) {
        cursorX = 1310;
        cursorY = 335;
        const clickBtn = seg(t, 8.25, 8.55);
        cursorScale = 1 - Math.sin(clickBtn * Math.PI) * 0.22;
        this.btnScan.transform = 'scale(' + (1 - Math.sin(clickBtn * Math.PI) * 0.08) + ')';
        rippleOpacity = lerp(0.85, 0, eo(clickBtn));
        rippleScale = lerp(0.2, 2.4, eo(clickBtn));
        rippleX = 1310;
        rippleY = 335;
      } else {
        this.btnScan.transform = 'scale(1)';
      }

      // 8.5s+: Cursor moves slightly aside while scanning
      if (t >= 8.6) {
        const drift = eio(seg(t, 8.6, 9.6));
        cursorX = lerp(1310, 1420, drift);
        cursorY = lerp(335, 480, drift);
        cursorOpacity = lerp(1, 0.4, drift);
      }
    }

    // 8.6s - 12.3s: 3 Inspection Layers trigger
    if (t >= 8.6) {
      const layersIn = eo(seg(t, 8.6, 9.2));
      this.layers.opacity = layersIn;
      for (let i = 0; i < 3; i++) {
        const chkT = 9.2 + i * 1.2;
        this.chks[i].opacity = eob(seg(t, chkT, chkT + 0.4), 1.3);
        this.chks[i].transform = 'scale(' + eob(seg(t, chkT, chkT + 0.4), 1.5) + ')';
      }
    } else {
      this.layers.opacity = 0;
    }

    // 12.4s+: Danger result card reveals
    if (t >= 12.4) {
      const resIn = eob(seg(t, 12.4, 13.3), 1.2);
      this.resultCard.opacity = resIn;
      this.resultCard.transform = 'translateY(' + lerp(15, 0, resIn) + 'px)';
    } else {
      this.resultCard.opacity = 0;
    }

    // Phase 2: Switch to Password Checker Tool (16.8s - 30s)
    const switchT = 17.8;
    if (t >= 16.8) {
      cursorOpacity = 1;

      // 16.8s - 17.6s: Glide to "Kiểm Tra Mật Khẩu" Tab (x: 1080, y: 122)
      if (t < 17.8) {
        const moveToTab = eio(seg(t, 16.8, 17.6));
        cursorX = lerp(1420, 1080, moveToTab);
        cursorY = lerp(480, 122, moveToTab);
      }

      // 17.7s: Click tab
      const clickTab = seg(t, 17.65, 17.95);
      if (clickTab > 0 && clickTab < 1) {
        cursorScale = 1 - Math.sin(clickTab * Math.PI) * 0.2;
        rippleOpacity = lerp(0.85, 0, eo(clickTab));
        rippleScale = lerp(0.2, 2.2, eo(clickTab));
        rippleX = 1080;
        rippleY = 122;
      }

      // Panel switch
      const switchP = eo(seg(t, switchT, switchT + 0.7));
      this.panelScan.opacity = 1 - switchP;
      this.panelPass.opacity = switchP;

      if (t >= switchT) {
        this.tabScan.background = 'transparent';
        this.tabScan.color = '#383734';
        this.tabScan.boxShadow = 'none';
        this.tabPass.background = '#A6461F';
        this.tabPass.color = '#FAF9F5';
        this.tabPass.boxShadow = '0 2px 8px rgba(166,70,31,0.25)';
      } else {
        this.tabScan.background = '#A6461F';
        this.tabScan.color = '#FAF9F5';
        this.tabScan.boxShadow = '0 2px 8px rgba(166,70,31,0.25)';
        this.tabPass.background = 'transparent';
        this.tabPass.color = '#383734';
        this.tabPass.boxShadow = 'none';
      }

      // 18.5s - 19.2s: Cursor glides down to Password input (x: 680, y: 318)
      if (t >= 18.5 && t < 19.3) {
        const moveToPass = eio(seg(t, 18.5, 19.2));
        cursorX = lerp(1080, 680, moveToPass);
        cursorY = lerp(122, 318, moveToPass);
      }

      // 19.2s: Click password input box
      const clickPass = seg(t, 19.15, 19.45);
      if (clickPass > 0 && clickPass < 1) {
        cursorScale = 1 - Math.sin(clickPass * Math.PI) * 0.2;
        rippleOpacity = lerp(0.85, 0, eo(clickPass));
        rippleScale = lerp(0.2, 2.2, eo(clickPass));
        rippleX = 680;
        rippleY = 318;
      }

      // 19.3s - 23.0s: Typing password & progress meter fills
      if (t >= 19.2) {
        this.passBox.borderColor = '#A6461F';
        this.passBox.boxShadow = '0 4px 16px rgba(166,70,31,0.18)';
        this.passPlaceholder.display = 'none';

        if (t >= 19.4 && t <= 22.8) {
          const passTypeP = clamp01(seg(t, 19.4, 22.8));
          const pCount = Math.floor(passTypeP * this.passText.length);
          this.passVal.textContent = this.passText.slice(0, pCount);
          this.passCaret.opacity = Math.sin((t - 19.4) * 12) > 0 ? 1 : 0;
        } else if (t > 22.8) {
          this.passVal.textContent = this.passText;
          this.passCaret.opacity = 0;
        }

        // Strength meter dynamically fills as password is typed
        const fillP = eo(seg(t, 19.8, 23.5));
        this.strengthFill.width = (fillP * 95) + '%';
        const r = Math.round(lerp(180, 30, fillP));
        const g = Math.round(lerp(35, 107, fillP));
        const b = Math.round(lerp(24, 82, fillP));
        this.strengthFill.background = 'rgb(' + r + ',' + g + ',' + b + ')';
      }

      // 23.2s+: Cursor drifts aside and fades
      if (t >= 23.2) {
        const driftAway = eio(seg(t, 23.2, 24.5));
        cursorX = lerp(680, 1380, driftAway);
        cursorY = lerp(318, 460, driftAway);
        cursorOpacity = lerp(1, 0, driftAway);
      }
    }

    // Update cursor and ripple DOM
    this.cursorWrap.opacity = cursorOpacity;
    this.cursorWrap.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) scale(' + cursorScale + ')';

    this.clickRing.opacity = rippleOpacity;
    this.clickRing.transform = 'scale(' + rippleScale + ')';
  },
});