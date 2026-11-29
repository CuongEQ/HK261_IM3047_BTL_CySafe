const { seg, eo, eio, eob, lerp, clamp01 } = kit;

kit.scene('s04-lab', {
  init(kit) {
    kit.css(kit.module('app.css'));

    kit.stage.append(kit.h(
      '<div class="ground" style="position:absolute;inset:0;background:var(--bg-primary);overflow:hidden;font-family:var(--font-sans)">' +
      // Real Navbar (Phòng Lab is active)
      window.renderRealNavbar('lab') +

      // Lab Layout Container
      '<div class="s04-container" style="position:absolute;top:90px;left:80px;right:80px;bottom:20px;opacity:0">' +
        // Header & Channel Pills
        '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:20px">' +
          '<div>' +
            '<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;background:rgba(166,70,31,0.1);color:#A6461F;border-radius:6px;font-size:13px;font-weight:700;margin-bottom:6px">' +
              window.CyIcon('flask', 16) + ' PHÒNG LAB THỰC HÀNH TƯƠNG TÁC' +
            '</div>' +
            '<h2 style="font-family:var(--font-heading);font-size:32px;font-weight:800;color:#141413">' +
              'Mô Phỏng 13 Kịch Bản Lừa Đảo Số' +
            '</h2>' +
          '</div>' +
          // Channels row
          '<div style="display:flex;gap:8px">' +
            '<span style="padding:8px 16px;background:#A6461F;color:#FFF;border-radius:8px;font-size:14px;font-weight:700">📹 Call Video (3)</span>' +
            '<span style="padding:8px 16px;background:#FFF;border:1px solid #D2CBB8;color:#383734;border-radius:8px;font-size:14px;font-weight:600">📞 Call (3)</span>' +
            '<span style="padding:8px 16px;background:#FFF;border:1px solid #D2CBB8;color:#383734;border-radius:8px;font-size:14px;font-weight:600">💬 SMS (4)</span>' +
            '<span style="padding:8px 16px;background:#FFF;border:1px solid #D2CBB8;color:#383734;border-radius:8px;font-size:14px;font-weight:600">🗨️ Chat Zalo (3)</span>' +
          '</div>' +
        '</div>' +

        // Workspace: Left phone mock + Right decision & clues
        '<div style="display:flex;gap:36px;align-items:flex-start;justify-content:center">' +
          // Phone mockup (.tpl-phone-shell .tpl-videocall from src/js/lab.js)
          '<div class="s04-phone" style="width:380px;height:720px;background:#141413;border-radius:44px;padding:12px;box-shadow:0 24px 64px rgba(0,0,0,0.3);position:relative">' +
            '<div style="width:100%;height:100%;background:#0D1117;border-radius:34px;overflow:hidden;position:relative;display:flex;flex-direction:column">' +
              // Notch & Topbar
              '<div style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.6);backdrop-filter:blur(8px);z-index:10">' +
                '<div style="display:flex;align-items:center;gap:10px">' +
                  '<div style="width:36px;height:36px;border-radius:50%;background:#A6461F;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:16px">📹</div>' +
                  '<div>' +
                    '<div style="font-size:15px;font-weight:700;color:#FFF">Con trai Tuấn Anh</div>' +
                    '<div style="font-size:12px;color:#22C55E;display:flex;align-items:center;gap:4px">' +
                      '<span style="width:6px;height:6px;border-radius:50%;background:#22C55E"></span> Call Video • 00:14' +
                    '</div>' +
                  '</div>' +
                '</div>' +
                '<span style="font-size:11px;background:rgba(255,255,255,0.15);color:#FFF;padding:3px 8px;border-radius:4px">Mã hóa đầu cuối</span>' +
              '</div>' +

              // Camera Stage & Subject (shifted up with padding-top:26px to stay well clear of PiP camera)
              '<div style="flex:1;position:relative;background:linear-gradient(180deg,#1F2937,#111827);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:26px">' +
                // Simulated Video Face Circle
                '<div class="s04-face-circle" style="width:170px;height:170px;border-radius:50%;background:#374151;border:3px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;position:relative">' +
                  '<span style="font-size:80px">🧑‍💼</span>' +

                  // Clue Hotspot 1 (Eyes)
                  '<div class="s04-spot-0" style="position:absolute;top:50px;left:37px;width:96px;height:38px;border:3px solid #EF4444;border-radius:20px;opacity:0;box-shadow:0 0 16px rgba(239,68,68,0.5)">' +
                    '<span class="s04-spot-0-badge" style="position:absolute;top:-26px;left:50%;transform:translateX(-50%);background:#EF4444;color:#FFF;font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;white-space:nowrap">Mắt chớp cứng đờ</span>' +
                  '</div>' +

                  // Clue Hotspot 2 (Face Contour)
                  '<div class="s04-spot-1" style="position:absolute;inset:-6px;border:3px dashed #EF4444;border-radius:50%;opacity:0;box-shadow:0 0 20px rgba(239,68,68,0.4)">' +
                    '<span class="s04-spot-1-badge" style="position:absolute;bottom:-24px;left:50%;transform:translateX(-50%);background:#EF4444;color:#FFF;font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;white-space:nowrap">Viền mặt rung giật</span>' +
                  '</div>' +
                '</div>' +

                // Clue Hotspot 3 (Audio Lag) - increased gap (margin-top:42px) to prevent overlap with Spot 1 badge
                '<div class="s04-spot-2" style="margin-top:42px;background:rgba(239,68,68,0.15);border:1.5px solid #EF4444;border-radius:8px;padding:6px 14px;color:#FCA5A5;font-size:12px;font-weight:600;opacity:0;box-shadow:0 0 14px rgba(239,68,68,0.3);z-index:2">' +
                  '🔊 Âm thanh trễ pha, khẩu hình không khớp' +
                '</div>' +

                // PiP Cam (User's cam - clean margin >100px from audio box)
                '<div style="position:absolute;right:14px;bottom:14px;width:76px;height:96px;background:#1E293B;border:2px solid #FFF;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#94A3B8;font-size:10px;text-align:center;padding:4px">' +
                  '🙂 Camera của bạn' +
                '</div>' +
              '</div>' +

              // Transcript bubble
              '<div style="background:rgba(0,0,0,0.7);padding:12px 16px;color:#FFF;font-size:13px;line-height:1.4">' +
                '<b style="color:#F59E0B">Lời thoại:</b> "Mẹ ơi con đang ở bệnh viện, cần nộp viện phí gấp 30 triệu, mẹ chuyển vào tài khoản này cho con ngay nhé..."' +
              '</div>' +

              // Call Action Buttons
              '<div style="padding:16px;background:#000;display:flex;justify-content:center;gap:40px">' +
                '<div style="width:52px;height:52px;border-radius:50%;background:#EF4444;display:flex;align-items:center;justify-content:center;color:#FFF">' + window.CyIcon('phone', 24) + '</div>' +
                '<div style="width:52px;height:52px;border-radius:50%;background:#22C55E;display:flex;align-items:center;justify-content:center;color:#FFF">' + window.CyIcon('video', 24) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          // Right Column: Decision Tree & Clues summary
          '<div style="flex:1;max-width:680px;display:flex;flex-direction:column;gap:20px">' +
            // Săn tìm điểm bất thường panel
            '<div style="background:#FFF;border:2px solid #D2CBB8;border-radius:18px;padding:24px;box-shadow:var(--shadow-sm)">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">' +
                '<div style="display:flex;align-items:center;gap:8px;font-size:18px;font-weight:800;color:#141413">' +
                  window.CyIcon('eye', 20) + ' Điểm Bất Thường Phát Hiện Được:' +
                '</div>' +
                '<span class="s04-clues-count" style="background:#A6461F;color:#FFF;padding:4px 12px;border-radius:12px;font-size:13px;font-weight:700">0/3</span>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;gap:10px;font-size:14px;color:#383734">' +
                '<div class="s04-clue-item-0" style="display:flex;align-items:center;gap:8px;opacity:0.35;transition:opacity 0.2s">' +
                  '<span class="s04-clue-badge-0" style="color:#57564F;font-weight:700">①</span> Mắt chớp không tự nhiên, đồng tử không co giãn theo ánh sáng.' +
                '</div>' +
                '<div class="s04-clue-item-1" style="display:flex;align-items:center;gap:8px;opacity:0.35;transition:opacity 0.2s">' +
                  '<span class="s04-clue-badge-1" style="color:#57564F;font-weight:700">②</span> Vùng quanh cằm và tóc bị nhòe vỡ hạt khi cử động (lỗi ghép mặt AI).' +
                '</div>' +
                '<div class="s04-clue-item-2" style="display:flex;align-items:center;gap:8px;opacity:0.35;transition:opacity 0.2s">' +
                  '<span class="s04-clue-badge-2" style="color:#57564F;font-weight:700">③</span> Giọng nói ngắt quãng, có tạp âm cơ học khác lạ.' +
                '</div>' +
              '</div>' +
            '</div>' +

            // Decision Tree: Choices (Authentic .lab-choice-card from lab.css)
            '<div class="s04-decision-box" style="background:#FFF;border:2px solid #D2CBB8;border-radius:18px;padding:24px;box-shadow:var(--shadow-md);opacity:0">' +
              '<div style="font-size:18px;font-weight:800;color:#141413;margin-bottom:16px">' +
                '🎯 Chọn cách phản hồi an toàn của bạn:' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;gap:12px">' +
                '<div class="s04-choice-a" style="border:2px solid #D2CBB8;border-radius:12px;padding:16px;background:#FAF9F5;cursor:pointer;transition:border-color 0.15s,box-shadow 0.15s">' +
                  '<div style="display:flex;justify-content:space-between;align-items:center">' +
                    '<div style="font-weight:700;color:#141413;font-size:15px">A. Cúp máy ngay, gọi lại số điện thoại di động thông thường để xác thực</div>' +
                    '<span class="s04-choice-a-check" style="width:24px;height:24px;border-radius:50%;background:#1E6B52;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;opacity:0">✓</span>' +
                  '</div>' +
                  '<div style="font-size:13px;color:#57564F;margin-top:4px">Không chuyển tiền khi chưa nghe giọng thật qua cuộc gọi viễn thông.</div>' +
                '</div>' +
                '<div style="border:1px solid #D2CBB8;border-radius:12px;padding:14px;background:#FFF;color:#57564F;font-size:14px">' +
                  'B. Tiếp tục nói chuyện và hỏi thêm thông tin viện phí' +
                '</div>' +
                '<div style="border:1px solid #D2CBB8;border-radius:12px;padding:14px;background:#FFF;color:#57564F;font-size:14px">' +
                  'C. Chuyển tiền ngay vì sợ con gặp nguy hiểm' +
                '</div>' +
              '</div>' +

              // Outcome Modal Banner
              '<div class="s04-outcome" style="margin-top:18px;background:rgba(30,107,82,0.1);border:2px solid #1E6B52;border-radius:12px;padding:16px;display:flex;align-items:center;gap:14px;opacity:0">' +
                '<span style="color:#1E6B52">' + window.CyIcon('check-circle', 28) + '</span>' +
                '<div>' +
                  '<div style="font-weight:800;color:#1E6B52;font-size:16px">XỬ LÝ AN TOÀN (+100 ĐIỂM PHÒNG VỆ)</div>' +
                  '<div style="font-size:13px;color:#141413;margin-top:2px">Xuất sắc! Bạn đã vượt qua kịch bản lừa đảo Deepfake tinh vi.</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // High-resolution OS Mouse Cursor & Click Ripple
      '<div class="s04-cursor-wrap" style="position:absolute;left:0;top:0;pointer-events:none;z-index:150;opacity:0;will-change:transform">' +
        '<div class="s04-click-ring" style="position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;border:2.5px solid #EF4444;background:rgba(239,68,68,0.25);pointer-events:none;opacity:0;box-sizing:border-box"></div>' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" style="position:absolute;left:-3px;top:-2px;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.35))">' +
          '<path d="M3 2 L19 12 L11.5 13.5 L7.5 21 L3 2 Z" fill="#141413" stroke="#FFF" stroke-width="1.8" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '</div>'
    ));

    this.container = kit.stage.querySelector('.s04-container').style;
    this.phone = kit.stage.querySelector('.s04-phone').style;

    this.spots = [];
    for (let i = 0; i < 3; i++) {
      this.spots.push(kit.stage.querySelector('.s04-spot-' + i).style);
    }

    this.spot0El = kit.stage.querySelector('.s04-spot-0');
    this.spot1BadgeEl = kit.stage.querySelector('.s04-spot-1-badge');
    this.spot2El = kit.stage.querySelector('.s04-spot-2');
    this.choiceAEl = kit.stage.querySelector('.s04-choice-a');

    this.cluesCount = kit.stage.querySelector('.s04-clues-count');
    this.clueItems = [
      kit.stage.querySelector('.s04-clue-item-0').style,
      kit.stage.querySelector('.s04-clue-item-1').style,
      kit.stage.querySelector('.s04-clue-item-2').style
    ];
    this.clueBadges = [
      kit.stage.querySelector('.s04-clue-badge-0'),
      kit.stage.querySelector('.s04-clue-badge-1'),
      kit.stage.querySelector('.s04-clue-badge-2')
    ];

    this.decisionBox = kit.stage.querySelector('.s04-decision-box').style;
    this.choiceA = kit.stage.querySelector('.s04-choice-a').style;
    this.choiceACheck = kit.stage.querySelector('.s04-choice-a-check').style;
    this.outcome = kit.stage.querySelector('.s04-outcome').style;

    this.cursorWrap = kit.stage.querySelector('.s04-cursor-wrap').style;
    this.clickRing = kit.stage.querySelector('.s04-click-ring').style;

    // Exact theoretical centers
    this.P_SPOT_0 = { x: 602, y: 348 };
    this.P_SPOT_1 = { x: 602, y: 462 };
    this.P_SPOT_2 = { x: 602, y: 506 };
    this.P_CHOICE_A = { x: 1120, y: 455 };
  },

  render(t) {
    // 0-2s: Workspace enters
    const pageIn = eo(seg(t, 0.5, 1.8));
    this.container.opacity = pageIn;
    this.container.transform = 'translateY(' + lerp(20, 0, pageIn) + 'px)';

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

    const target0 = getCenter(this.spot0El, this.P_SPOT_0);
    const target1 = getCenter(this.spot1BadgeEl, this.P_SPOT_1);
    const target2 = getCenter(this.spot2El, this.P_SPOT_2);
    const targetChoice = getCenter(this.choiceAEl, this.P_CHOICE_A);

    // Cursor coordinates and states
    let cursorOpacity = 0;
    let cursorX = 600;
    let cursorY = 680;
    let cursorScale = 1;

    let rippleOpacity = 0;
    let rippleScale = 0.2;
    let rippleX = 0;
    let rippleY = 0;
    let ringColor = '#EF4444';

    // Strictly continuous cursor movement sequence (NO GAPS)
    if (t < 12.0) {
      cursorOpacity = 0;
      cursorX = 600;
      cursorY = 680;
    } else if (t < 14.2) {
      // 12.0s - 13.5s: Move to Spot 0 (Eyes)
      cursorOpacity = clamp01(eo(seg(t, 12.0, 12.8)));
      const p0 = eio(seg(t, 12.4, 13.5));
      cursorX = lerp(600, target0.x, p0);
      cursorY = lerp(680, target0.y, p0);

      // Click Spot 0 at 13.5s
      const click0 = seg(t, 13.45, 13.75);
      if (click0 > 0 && click0 < 1) {
        cursorScale = 1 - Math.sin(click0 * Math.PI) * 0.2;
        rippleOpacity = lerp(0.9, 0, eo(click0));
        rippleScale = lerp(0.2, 2.4, eo(click0));
        rippleX = target0.x;
        rippleY = target0.y;
        ringColor = '#EF4444';
      }
    } else if (t < 16.2) {
      // 14.2s - 15.5s: Move to Spot 1 (Face contour / badge)
      cursorOpacity = 1;
      const p1 = eio(seg(t, 14.3, 15.5));
      cursorX = lerp(target0.x, target1.x, p1);
      cursorY = lerp(target0.y, target1.y, p1);

      // Click Spot 1 at 15.5s
      const click1 = seg(t, 15.45, 15.75);
      if (click1 > 0 && click1 < 1) {
        cursorScale = 1 - Math.sin(click1 * Math.PI) * 0.2;
        rippleOpacity = lerp(0.9, 0, eo(click1));
        rippleScale = lerp(0.2, 2.4, eo(click1));
        rippleX = target1.x;
        rippleY = target1.y;
        ringColor = '#EF4444';
      }
    } else if (t < 20.5) {
      // 16.2s - 17.5s: Move to Spot 2 (Audio lag strip), then rest until 20.5s
      cursorOpacity = 1;
      const p2 = eio(seg(t, 16.3, 17.5));
      cursorX = lerp(target1.x, target2.x, p2);
      cursorY = lerp(target1.y, target2.y, p2);

      // Click Spot 2 at 17.5s
      const click2 = seg(t, 17.45, 17.75);
      if (click2 > 0 && click2 < 1) {
        cursorScale = 1 - Math.sin(click2 * Math.PI) * 0.2;
        rippleOpacity = lerp(0.9, 0, eo(click2));
        rippleScale = lerp(0.2, 2.4, eo(click2));
        rippleX = target2.x;
        rippleY = target2.y;
        ringColor = '#EF4444';
      }
    } else if (t < 24.5) {
      // 20.5s - 22.2s: Glide smoothly from Spot 2 to Choice A, then stay continuously on Choice A
      cursorOpacity = 1;
      const pChoice = eio(seg(t, 20.5, 22.2));
      cursorX = lerp(target2.x, targetChoice.x, pChoice);
      cursorY = lerp(target2.y, targetChoice.y, pChoice);

      // 22.2s - 23.0s: Hover state on Choice A
      if (t >= 22.2 && t < 23.0) {
        this.choiceA.borderColor = '#A6461F';
        this.choiceA.boxShadow = '0 6px 20px rgba(166,70,31,0.22)';
        this.choiceA.transform = 'translateY(-3px)';
      }

      // 23.0s: Click Choice A
      const clickChoice = seg(t, 22.95, 23.35);
      if (clickChoice > 0 && clickChoice < 1) {
        cursorScale = 1 - Math.sin(clickChoice * Math.PI) * 0.22;
        rippleOpacity = lerp(0.85, 0, eo(clickChoice));
        rippleScale = lerp(0.2, 2.4, eo(clickChoice));
        rippleX = targetChoice.x;
        rippleY = targetChoice.y;
        ringColor = '#1E6B52';
      }
    } else {
      // 24.5s - 34.0s: Cursor glides aside and gently fades
      const driftAway = eio(seg(t, 24.5, 26.5));
      cursorX = lerp(targetChoice.x, 1420, driftAway);
      cursorY = lerp(targetChoice.y, 600, driftAway);
      cursorOpacity = lerp(1, 0, driftAway);
    }

    // Hotspot appearances triggered when clicked
    // Spot 0 reveals after click at 13.5s
    if (t >= 13.5) {
      const sp0In = eob(seg(t, 13.5, 14.2), 1.25);
      this.spots[0].opacity = sp0In;
      this.spots[0].transform = 'scale(' + lerp(0.8, 1, sp0In) + ')';
      this.clueItems[0].opacity = 1;
      this.clueBadges[0].innerHTML = '✓';
      this.clueBadges[0].style.color = '#EF4444';
    } else {
      this.spots[0].opacity = 0;
      this.clueItems[0].opacity = 0.35;
      this.clueBadges[0].innerHTML = '①';
      this.clueBadges[0].style.color = '#57564F';
    }

    // Spot 1 reveals after click at 15.5s
    if (t >= 15.5) {
      const sp1In = eob(seg(t, 15.5, 16.2), 1.25);
      this.spots[1].opacity = sp1In;
      this.spots[1].transform = 'scale(' + lerp(0.85, 1, sp1In) + ')';
      this.clueItems[1].opacity = 1;
      this.clueBadges[1].innerHTML = '✓';
      this.clueBadges[1].style.color = '#EF4444';
    } else {
      this.spots[1].opacity = 0;
      this.clueItems[1].opacity = 0.35;
      this.clueBadges[1].innerHTML = '②';
      this.clueBadges[1].style.color = '#57564F';
    }

    // Spot 2 reveals after click at 17.5s
    if (t >= 17.5) {
      const sp2In = eob(seg(t, 17.5, 18.2), 1.25);
      this.spots[2].opacity = sp2In;
      this.spots[2].transform = 'scale(' + lerp(0.9, 1, sp2In) + ')';
      this.clueItems[2].opacity = 1;
      this.clueBadges[2].innerHTML = '✓';
      this.clueBadges[2].style.color = '#EF4444';
      this.cluesCount.textContent = '3/3 (Hoàn thành)';
      this.cluesCount.style.background = '#1E6B52';
    } else if (t >= 15.5) {
      this.spots[2].opacity = 0;
      this.clueItems[2].opacity = 0.35;
      this.clueBadges[2].innerHTML = '③';
      this.clueBadges[2].style.color = '#57564F';
      this.cluesCount.textContent = '2/3';
      this.cluesCount.style.background = '#A6461F';
    } else if (t >= 13.5) {
      this.spots[2].opacity = 0;
      this.clueItems[2].opacity = 0.35;
      this.clueBadges[2].innerHTML = '③';
      this.clueBadges[2].style.color = '#57564F';
      this.cluesCount.textContent = '1/3';
      this.cluesCount.style.background = '#A6461F';
    } else {
      this.spots[2].opacity = 0;
      this.clueItems[2].opacity = 0.35;
      this.clueBadges[2].innerHTML = '③';
      this.clueBadges[2].style.color = '#57564F';
      this.cluesCount.textContent = '0/3';
      this.cluesCount.style.background = '#A6461F';
    }

    // 20.0s+: Decision Tree box reveals
    const decIn = eo(seg(t, 20.0, 21.2));
    this.decisionBox.opacity = decIn;
    this.decisionBox.transform = 'translateY(' + lerp(20, 0, decIn) + 'px)';

    // 23.0s+: Choice A is selected (highlight green)
    if (t >= 23.0) {
      this.choiceA.borderColor = '#1E6B52';
      this.choiceA.background = 'rgba(30,107,82,0.12)';
      this.choiceA.boxShadow = '0 0 0 2px #1E6B52';
      this.choiceA.transform = 'translateY(0)';
      this.choiceACheck.opacity = 1;
    } else if (t < 22.2) {
      this.choiceA.borderColor = '#D2CBB8';
      this.choiceA.background = '#FAF9F5';
      this.choiceA.boxShadow = 'var(--shadow-sm)';
      this.choiceA.transform = 'none';
      this.choiceACheck.opacity = 0;
    }

    // 24.5s+: Outcome success banner pops in
    if (t >= 24.5) {
      const outcomeIn = eob(seg(t, 24.5, 25.5), 1.25);
      this.outcome.opacity = outcomeIn;
      this.outcome.transform = 'scale(' + lerp(0.95, 1, outcomeIn) + ')';
    } else {
      this.outcome.opacity = 0;
    }

    // Update cursor and ripple DOM
    this.cursorWrap.opacity = cursorOpacity;
    this.cursorWrap.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) scale(' + cursorScale + ')';

    this.clickRing.opacity = rippleOpacity;
    this.clickRing.transform = 'scale(' + rippleScale + ')';
    this.clickRing.borderColor = ringColor;
    this.clickRing.background = ringColor === '#1E6B52' ? 'rgba(30,107,82,0.25)' : 'rgba(239,68,68,0.25)';
  },
});
