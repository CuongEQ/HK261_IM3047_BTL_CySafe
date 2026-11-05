/**
 * CySafe Vietnam - Kho dữ liệu kịch bản Phòng Lab Mô phỏng Chuẩn hóa (Data-Driven)
 * Đã hợp nhất toàn bộ tình huống từ simulations.json cũ và chuẩn hóa theo 5 giao diện:
 *   1. SMS: Số điện thoại (phone), Brandname (brandname), Tin nhắn (time, contentHtml) + Trả lời trong khung chat
 *   2. Chat: Tên người dùng (username), Ảnh đại diện (avatar), Trạng thái (status), Nút gọi & video, Tin nhắn (time, contentHtml) + Trả lời trong khung chat có hiệu ứng đang phản hồi
 *   3. Call: Số điện thoại (phone), Nội dung thoại (speechHtml) + Khung lựa chọn ngay dưới
 *   4. Call Video: Tên người dùng (username), Ảnh đại diện (avatar), Mô tả ngắn camera đối phương (cameraDesc), Nội dung thoại (speechHtml) + Khung lựa chọn ngay dưới
 *   5. Trình duyệt (Browser): Địa chỉ URL (url), Tên trang web (siteTitle), Hàm tải giao diện (renderPage) — mỗi trang web định nghĩa một biến riêng
 */

// ============================================================================
// CÁC BIẾN TRANG WEB GIẢ MẠO TRÊN TRÌNH DUYỆT (MỖI TRANG MỘT BIẾN RIÊNG)
// ============================================================================

export const WEB_VCB_PHISH = {
  url: 'https://vietcombank-ibanking.vn-auth.vip/cancel-transfer',
  siteTitle: 'VCB Digibank — Xác Thực Bảo Mật & Hủy Giao Dịch Khẩn Cấp',
  renderPage() {
    return `
      <div class="sim-web-page vcb-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🏦 VCB Digibank Online</span>
          <span class="sim-web-badge-alert">Phiên khẩn cấp: Còn 14:12</span>
        </div>
        <div class="sim-web-card">
          <h4>⚠️ XÁC NHẬN HỦY LỆNH CHUYỂN TIỀN ĐÁNG NGỜ</h4>
          <p>Hệ thống ghi nhận lệnh chuyển <strong class="lab-clue-target" data-clue-id="clue-urgency">48.000.000 VNĐ sang thiết bị lạ</strong> trên cổng <span class="lab-clue-target" data-clue-id="clue-domain">vietcombank-ibanking.vn-auth.vip</span>.</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Số điện thoại đăng nhập</label>
              <input type="text" value="0912 *** 889" readonly />
            </div>
            <div class="sim-web-field">
              <label>Mật khẩu Digibank & Mã Smart OTP</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-otp-ask">
                [Yêu cầu nhập Mật khẩu + 6 số Smart OTP để hủy lệnh]
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_EVN_BILL = {
  url: 'http://evn-thanh-toan-tien-dien.com/tra-cuu-no',
  siteTitle: 'Cổng Thanh Toán Tiền Điện Trực Tuyến — Thông Báo Tạm Ngừng Cấp Điện',
  renderPage() {
    return `
      <div class="sim-web-page evn-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">⚡ ĐIỆN LỰC VIỆT NAM (EVN)</span>
          <span class="sim-web-badge-alert">Cảnh báo cắt điện</span>
        </div>
        <div class="sim-web-card">
          <h4>THÔNG BÁO NỢ TIỀN ĐIỆN QUÁ HẠN</h4>
          <p>Khách hàng có mã hợp đồng PE010088291 còn nợ <strong>1.450.000 VNĐ</strong>. Truy cập qua tên miền <span class="lab-clue-target" data-clue-id="clue-evn-domain">evn-thanh-toan-tien-dien.com</span>.</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Phương thức thanh toán bắt buộc</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-evn-apk">
                Tải ứng dụng EVN-CSKH.apk hoặc liên kết trực tiếp thẻ ngân hàng kèm mã OTP
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_CSGT_LOOKUP = {
  url: 'http://csgt-nopphat-online.xyz/bien-ban-vi-pham',
  siteTitle: 'Hệ Thống Tra Cứu & Nộp Phạt Nguội Toàn Quốc',
  renderPage() {
    return `
      <div class="sim-web-page csgt-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🚓 CỔNG TRA CỨU VI PHẠM GIAO THÔNG</span>
          <span class="sim-web-badge-alert">Giảm 50% nếu nộp ngay</span>
        </div>
        <div class="sim-web-card">
          <h4>BIÊN BẢN VI PHẠM HÀNH CHÍNH ĐIỆN TỬ</h4>
          <p>Lỗi vi phạm: Vượt đèn đỏ • Mức phạt: <strong>4.500.000 VNĐ</strong> tại <span class="lab-clue-target" data-clue-id="clue-fake-gov-link">csgt-nopphat-online.xyz</span>.</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Xác minh chủ phương tiện để xem ảnh camera</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-threat">
                Yêu cầu chọn Ngân hàng, nhập Tên đăng nhập, Mật khẩu và OTP để trích nộp tự động
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_VNPOST_CUSTOMS = {
  url: 'https://vnpost-haiquan-quoc-te.top/thong-quan',
  siteTitle: 'Trung Tâm Khai Báo Hải Quan & Giao Nhận Bưu Phẩm Quốc Tế',
  renderPage() {
    return `
      <div class="sim-web-page vnpost-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">📦 VNPOST EXPRESS — HẢI QUAN SÂN BAY</span>
          <span class="sim-web-badge-alert">Tạm giữ kiện hàng</span>
        </div>
        <div class="sim-web-card">
          <h4>KIỆN HÀNG QUỐC TẾ #VN8829104US (KÊ KHAI: $15,000)</h4>
          <p>Phát hiện ngoại tệ chưa khai báo. Yêu cầu nộp phí thông quan <strong>3.500.000 VNĐ</strong> ngay hôm nay.</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Thông tin tài khoản nộp phí thông quan</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-fee-transfer">
                Chuyển khoản vào TK cá nhân: 098112233 - LE THI MAI (Nhân viên kho vận)
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_TELECOM_PRIZE = {
  url: 'http://nhan-qua-tri-an-2026.top/xac-nhan',
  siteTitle: 'Chương Trình Quay Số Trúng Thưởng Tri Ân Thuê Bao Di Động',
  renderPage() {
    return `
      <div class="sim-web-page prize-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🎁 TỔNG ĐÀI TRI ÂN KHÁCH HÀNG</span>
          <span class="sim-web-badge-alert">Giải Nhất: iPhone 16 Pro Max</span>
        </div>
        <div class="sim-web-card">
          <h4>CHÚC MỪNG THUÊ BAO TRÚNG GIẢI ĐẶC BIỆT</h4>
          <p>Mã trúng thưởng: <strong>#VN99201</strong> trên trang <span class="lab-clue-target" data-clue-id="clue-prize-domain">nhan-qua-tri-an-2026.top</span> (Trị giá 34.990.000 VNĐ).</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Điều kiện xuất kho giải thưởng</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-prize-fee">
                Yêu cầu chuyển trước 1.850.000 VNĐ "phí bảo hiểm & VAT" để nhận máy
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_VNEID_APK = {
  url: 'https://dichvucong-vneid-capnhat.org/tai-ung-dung',
  siteTitle: 'Cổng Đồng Bộ Dữ Liệu Định Danh Điện Tử Mức 2 (Giả Mạo)',
  renderPage() {
    return `
      <div class="sim-web-page vneid-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🛡️ HỆ THỐNG ĐỊNH DANH ĐIỆN TỬ</span>
          <span class="sim-web-badge-alert">Tệp cài đặt .APK</span>
        </div>
        <div class="sim-web-card">
          <h4>TẢI GÓI CẬP NHẬT ĐỒNG BỘ CCCD & BHYT</h4>
          <p>Tệp tin: <strong class="lab-clue-target" data-clue-id="clue-apk-file">CapNhat_VNeID_Muc2_QuocGia_v4.2.apk (18.4 MB)</strong></p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Yêu cầu quyền hệ thống Android</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-accessibility">
                Cho phép "Cài đặt ứng dụng không rõ nguồn gốc" và bật quyền "Trợ năng (Accessibility)" đọc toàn bộ màn hình & SMS
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_SHOPEE_TASK = {
  url: 'https://shopee-seller-vip-vn.cc/nhiem-vu-hoan-tien',
  siteTitle: 'Hệ Thống Phân Phối Đơn Hàng Quốc Tế — CTV VIP',
  renderPage() {
    return `
      <div class="sim-web-page shopee-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🛍️ TRUNG TÂM NHIỆM VỤ ĐƠN HÀNG VIP</span>
          <span class="sim-web-badge-alert">Hoa hồng +20%</span>
        </div>
        <div class="sim-web-card">
          <h4>TRẠNG THÁI TÀI KHOẢN CTV: ĐANG ĐÓNG BĂNG</h4>
          <p>Số dư tạm giữ: <strong>6.000.000 VNĐ</strong>. <span class="lab-clue-target" data-clue-id="clue-sunk-cost">Lý do khóa: Sai cú pháp nội dung chuyển khoản</span>.</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Yêu cầu mở băng rút tiền gốc</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-advance-money">
                Nạp bổ sung đơn hàng liên hoàn 25.000.000 VNĐ trong 20 phút để rút toàn bộ 31.000.000 VNĐ
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_SH_LOTTERY = {
  url: 'http://trungthuong-zalo-vn.com/nhan-xe-sh',
  siteTitle: 'Cổng Đăng Ký Nhận Giải Đặc Biệt — Xe Máy Honda SH 150i',
  renderPage() {
    return `
      <div class="sim-web-page lottery-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🏆 TRAO GIẢI TRI ÂN MẠNG XÃ HỘI</span>
          <span class="sim-web-badge-alert">Giải Đặc Biệt: 115.000.000đ</span>
        </div>
        <div class="sim-web-card">
          <h4>HỒ SƠ NHẬN XE HONDA SH 150i ABS</h4>
          <p>Trang đăng ký: <span class="lab-clue-target" data-clue-id="clue-lottery-domain">trungthuong-zalo-vn.com</span></p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Thủ tục giải ngân / giao xe tận nhà</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-lottery-fee">
                Chuyển khoản trước 3.200.000 VNĐ phí làm biển số và thuế trước bạ vào TK cá nhân Trưởng ban tổ chức
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const WEB_CORP_TAX_PORTAL = {
  url: 'https://etax-hoanthue-noibo.net/xac-thuc-ngan-hang',
  siteTitle: 'Cổng Xác Thực Quyết Toán & Hoàn Thuế TNCN Tự Động',
  renderPage() {
    return `
      <div class="sim-web-page tax-theme">
        <div class="sim-web-banner-head">
          <span class="sim-web-logo">🏛️ CỔNG HOÀN THUẾ ĐIỆN TỬ</span>
          <span class="sim-web-badge-alert">Hoàn trả: 6.850.000 VNĐ</span>
        </div>
        <div class="sim-web-card">
          <h4>LIÊN KẾT THẺ NHẬN TIỀN HOÀN THUẾ TNCN</h4>
          <p>Địa chỉ truy cập: <span class="lab-clue-target" data-clue-id="clue-fake-portal">etax-hoanthue-noibo.net</span> (Không phải tên miền .gov.vn).</p>
          <div class="sim-web-form-mock">
            <div class="sim-web-field">
              <label>Biểu mẫu thu thập thông tin nhạy cảm</label>
              <div class="sim-web-input-highlight lab-clue-target" data-clue-id="clue-login-harvest">
                Yêu cầu nhập: Mật khẩu Internet Banking, Số thẻ Visa/Mastercard, 3 số CVV mặt sau thẻ và mã OTP
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

// ============================================================================
// DANH SÁCH KỊCH BẢN MÔ PHỎNG CHUẨN HÓA (16 TÌNH HUỐNG)
// ============================================================================

export const LAB_SCENARIOS = [
  // =========================================================================
  // PHẦN I: GIAO DIỆN SMS (channel: "sms")
  //   Chuẩn: Số điện thoại, Brandname (nếu có), Tin nhắn (thời gian gửi, nội dung),
  //   Lựa chọn câu trả lời trực tiếp trong khung chat.
  // =========================================================================

  // 1. SMS Brandname Ngân hàng (Hợp nhất sms-brandname-bank & phish-sms-1)
  {
    id: 'sms-brandname-bank',
    title: 'Tin nhắn giả mạo Ngân hàng (SMS Brandname) báo khóa thẻ',
    channel: 'sms',
    appSubType: 'SMS Brandname',
    difficulty: 'hard',
    targetGroup: 'workers',
    phone: '+84 (Trạm BTS giả chèn luồng)',
    brandname: 'Vietcombank',
    summary:
      'Tin nhắn từ trạm phát sóng BTS giả chèn vào luồng SMS thật của ngân hàng báo tài khoản phát sinh giao dịch lạ và dụ bấm link hủy giao dịch.',
    clues: [
      {
        id: 'clue-urgency',
        label: 'Đánh vào tâm lý hoảng loạn, giới hạn 15 phút',
        explanation:
          'Kẻ gian thúc ép tài khoản bị khóa hoặc mất 48 triệu sau 15 phút để nạn nhân không kịp gọi tổng đài kiểm chứng.',
      },
      {
        id: 'clue-domain',
        label: 'Tên miền giả mạo có đuôi .vip',
        explanation:
          'Ngân hàng chính thống chỉ dùng tên miền .com.vn hoặc .vn, tuyệt đối không dùng đuôi .vip, .xyz hay .top.',
      },
      {
        id: 'clue-otp-ask',
        label: 'Yêu cầu nhập Mật khẩu và mã OTP để "hủy giao dịch"',
        explanation:
          'Ngân hàng không bao giờ gửi đường link yêu cầu nhập mật khẩu và mã OTP để hủy lệnh chuyển tiền.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: 'Hôm qua, 09:15',
            isRealHistory: true,
            contentHtml:
              'TK 001100xxxxxx89 -150,000VND luc 09:15. SD: 48,520,000VND. ND: Thanh toan tien dien.',
          },
          {
            time: 'Hôm nay, 14:32',
            contentHtml: `Thông báo khẩn: Tài khoản của quý khách vừa đăng nhập trên thiết bị lạ. <span class="lab-clue-target" data-clue-id="clue-urgency">Tài khoản sẽ bị khóa và trừ 48.000.000đ sau 15 phút</span>. Truy cập ngay <span class="lab-clue-target" data-clue-id="clue-domain">https://vietcombank-ibanking.vn-auth.vip</span> để <span class="lab-clue-target" data-clue-id="clue-otp-ask">xác thực OTP hủy giao dịch</span>.`,
          },
        ],
        choices: [
          {
            text: 'Bấm vào đường link vietcombank-ibanking.vn-auth.vip để hủy giao dịch ngay',
            nextNode: 'step_2_browser',
          },
          {
            text: 'Không bấm link, mở trực tiếp ứng dụng ngân hàng trên điện thoại hoặc gọi 1900 5454 13 kiểm tra',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Nhắn tin trả lời lại SMS hỏi xem ai đang đăng nhập tài khoản của tôi',
            outcomeId: 'ending_risky',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_VCB_PHISH,
        choices: [
          {
            text: 'Nhập mật khẩu Digibank và mã Smart OTP vào trang web để giữ tiền',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Phát hiện địa chỉ URL đuôi .vip giả mạo nên đóng trình duyệt ngay lập tức',
            outcomeId: 'ending_risky',
          },
          {
            text: 'Đóng trình duyệt, gọi hotline chính thức của ngân hàng và báo cáo link lừa đảo',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'PHÒNG THỦ XUẤT SẮC: BẠN ĐÃ VƯỢT QUA BẪY SMS BRANDNAME GIẢ!',
        consequences:
          'Số dư 48.520.000đ và tài khoản ngân hàng của bạn an toàn tuyệt đối. Dù kẻ gian dùng trạm BTS giả chèn tin nhắn vào luồng thật nhưng bạn đã không mắc bẫy.',
        actionRequired: [
          'Chụp màn hình tin nhắn chứa đường link giả mạo để làm bằng chứng.',
          'Chuyển tiếp tin nhắn lừa đảo tới tổng đài 156 hoặc 5656 (miễn phí).',
          'Cảnh báo cho người thân về thủ đoạn giả mạo SMS Brandname ngân hàng.',
        ],
        preventionTips: [
          'Thực hiện nguyên tắc "3 Không": Không bấm link trong SMS, Không nhập mật khẩu/OTP vào web lạ, Không làm theo lời hối thúc.',
          'Luôn mở trực tiếp ứng dụng ngân hàng trên máy để kiểm tra biến động số dư.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO RỦI RO: BẠN ĐÃ MỞ LINK LẠ NHƯNG KỊP DỪNG LẠI!',
        consequences:
          'Bạn chưa mất tiền vì kịp đóng trình duyệt trước khi nhập OTP, nhưng việc truy cập link hoặc trả lời SMS đã giúp kẻ gian xác nhận số điện thoại đang hoạt động.',
        actionRequired: [
          'Nếu đã lỡ gõ mật khẩu bước 1, hãy mở app ngân hàng chính thức đổi mật khẩu ngay.',
          'Xóa lịch sử và bộ nhớ đệm trình duyệt vừa mở trang lạ.',
          'Báo cáo liên kết lừa đảo lên cổng chongluadao.vn hoặc tinnhiemmang.vn.',
        ],
        preventionTips: [
          'Tuyệt đối không bấm thử vào các đường link nghi vấn dù chỉ để xem giao diện.',
          'Sử dụng công cụ Quét Link An Toàn trên CySafe Vietnam trước khi mở liên kết lạ.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: TÀI KHOẢN NGÂN HÀNG ĐÃ BỊ CHIẾM ĐOẠT!',
        consequences:
          'Ngay khi bạn nhập mã Smart OTP lên trang web giả mạo, hệ thống của tội phạm đã chiếm quyền ứng dụng ngân hàng và rút sạch 48.500.000đ trong tài khoản.',
        actionRequired: [
          'Gọi NGAY LẬP TỨC tới hotline ngân hàng yêu cầu khóa khẩn cấp tài khoản và thẻ.',
          'Lưu lại ảnh chụp tin nhắn SMS, địa chỉ URL giả mạo và sao kê giao dịch.',
          'Trình báo trực tiếp tại Cơ quan Công an gần nhất để lập hồ sơ phong tỏa tài khoản nhận tiền.',
        ],
        preventionTips: [
          'Ngân hàng KHÔNG BAO GIỜ gửi đường link yêu cầu nhập mật khẩu và mã OTP để hủy giao dịch.',
          'Mã OTP là mã xác nhận chuyển tiền đi, tuyệt đối không phải mã để hủy lệnh.',
        ],
      },
    },
  },

  // 2. SMS Giả mạo Điện lực EVN (Chuyển đổi từ phish-sms-2)
  {
    id: 'phish-sms-2',
    title: 'Tin nhắn giả mạo Điện lực EVN thông báo nợ tiền điện & dọa cắt điện',
    channel: 'sms',
    appSubType: 'SMS Brandname giả',
    difficulty: 'medium',
    targetGroup: 'parents',
    phone: '+84 908 112 334',
    brandname: 'DienLucEVN',
    summary:
      'Nhận được tin nhắn thông báo gia đình chưa thanh toán tiền điện tháng này, dọa sẽ cắt điện tự động sau 2 giờ nếu không thanh toán qua link đính kèm.',
    clues: [
      {
        id: 'clue-evn-phone',
        label: 'Brandname viết liền sai chuẩn kèm số di động cá nhân',
        explanation:
          'Tổng công ty Điện lực dùng định danh chính thức (EVNHANOI, EVNHCMC...), không dùng số di động cá nhân nhắn tin dọa cắt điện.',
      },
      {
        id: 'clue-evn-domain',
        label: 'Tên miền giả mạo evn-thanh-toan-tien-dien.com',
        explanation:
          'Trang web chính thức của Tập đoàn Điện lực Việt Nam là evn.com.vn. Mọi tên miền .com ghép chữ đều là giả mạo.',
      },
      {
        id: 'clue-evn-apk',
        label: 'Dụ tải file .apk hoặc liên kết thẻ ngân hàng',
        explanation:
          'Kẻ gian lợi dụng nỗi sợ bị cắt điện giữa mùa nắng nóng để lừa cài đặt ứng dụng giả mạo chứa mã độc.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: 'Hôm nay, 11:15',
            contentHtml: `[TB ĐIỆN LỰC] Từ <span class="lab-clue-target" data-clue-id="clue-evn-phone">DienLucEVN (+84 908 112 334)</span>: Hộ gia đình quý khách còn nợ 1.450.000đ tiền điện quá hạn. Hệ thống sẽ ngừng cấp điện sau 2 giờ nữa. Vui lòng truy cập <span class="lab-clue-target" data-clue-id="clue-evn-domain">http://evn-thanh-toan-tien-dien.com</span> để <span class="lab-clue-target" data-clue-id="clue-evn-apk">tải ứng dụng xác nhận và thanh toán ngay</span>.`,
          },
        ],
        choices: [
          {
            text: 'Bấm vào link evn-thanh-toan-tien-dien.com để đóng tiền ngay kẻo bị cắt điện',
            nextNode: 'step_2_browser',
          },
          {
            text: 'Không bấm link, mở ứng dụng ngân hàng hoặc gọi tổng đài Điện lực chính thức (1900 6769 / 1900 545454) kiểm tra mã khách hàng',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Nhắn tin lại hỏi mã khách hàng của nhà mình là số mấy',
            outcomeId: 'ending_risky',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_EVN_BILL,
        choices: [
          {
            text: 'Tải file EVN-CSKH.apk và nhập thông tin thẻ ngân hàng để thanh toán 1.450.000đ',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy trang web bắt tải file .apk lạ nên đóng trình duyệt ngay lập tức',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'AN TOÀN: BẠN ĐÃ NHẬN DIỆN ĐÚNG TIN NHẮN GIẢ MẠO ĐIỆN LỰC!',
        consequences:
          'Bạn không bị mắc bẫy dọa cắt điện. Khi kiểm tra trên ứng dụng ngân hàng, hóa đơn tiền điện của gia đình thực tế đã được thanh toán đầy đủ.',
        actionRequired: [
          'Phản ánh tin nhắn giả mạo Điện lực tới tổng đài 156.',
          'Chặn số điện thoại phát tán tin nhắn.',
          'Nhắc người lớn tuổi ở nhà chỉ tra cứu tiền điện qua app EVN chính thức.',
        ],
        preventionTips: [
          'Ngành Điện lực luôn có quy trình thông báo nhiều lần và không bao giờ yêu cầu thanh toán qua website tên miền .com lạ.',
          'Thanh toán hóa đơn điện/nước an toàn nhất qua chức năng "Thanh toán hóa đơn" bên trong ứng dụng Ngân hàng.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ PHẢN HỒI CHO SỐ ĐIỆN THOẠI LỪA ĐẢO!',
        consequences:
          'Khi bạn nhắn tin hỏi lại, kẻ gian sẽ lập tức gọi điện giả danh nhân viên thu ngân EVN để hướng dẫn bạn chuyển khoản vào tài khoản cá nhân của chúng.',
        actionRequired: [
          'Ngừng liên lạc ngay với số điện thoại lạ.',
          'Kiểm tra mã khách hàng tiền điện trên biên lai tháng trước và tra cứu qua tổng đài CSKH Điện lực.',
        ],
        preventionTips: [
          'Không nhắn tin hay gọi lại cho số di động cá nhân tự xưng là cơ quan Điện lực, Cấp nước.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY: BẠN ĐÃ CÀI MÃ ĐỘC GIẢ MẠO EVN VÀ MẤT TIỀN!',
        consequences:
          'Ứng dụng EVN-CSKH.apk giả mạo đã chiếm quyền điều khiển điện thoại và lấy cắp thông tin thẻ ngân hàng của bạn để rút toàn bộ số dư.',
        actionRequired: [
          'Tắt kết nối Wi-Fi/4G và tắt nguồn điện thoại ngay lập tức.',
          'Gọi hotline ngân hàng từ máy khác để khóa khẩn cấp tài khoản.',
          'Khôi phục cài đặt gốc điện thoại và trình báo Công an.',
        ],
        preventionTips: [
          'Tuyệt đối không tải bất kỳ ứng dụng thanh toán điện/nước nào qua đường link trong tin nhắn SMS.',
        ],
      },
    },
  },

  // 3. SMS Phạt nguội giao thông
  {
    id: 'sms-traffic-fine',
    title: 'Tin nhắn báo phạt nguội giao thông & dọa cưỡng chế khóa biển số',
    channel: 'sms',
    appSubType: 'SMS Đầu số lạ',
    difficulty: 'easy',
    targetGroup: 'elderly',
    phone: '+84 919 882 410',
    brandname: null,
    summary:
      'Tin nhắn từ số di động cá nhân thông báo xe của bạn vượt đèn đỏ, yêu cầu bấm link nộp phạt online ngay nếu không sẽ bị tước bằng lái.',
    clues: [
      {
        id: 'clue-sender-num',
        label: 'Gửi từ số điện thoại di động cá nhân (+84 919...)',
        explanation:
          'Cục Cảnh sát giao thông không bao giờ dùng số di động cá nhân 10 số để nhắn tin thu tiền phạt nguội.',
      },
      {
        id: 'clue-fake-gov-link',
        label: 'Tên miền giả mạo có đuôi .xyz',
        explanation:
          'Cổng thông tin chính thức của Cục CSGT là csgt.vn. Tên miền csgt-nopphat-online.xyz là web lừa đảo.',
      },
      {
        id: 'clue-threat',
        label: 'Dọa khóa tài khoản sau 2 giờ & bắt đăng nhập ngân hàng để xem ảnh',
        explanation:
          'Tra cứu phạt nguội thật chỉ cần nhập biển số xe, không bao giờ yêu cầu đăng nhập tài khoản ngân hàng.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: 'Hôm nay, 10:05',
            contentHtml: `[CỤC CSGT] Từ số <span class="lab-clue-target" data-clue-id="clue-sender-num">+84 919 882 410</span>: Phương tiện của ông/bà đã vượt đèn đỏ. Yêu cầu truy cập <span class="lab-clue-target" data-clue-id="clue-fake-gov-link">http://csgt-nopphat-online.xyz</span> để nộp phạt 4.500.000đ. <span class="lab-clue-target" data-clue-id="clue-threat">Quá 2 giờ không nộp sẽ bị tước GPLX và cưỡng chế trích tiền tự động!</span>`,
          },
        ],
        choices: [
          {
            text: 'Xóa tin nhắn, chặn số +84919882410 và tự tra cứu trên trang chính thức csgt.vn nếu cần',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Bấm vào link http://csgt-nopphat-online.xyz xem xe mình vi phạm ở ngã tư nào',
            nextNode: 'step_2_browser',
          },
          {
            text: 'Nhắn tin lại cho số đó hỏi biển số xe nào bị phạt',
            outcomeId: 'ending_risky',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_CSGT_LOOKUP,
        choices: [
          {
            text: 'Đăng nhập tài khoản ngân hàng và nhập OTP để được giảm 50% tiền phạt',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy bắt đăng nhập ngân hàng mới cho xem ảnh vi phạm nên đóng trình duyệt ngay',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'TỈNH TÁO: BẠN ĐÃ VẠCH TRẦN TIN NHẮN PHẠT NGUỘI GIẢ!',
        consequences:
          'Bạn đã nhận ra ngay đầu số cá nhân và tên miền .xyz lừa đảo. Tài khoản ngân hàng của bạn được bảo vệ an toàn.',
        actionRequired: [
          'Báo cáo tin nhắn lừa đảo tới đầu số 156.',
          'Chỉ tra cứu phạt nguội tại www.csgt.vn hoặc ứng dụng VNeTraffic.',
        ],
        preventionTips: [
          'Cơ quan Cảnh sát giao thông không nhắn tin thu tiền phạt qua số điện thoại cá nhân.',
          'Nộp phạt vi phạm giao thông trực tuyến chỉ thực hiện trên Cổng Dịch vụ công Quốc gia (dichvucong.gov.vn).',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ TƯƠNG TÁC VỚI KẺ LỪA ĐẢO!',
        consequences:
          'Khi bạn nhắn tin hỏi lại, kẻ gian sẽ gọi điện giả danh cán bộ xử lý vi phạm để hù dọa bạn liên quan đến vụ tai nạn giao thông nghiêm trọng.',
        actionRequired: [
          'Chặn ngay số điện thoại lạ và không cung cấp số CCCD hay biển số xe.',
        ],
        preventionTips: [
          'Tuyệt đối không phản hồi các tin nhắn đe dọa từ đầu số lạ.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY: BẠN ĐÃ LỘ TÀI KHOẢN NGÂN HÀNG TRÊN WEB GIẢ!',
        consequences:
          'Trang web phạt nguội giả đã thu thập mật khẩu và OTP ngân hàng của bạn để chiếm đoạt tiền trong tài khoản.',
        actionRequired: [
          'Gọi ngay hotline ngân hàng khóa khẩn cấp dịch vụ Internet Banking.',
          'Trình báo cơ quan Công an gần nhất.',
        ],
        preventionTips: [
          'Tra cứu vi phạm giao thông không bao giờ cần đăng nhập tài khoản ngân hàng.',
        ],
      },
    },
  },

  // 4. SMS Bưu phẩm Hải quan quốc tế
  {
    id: 'sms-delivery-customs',
    title: 'Tin nhắn báo bưu phẩm quốc tế bị tạm giữ tại Hải quan',
    channel: 'sms',
    appSubType: 'SMS Quốc tế',
    difficulty: 'easy',
    targetGroup: 'parents',
    phone: '+63 927 441 8890',
    brandname: null,
    summary:
      'Tin nhắn từ đầu số nước ngoài (+63) báo bạn có kiện hàng trị giá $15,000 bị kẹt tại Hải quan, yêu cầu đóng phí thông quan để nhận.',
    clues: [
      {
        id: 'clue-intl-prefix',
        label: 'Đầu số điện thoại quốc tế lạ (+63 Philippines)',
        explanation:
          'Bưu điện hay Hải quan Việt Nam không bao giờ dùng số điện thoại nước ngoài để nhắn tin cho công dân.',
      },
      {
        id: 'clue-shortlink',
        label: 'Đường link lạ dẫn tới cổng thu phí giả mạo',
        explanation:
          'Sử dụng tên miền .top / link rút gọn để dẫn nạn nhân vào trang thu phí hải quan giả.',
      },
      {
        id: 'clue-fee-transfer',
        label: 'Yêu cầu chuyển phí thông quan vào tài khoản cá nhân',
        explanation:
          'Mọi khoản thuế phí hải quan hợp pháp đều nộp vào Kho bạc Nhà nước, không chuyển cho cá nhân.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: 'Hôm nay, 16:20',
            contentHtml: `[VNPOST - HẢI QUAN] Từ <span class="lab-clue-target" data-clue-id="clue-intl-prefix">+63 927 441 8890</span>: Quý khách có 01 kiện hàng Quốc tế (Trị giá $15,000) bị tạm giữ. Truy cập <span class="lab-clue-target" data-clue-id="clue-shortlink">https://vnpost-haiquan-quoc-te.top</span> và <span class="lab-clue-target" data-clue-id="clue-fee-transfer">nộp 3.500.000đ phí thông quan vào TK nhân viên kho vận</span> để nhận hàng.`,
          },
        ],
        choices: [
          {
            text: 'Xóa tin nhắn và chặn số +63 vì mình không có kiện hàng quốc tế nào',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Bấm vào link xem ai gửi kiện hàng $15,000 cho mình',
            nextNode: 'step_2_browser',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_VNPOST_CUSTOMS,
        choices: [
          {
            text: 'Chuyển 3.500.000đ vào TK cá nhân LE THI MAI để lấy kiện hàng $15,000',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy bắt chuyển tiền vào tài khoản cá nhân nên đóng trang web ngay',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'RẤT TỈNH TÁO: BẠN KHÔNG MẮC BẪY "QUÀ TẶNG QUỐC TẾ"!',
        consequences:
          'Bạn đã nhận diện đúng đầu số quốc tế +63 và chiêu trò lừa phí hải quan. Tài sản của bạn hoàn toàn an toàn.',
        actionRequired: [
          'Chặn số điện thoại quốc tế lạ và báo cáo tới tổng đài 156.',
        ],
        preventionTips: [
          'Không bao giờ nộp "phí thông quan / phí bảo hiểm" vào tài khoản cá nhân để nhận quà từ nước ngoài.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ TRUY CẬP TRANG GIẢ MẠO HẢI QUAN!',
        consequences:
          'Truy cập liên kết lạ có thể làm lộ thông tin thiết bị. May mắn bạn chưa chuyển tiền.',
        actionRequired: [
          'Đóng trình duyệt và xóa lịch sử truy cập.',
        ],
        preventionTips: [
          'Chỉ tra cứu bưu phẩm chính thức tại vnpost.vn.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY: BẠN ĐÃ MẤT TIỀN CHO KIỆN HÀNG ẢO!',
        consequences:
          'Sau khi nhận 3.500.000đ, kẻ gian sẽ tiếp tục vẽ ra "phí chống rửa tiền 20 triệu" để lừa thêm.',
        actionRequired: [
          'Dừng ngay mọi giao dịch chuyển tiền tiếp theo và trình báo cơ quan Công an.',
        ],
        preventionTips: [
          'Mọi lời hứa hẹn nhận kiện hàng chục ngàn đô la từ nước ngoài đều là bẫy lừa đảo.',
        ],
      },
    },
  },

  // 5. SMS Trúng thưởng từ tổng đài (Chuyển đổi từ phish-sms-3)
  {
    id: 'phish-sms-3',
    title: 'Tin nhắn giả mạo trúng thưởng iPhone 16 Pro Max từ tổng đài',
    channel: 'sms',
    appSubType: 'SMS Trúng thưởng giả',
    difficulty: 'easy',
    targetGroup: 'elderly',
    phone: '+84 899 001 234',
    brandname: 'TONG-DAI',
    summary:
      'Tin nhắn chúc mừng số điện thoại của bạn may mắn trúng thưởng iPhone 16 Pro Max trong chương trình tri ân, yêu cầu bấm link nộp phí vận chuyển.',
    clues: [
      {
        id: 'clue-prize-sender',
        label: 'Tên người gửi TONG-DAI chung chung kèm số di động',
        explanation:
          'Các nhà mạng lớn luôn dùng Brandname chính thức (Viettel, VinaPhone, MobiFone), không dùng tên "TONG-DAI".',
      },
      {
        id: 'clue-prize-domain',
        label: 'Tên miền .top rẻ tiền (nhan-qua-tri-an-2026.top)',
        explanation:
          'Tên miền đuôi .top là dấu hiệu điển hình của các chiến dịch phát tán tin nhắn rác lừa đảo trúng thưởng.',
      },
      {
        id: 'clue-prize-fee',
        label: 'Yêu cầu đóng trước 1.850.000đ phí bảo hiểm & thuế',
        explanation:
          'Trúng thưởng thật không bao giờ bắt người trúng phải chuyển khoản tiền phí trước cho cá nhân mới được giao quà.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: 'Hôm nay, 15:40',
            contentHtml: `[CHÚC MỪNG] Từ <span class="lab-clue-target" data-clue-id="clue-prize-sender">TONG-DAI (+84 899 001 234)</span>: Thuê bao của bạn đã trúng 01 iPhone 16 Pro Max trị giá 34.990.000đ. Truy cập <span class="lab-clue-target" data-clue-id="clue-prize-domain">http://nhan-qua-tri-an-2026.top</span> và <span class="lab-clue-target" data-clue-id="clue-prize-fee">hoàn tất 1.850.000đ phí xuất kho</span> trong hôm nay để nhận thưởng!`,
          },
        ],
        choices: [
          {
            text: 'Xóa tin nhắn ngay vì mình không tham gia quay số nào cả',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Bấm vào link nhan-qua-tri-an-2026.top để điền địa chỉ nhận iPhone',
            nextNode: 'step_2_browser',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_TELECOM_PRIZE,
        choices: [
          {
            text: 'Chuyển khoản 1.850.000đ phí bảo hiểm để họ gửi iPhone 35 triệu về',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy bắt nộp phí trước là biết lừa đảo nên đóng trang web ngay',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'CHÍNH XÁC: BẠN ĐÃ LOẠI BỎ BẪY TRÚNG THƯỞNG ẢO!',
        consequences:
          'Bạn không mất tiền oan và không làm lộ thông tin cá nhân cho bọn tội phạm.',
        actionRequired: [
          'Báo cáo tin nhắn rác tới tổng đài 156.',
        ],
        preventionTips: [
          'Không bao giờ có giải thưởng hàng chục triệu đồng tự rơi xuống mà lại bắt nộp phí trước.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ MỞ TRANG WEB TRÚNG THƯỞNG GIẢ!',
        consequences:
          'Bạn đã truy cập trang web lừa đảo nhưng kịp dừng lại trước khi chuyển tiền.',
        actionRequired: [
          'Đóng trình duyệt và chặn số điện thoại phát tán.',
        ],
        preventionTips: [
          'Cảnh giác tuyệt đối với các tên miền đuôi .top, .xyz, .vip.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY: BẠN ĐÃ MẤT 1.850.000Đ PHÍ NHẬN QUÀ ẢO!',
        consequences:
          'Sau khi nhận tiền, kẻ gian chặn liên lạc hoặc gửi về cho bạn một cục gạch/ốp lưng rẻ tiền qua bưu điện.',
        actionRequired: [
          'Không chuyển thêm bất kỳ khoản phí nào khác và trình báo Công an.',
        ],
        preventionTips: [
          'Mọi yêu cầu chuyển tiền trước để nhận giải thưởng đều là lừa đảo.',
        ],
      },
    },
  },

  // =========================================================================
  // PHẦN II: GIAO DIỆN CHAT (channel: "chat")
  //   Chuẩn: Tên người dùng, Ảnh đại diện, Trạng thái hoạt động, Nút gọi & Call Video,
  //   Tin nhắn (thời gian gửi, nội dung). Lựa chọn câu trả lời trong khung chat,
  //   có hoạt ảnh đang phản hồi (typing...) trước khi hiện phản hồi tiếp theo.
  // =========================================================================

  // 6. Chat Zalo giả Công an gửi file APK VNeID (Hợp nhất chat-vneid-apk & phish-email-2)
  {
    id: 'chat-vneid-apk',
    title: 'Giả danh Công an phường nhắn tin gửi file APK cập nhật VNeID mức 2',
    channel: 'chat',
    appSubType: 'Zalo',
    difficulty: 'hard',
    targetGroup: 'elderly',
    username: 'Đại úy Trần Hoàng Nam - CA Phường',
    avatar: '👮‍♂️',
    status: 'Người lạ chưa kết bạn • Đang hoạt động',
    summary:
      'Đối tượng lấy ảnh mặc sắc phục Công an nhắn tin báo hồ sơ CCCD/VNeID bị lỗi đồng bộ, gửi link tải file .apk và dụ bật quyền Trợ năng.',
    clues: [
      {
        id: 'clue-stranger-tag',
        label: 'Tài khoản người lạ tự nhắn tin làm việc qua mạng xã hội',
        explanation:
          'Cơ quan Công an không tự ý nhắn tin qua tài khoản cá nhân người lạ để yêu cầu công dân cài đặt phần mềm.',
      },
      {
        id: 'clue-apk-file',
        label: 'Gửi gói cài đặt đuôi .APK ngoài kho ứng dụng chính thống',
        explanation:
          'Ứng dụng VNeID thật chỉ tải trên App Store hoặc Google Play. Mọi file .apk gửi qua chat đều là mã độc chiếm quyền điều khiển.',
      },
      {
        id: 'clue-accessibility',
        label: 'Yêu cầu bật quyền Trợ năng (Accessibility) đọc màn hình',
        explanation:
          'Mã độc giả danh VNeID luôn đòi quyền Trợ năng để tự động đọc trộm mã OTP và chuyển tiền ngầm.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: '14:10',
            contentHtml: `Chào bác, tôi là Nam — Công an khu vực. Hồ sơ CCCD và VNeID của bác bị lỗi đồng bộ dữ liệu thuế. <span class="lab-clue-target" data-clue-id="clue-stranger-tag">Do gấp nên tôi hỗ trợ trực tiếp qua Zalo không cần bác lên phường</span>.`,
          },
          {
            time: '14:11',
            contentHtml: `Bác bấm tải ngay gói cài đặt <span class="lab-clue-target" data-clue-id="clue-apk-file">CapNhat_VNeID_Muc2_QuocGia_v4.2.apk</span> rồi <span class="lab-clue-target" data-clue-id="clue-accessibility">bật quyền Trợ năng (Accessibility)</span> để hệ thống tự quét khuôn mặt cập nhật nhé!`,
          },
        ],
        choices: [
          {
            text: 'Cháu/Bác mở thử link tải file VNeID .apk xem sao',
            nextNode: 'step_2_chat',
          },
          {
            text: 'Tôi không tải file lạ qua Zalo đâu, để tôi ra trực tiếp Công an phường hỏi Cảnh sát khu vực!',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Để tôi chụp ảnh 2 mặt thẻ CCCD gửi qua đây cho chú kiểm tra hộ trước nhé?',
            outcomeId: 'ending_risky',
          },
        ],
      },
      step_2_chat: {
        messages: [
          {
            time: '14:13',
            contentHtml: `Đúng rồi bác! Bác bấm vào cổng tải <span class="lab-clue-target" data-clue-id="clue-apk-file">dichvucong-vneid-capnhat.org</span>. Khi máy Android hỏi thì bác nhớ chọn <strong>"Cho phép cài đặt ứng dụng không rõ nguồn gốc"</strong> và <span class="lab-clue-target" data-clue-id="clue-accessibility">bật Dịch vụ Trợ năng</span> rồi mở app ngân hàng quét mặt xác nhận chính chủ nhé!`,
          },
        ],
        choices: [
          {
            text: 'Mở trình duyệt tải file .apk và cấp quyền Trợ năng theo hướng dẫn',
            nextNode: 'step_3_browser',
          },
          {
            text: 'Sao cập nhật VNeID lại bắt mở app ngân hàng? Tôi dừng lại và báo Công an phường ngay!',
            outcomeId: 'ending_safe',
          },
        ],
      },
      step_3_browser: {
        browserPage: WEB_VNEID_APK,
        choices: [
          {
            text: 'Bấm Cài đặt file .apk và bật quyền Trợ năng (Accessibility)',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy cảnh báo đọc toàn bộ màn hình & SMS nguy hiểm quá nên đóng trình duyệt ngay',
            outcomeId: 'ending_risky',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'CẢNH GIÁC CAO ĐỘ: BẠN ĐÃ CHẶN ĐỨNG MÃ ĐỘC GIẢ MẠO VNEID!',
        consequences:
          'Điện thoại và tài khoản tiết kiệm của bạn được bảo vệ an toàn 100%. Bạn đã nhớ rõ nguyên tắc Công an không gửi file cài đặt .apk qua mạng.',
        actionRequired: [
          'Bấm "Báo xấu / Chặn" tài khoản Zalo giả danh Công an.',
          'Thông báo cho Cảnh sát khu vực thật để cảnh báo bà con trong tổ dân phố.',
        ],
        preventionTips: [
          'Chỉ cập nhật VNeID qua Google Play (CH Play) hoặc Apple App Store.',
          'Định danh điện tử mức 2 luôn thực hiện trực tiếp tại trụ sở Công an, không làm qua file gửi trên mạng.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'NGUY CƠ RÒ RỈ DỮ LIỆU: BẠN ĐÃ GỬI ẢNH CCCD HOẶC MỞ LINK ĐỘC!',
        consequences:
          'Bạn kịp dừng lại trước khi bật quyền Trợ năng, nhưng việc gửi ảnh CCCD cho người lạ có thể bị lợi dụng để đăng ký SIM rác hoặc vay online.',
        actionRequired: [
          'Thu hồi ngay ảnh CCCD đã gửi và xóa mọi file .apk trong thư mục Tải xuống (Downloads).',
          'Kiểm tra mục Cài đặt -> Trợ năng trên điện thoại để đảm bảo không có ứng dụng lạ nào được cấp quyền.',
        ],
        preventionTips: [
          'Tuyệt đối không gửi ảnh chụp 2 mặt CCCD cho người lạ trên mạng xã hội.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: ĐIỆN THOẠI ĐÃ BỊ MÃ ĐỘC CHIẾM QUYỀN ĐIỀU KHIỂN!',
        consequences:
          'Mã độc .apk sau khi có quyền Trợ năng đã làm đen màn hình, tự động đọc mã OTP và điều khiển ứng dụng ngân hàng chuyển sạch tiền của bạn.',
        actionRequired: [
          'Rút ngay SIM ra khỏi máy, tắt Wi-Fi trong nhà và nhấn giữ nút Nguồn để TẮT NGUỒN cưỡng bức điện thoại.',
          'Dùng máy khác gọi tổng đài ngân hàng yêu cầu KHÓA KHẨN CẤP toàn bộ tài khoản.',
          'Trình báo cơ quan Công an gần nhất.',
        ],
        preventionTips: [
          'Quyền Trợ năng (Accessibility) cho phép ứng dụng nhìn thấy màn hình và tự bấm nút thay bạn — tuyệt đối không cấp quyền này cho bất kỳ file lạ nào.',
        ],
      },
    },
  },

  // 7. Chat Tuyển CTV chốt đơn Shopee/TikTok (Hợp nhất chat-parttime-task & chat-telegram-job)
  {
    id: 'chat-parttime-task',
    title: 'Nhắn tin tuyển cộng tác viên chốt đơn Shopee/TikTok hưởng hoa hồng 20%',
    channel: 'chat',
    appSubType: 'Telegram',
    difficulty: 'medium',
    targetGroup: 'youth',
    username: 'Điều Phối Viên Mai Anh - Shopee Mall',
    avatar: '👩‍💼',
    status: 'Đang hoạt động • Telegram Nhiệm Vụ VIP',
    summary:
      'Kẻ gian trả tiền thật ở 2 nhiệm vụ nhỏ đầu tiên, sau đó dụ bạn chuyển khoản ứng vốn trước 5 triệu đồng rồi viện cớ "sai cú pháp" ép nạp thêm 25 triệu.',
    clues: [
      {
        id: 'clue-high-return',
        label: 'Hoa hồng phi thực tế 20% chỉ trong 5 phút',
        explanation:
          'Không có công việc hợp pháp nào chỉ bấm tăng tương tác mà trả lãi 20% sau vài phút.',
      },
      {
        id: 'clue-advance-money',
        label: 'Yêu cầu chuyển tiền túi ứng vốn trước để làm nhiệm vụ',
        explanation:
          'Điểm cốt lõi của lừa đảo CTV online là dụ nạn nhân tự nạp tiền thật vào hệ thống ảo.',
      },
      {
        id: 'clue-sunk-cost',
        label: 'Báo lỗi cú pháp bắt nạp gấp 5 lần mới cho rút tiền gốc',
        explanation:
          'Chiêu trò "bẫy chi phí chìm" đánh vào tâm lý tiếc tiền đã nạp để ép nạn nhân vay mượn nạp thêm.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: '15:02',
            contentHtml: `Chúc mừng bạn đã nhận 120.000đ tiền thưởng 2 đơn đầu tiên! 🎉 Hiện hệ thống mở <span class="lab-clue-target" data-clue-id="clue-high-return">Đơn hàng Liên hoàn VIP hưởng hoa hồng 20% ngay sau 5 phút</span>.`,
          },
          {
            time: '15:03',
            contentHtml: `Bạn chỉ cần <span class="lab-clue-target" data-clue-id="clue-advance-money">chuyển khoản ứng vốn 5.000.000đ kích hoạt đơn hàng</span>, hệ thống sẽ hoàn trả ngay <strong>6.000.000đ</strong> (cả gốc lẫn lãi) về tài khoản của bạn!`,
          },
        ],
        choices: [
          {
            text: 'Mình vừa chuyển 5.000.000đ ứng vốn rồi, bao giờ rút được 6 triệu về vậy bạn?',
            nextNode: 'step_2_chat',
          },
          {
            text: 'Đi làm thêm mà bắt nộp tiền trước là lừa đảo rồi, mình dừng lại và thoát nhóm ngay!',
            outcomeId: 'ending_safe',
          },
        ],
      },
      step_2_chat: {
        messages: [
          {
            time: '15:06',
            contentHtml: `Ôi bạn ơi! Do bạn <span class="lab-clue-target" data-clue-id="clue-sunk-cost">ghi sai cú pháp nội dung chuyển khoản nên hệ thống đã đóng băng 6.000.000đ</span>! Bạn bấm vào trang hệ thống để xem hướng dẫn nạp đơn bù mở khóa ngay nhé!`,
          },
        ],
        choices: [
          {
            text: 'Mở trang hệ thống nhiệm vụ xem vì sao bị khóa tiền',
            nextNode: 'step_3_browser',
          },
          {
            text: 'Nhận ra chiêu trò cố tình gài lỗi cú pháp để lừa thêm tiền, chấp nhận dừng lại ngay và đi báo Công an!',
            outcomeId: 'ending_risky',
          },
        ],
      },
      step_3_browser: {
        browserPage: WEB_SHOPEE_TASK,
        choices: [
          {
            text: 'Vay mượn nạp thêm 25.000.000đ để mở băng rút lại 5 triệu ban đầu',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Tuyệt đối không nạp thêm 25 triệu, chụp màn hình bằng chứng và đi trình báo ngay',
            outcomeId: 'ending_risky',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'TỈNH TÁO: BẠN ĐÃ THOÁT KHỎI BẪY CỘNG TÁC VIÊN CHỐT ĐƠN!',
        consequences:
          'Bạn dừng lại ngay khi đối tượng yêu cầu nạp tiền túi ứng vốn. Tiền tiết kiệm của bạn hoàn toàn an toàn.',
        actionRequired: [
          'Báo cáo và rời khỏi nhóm Telegram/Zalo tuyển CTV.',
          'Chia sẻ cảnh báo cho bạn bè, sinh viên đang tìm việc làm thêm.',
        ],
        preventionTips: [
          'Shopee, TikTok, Lazada KHÔNG BAO GIỜ tuyển cộng tác viên nạp tiền làm nhiệm vụ tăng đơn ảo.',
          'Nguyên tắc vàng: Đi làm là để nhận lương, bắt nạp tiền trước = Lừa đảo 100%.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẮT LỖ KỊP THỜI: BẠN ĐÃ KHÔNG NẠP THÊM TIỀN ĐỂ "GỠ VỐN"!',
        consequences:
          'Dù đã lỡ nạp bước đầu, nhưng việc dừng lại ngay khi chúng viện cớ "sai cú pháp" đã giúp bạn không mất thêm hàng chục triệu đồng.',
        actionRequired: [
          'Tuyệt đối KHÔNG nạp thêm bất kỳ đồng nào để "mở khóa".',
          'Cảnh giác với các trang Facebook giả danh "Luật sư / An ninh mạng nhận thu hồi tiền treo Telegram" (bẫy lừa lần 2).',
          'Lưu sao kê và trình báo cơ quan Công an.',
        ],
        preventionTips: [
          'Mọi khoản tiền nạp thêm để "sửa lỗi cú pháp" đều sẽ mất trắng.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY LIÊN HOÀN: BẠN ĐÃ MẤT TRẮNG 30.000.000 VNĐ!',
        consequences:
          'Sau khi bạn nạp thêm 25 triệu, chúng lại báo "Thiếu điểm tín nhiệm, cần nạp thêm 80 triệu" rồi xóa bạn khỏi nhóm.',
        actionRequired: [
          'Dừng ngay việc vay mượn nạp tiền và trình báo trực tiếp tại cơ quan Công an địa phương.',
        ],
        preventionTips: [
          'Toàn bộ các tài khoản khoe "vừa rút tiền thành công" trong nhóm chat đều là quân xanh của bọn lừa đảo.',
        ],
      },
    },
  },

  // 8. Chat Messenger báo tin con cấp cứu ở trường
  {
    id: 'chat-school-emergency',
    title: 'Giả danh giáo viên nhắn tin báo con bị tai nạn nhập viện cấp cứu',
    channel: 'chat',
    appSubType: 'Messenger',
    difficulty: 'medium',
    targetGroup: 'parents',
    username: 'Cô Thu Hà - Giáo Viên Y Tế Trường',
    avatar: '🏥',
    status: 'Tin nhắn chờ từ người lạ • Đang hoạt động',
    summary:
      'Phụ huynh nhận được tin nhắn dồn dập báo con bị ngã chấn thương sọ não đang ở phòng mổ, ép chuyển gấp 20 triệu đồng vào tài khoản cá nhân.',
    clues: [
      {
        id: 'clue-unverified-chat',
        label: 'Tạo tình huống nguy kịch tính mạng ép chuyển tiền trong vài phút',
        explanation:
          'Đánh vào tâm lý thương con của phụ huynh để ép chuyển tiền ngay trước khi kịp gọi cho nhà trường.',
      },
      {
        id: 'clue-personal-doctor-acc',
        label: 'Yêu cầu chuyển viện phí vào tài khoản cá nhân',
        explanation:
          'Bệnh viện luôn thu viện phí qua tài khoản pháp nhân của Bệnh viện, không bao giờ chuyển vào TK cá nhân của bác sĩ.',
      },
      {
        id: 'clue-block-call',
        label: 'Từ chối cho gặp con hoặc gọi video xác nhận tại bệnh viện',
        explanation:
          'Kẻ gian luôn viện cớ "đã vào phòng mổ vô trùng" để không phải bật camera.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: '10:15',
            contentHtml: `Anh/chị có phải phụ huynh của cháu ở lớp 8A không ạ?! <span class="lab-clue-target" data-clue-id="clue-unverified-chat">Cháu vừa bị ngã cầu thang ở trường chảy máu đầu nhiều lắm, bác sĩ báo phải mổ gấp trong 10 phút tới!</span>`,
          },
          {
            time: '10:16',
            contentHtml: `Anh/chị chuyển gấp <strong>20.000.000đ</strong> tạm ứng phẫu thuật vào <span class="lab-clue-target" data-clue-id="clue-personal-doctor-acc">TK: 19038827112 - Techcombank - PHAM QUOC DAT (Bác sĩ ca trực)</span> ngay để ký giấy mổ cho cháu!`,
          },
        ],
        choices: [
          {
            text: 'Cô bật camera cho tôi nhìn thấy cháu hoặc đưa máy cho cô giáo chủ nhiệm nói chuyện với tôi!',
            nextNode: 'step_2_chat',
          },
          {
            text: 'Tôi dừng chat và bấm gọi điện trực tiếp vào số điện thoại của Giáo viên chủ nhiệm đã lưu trong danh bạ!',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Lo cho con quá nên chuyển khoản ngay 20.000.000đ vào TK PHAM QUOC DAT',
            outcomeId: 'ending_trapped',
          },
        ],
      },
      step_2_chat: {
        messages: [
          {
            time: '10:17',
            contentHtml: `<span class="lab-clue-target" data-clue-id="clue-block-call">Cháu đẩy vào phòng mổ vô trùng rồi làm sao quay camera được! Cô chủ nhiệm đang làm việc với công an ở trường!</span> <span class="lab-clue-target" data-clue-id="clue-unverified-chat">Không chuyển 20 triệu vào TK PHAM QUOC DAT trong 2 phút nữa cháu có mệnh hệ gì anh/chị tự chịu trách nhiệm nhé!</span>`,
          },
        ],
        choices: [
          {
            text: 'Bình tĩnh gọi ngay cho Giáo viên chủ nhiệm và Văn phòng nhà trường để kiểm chứng',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Sợ con nguy hiểm nên bấm chuyển tiền ngay lập tức',
            outcomeId: 'ending_trapped',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'BÌNH TĨNH XUẤT SẮC: BẠN ĐÃ BẢO VỆ GIA ĐÌNH TRƯỚC BẪY "CON CẤP CỨU"!',
        consequences:
          'Khi gọi cho Giáo viên chủ nhiệm, cô giáo xác nhận con bạn vẫn đang ngồi học an toàn trên lớp. Bạn bảo toàn được 20.000.000đ.',
        actionRequired: [
          'Báo ngay cho Giáo viên chủ nhiệm và Hội phụ huynh để cảnh báo cả lớp.',
          'Chặn và báo cáo tài khoản Messenger lừa đảo.',
        ],
        preventionTips: [
          'Bệnh viện luôn cấp cứu cứu người trước, không bao giờ bỏ mặc học sinh vì chưa chuyển tiền vào TK cá nhân.',
          'Luôn lưu số điện thoại của Giáo viên chủ nhiệm và Văn phòng nhà trường trong danh bạ.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: HẠN CHẾ TIẾT LỘ THÔNG TIN TRƯỜNG LỚP CỦA CON!',
        consequences:
          'Bạn chưa mất tiền nhưng cần rà soát lại các thông tin cá nhân của con được đăng công khai trên mạng.',
        actionRequired: [
          'Ẩn các bài viết công khai có ảnh thẻ học sinh, giấy khen, tên lớp của con trên mạng xã hội.',
        ],
        preventionTips: [
          'Bảo mật thông tin trường lớp của con là lớp giáp đầu tiên chống lại kịch bản này.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: BẠN ĐÃ CHUYỂN 20 TRIỆU CHO KẺ LỪA ĐẢO!',
        consequences:
          'Khi bạn chạy tới bệnh viện thì không hề có ca cấp cứu nào, còn con bạn vẫn đang học ở trường.',
        actionRequired: [
          'Gọi hotline ngân hàng yêu cầu tra soát khẩn cấp và trình báo cơ quan Công an.',
          'Gọi báo ngay cho vợ/chồng để tránh bị kẻ gian lừa chuyển tiền lần 2.',
        ],
        preventionTips: [
          'Mọi thông tin con gặp nạn đều phải xác minh qua số điện thoại chính thức của Giáo viên chủ nhiệm trước khi chuyển tiền.',
        ],
      },
    },
  },

  // 9. Chat Zalo thông báo trúng thưởng xe SH (Chuyển đổi từ chat-zalo-lottery)
  {
    id: 'chat-zalo-lottery',
    title: 'Nhắn tin Zalo thông báo trúng thưởng xe máy Honda SH 150i',
    channel: 'chat',
    appSubType: 'Zalo',
    difficulty: 'easy',
    targetGroup: 'elderly',
    username: 'Ban Tổ Chức Tri Ân Khách Hàng',
    avatar: '🎁',
    status: 'Người lạ • Đang hoạt động',
    summary:
      'Tài khoản Zalo lạ gửi hình ảnh giấy chứng nhận trúng giải Đặc biệt xe máy Honda SH trị giá 115 triệu đồng, dụ đóng phí làm biển số trước.',
    clues: [
      {
        id: 'clue-lottery-stranger',
        label: 'Tài khoản cá nhân người lạ tự xưng Ban Tổ Chức',
        explanation:
          'Không có chương trình khuyến mại hợp pháp nào dùng tài khoản Zalo cá nhân người lạ để trao giải trăm triệu.',
      },
      {
        id: 'clue-lottery-domain',
        label: 'Trang web nhận thưởng giả mạo trungthuong-zalo-vn.com',
        explanation:
          'Zalo chính thức chỉ dùng tên miền zalo.me hoặc zalopay.vn.',
      },
      {
        id: 'clue-lottery-fee',
        label: 'Đòi chuyển trước 3.200.000đ phí làm biển số & thuế',
        explanation:
          'Chiêu lừa kinh điển: Dụ nạn nhân nộp "phí hồ sơ, phí vận chuyển" cho giải thưởng không có thật.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: '09:30',
            contentHtml: `Xin chúc mừng! <span class="lab-clue-target" data-clue-id="clue-lottery-stranger">Tài khoản Zalo của quý khách đã quay trúng Giải Đặc Biệt: 01 Xe máy Honda SH 150i trị giá 115.000.000đ</span>!`,
          },
          {
            time: '09:31',
            contentHtml: `Quý khách vui lòng truy cập <span class="lab-clue-target" data-clue-id="clue-lottery-domain">http://trungthuong-zalo-vn.com</span> và <span class="lab-clue-target" data-clue-id="clue-lottery-fee">nộp trước 3.200.000đ phí đăng ký biển số</span> để nhận xe tận nhà!`,
          },
        ],
        choices: [
          {
            text: 'Chặn và báo xấu tài khoản này ngay vì đây chắc chắn là lừa đảo trúng thưởng!',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Mở thử trang web trungthuong-zalo-vn.com xem thủ tục nhận xe SH thế nào',
            nextNode: 'step_2_browser',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_SH_LOTTERY,
        choices: [
          {
            text: 'Chuyển khoản 3.200.000đ phí biển số để được giao xe SH 115 triệu',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy bắt chuyển tiền vào tài khoản cá nhân nên đóng trang web và chặn Zalo ngay',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'CHÍNH XÁC: BẠN ĐÃ NHẬN DIỆN TRÒ LỪA TRÚNG XE SH TRÊN ZALO!',
        consequences:
          'Bạn không bị đánh lừa bởi giải thưởng ảo và bảo vệ an toàn túi tiền của mình.',
        actionRequired: [
          'Bấm nút "Báo xấu" trên Zalo để khóa tài khoản lừa đảo.',
        ],
        preventionTips: [
          'Zalo không bao giờ tổ chức quay số trúng xe máy SH qua tin nhắn người lạ.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ MỞ TRANG WEB LỪA ĐẢO TRÚNG THƯỞNG!',
        consequences:
          'Bạn đã truy cập link lạ nhưng may mắn nhận ra dấu hiệu thu phí trước.',
        actionRequired: [
          'Đóng trình duyệt, không điền CCCD hay địa chỉ nhà lên web lạ.',
        ],
        preventionTips: [
          'Mọi giải thưởng bắt đóng phí trước đều là lừa đảo.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY: BẠN ĐÃ MẤT 3.200.000Đ CHO GIẢI THƯỞNG HƯ CẤU!',
        consequences:
          'Sau khi nhận 3,2 triệu, kẻ gian sẽ tiếp tục đòi thêm 11,5 triệu "thuế thu nhập trúng thưởng" rồi chặn Zalo của bạn.',
        actionRequired: [
          'Dừng chuyển tiền ngay lập tức và trình báo cơ quan Công an.',
        ],
        preventionTips: [
          'Tuyệt đối không chuyển tiền phí nhận thưởng cho bất kỳ ai trên mạng.',
        ],
      },
    },
  },

  // 10. Chat Giả Phòng Nhân sự / Cổng Hoàn thuế TNCN (Hợp nhất email-tax-refund & email-hr-salary)
  {
    id: 'email-tax-refund-malware',
    title: 'Tin nhắn giả Cổng Nhân sự & Thuế thông báo hoàn thuế TNCN 6,85 triệu',
    channel: 'chat',
    appSubType: 'Zalo Work',
    difficulty: 'medium',
    targetGroup: 'workers',
    username: 'Ban Kế Toán & Quyết Toán Thuế TNCN',
    avatar: '📋',
    status: 'Tài khoản ngoài tổ chức • Đang hoạt động',
    summary:
      'Tài khoản giả mạo bộ phận Kế toán/Thuế nhắn tin báo bạn được hoàn 6.850.000đ tiền thuế TNCN nộp thừa, dụ mở cổng liên kết thẻ ngân hàng.',
    clues: [
      {
        id: 'clue-spoof-email',
        label: 'Tài khoản người lạ ngoài tổ chức mạo danh Kế toán / Thuế',
        explanation:
          'Cơ quan Thuế và phòng Kế toán không nhắn tin riêng qua tài khoản lạ để yêu cầu cung cấp mật khẩu ngân hàng.',
      },
      {
        id: 'clue-fake-portal',
        label: 'Tên miền giả mạo etax-hoanthue-noibo.net',
        explanation:
          'Cổng thuế điện tử chính thức của Tổng cục Thuế phải có đuôi .gov.vn (thuedientu.gdt.gov.vn).',
      },
      {
        id: 'clue-login-harvest',
        label: 'Đòi mật khẩu ngân hàng và 3 số bảo mật CVV mặt sau thẻ',
        explanation:
          'Để nhận tiền chuyển vào, bạn chỉ cần cung cấp Số tài khoản — không bao giờ cần mật khẩu, CVV hay OTP.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        messages: [
          {
            time: '11:20',
            contentHtml: `Thông báo từ <span class="lab-clue-target" data-clue-id="clue-spoof-email">Ban Quyết Toán Thuế (&lt;hotro@gdt-gov-vn.com&gt;)</span>: Anh/chị đủ điều kiện nhận khoản tiền hoàn thuế TNCN nộp thừa là <strong>6.850.000 VNĐ</strong>.`,
          },
          {
            time: '11:21',
            contentHtml: `Vui lòng truy cập <span class="lab-clue-target" data-clue-id="clue-fake-portal">https://etax-hoanthue-noibo.net</span> và <span class="lab-clue-target" data-clue-id="clue-login-harvest">xác thực thẻ ngân hàng kèm mã CVV/OTP</span> trước 17h00 hôm nay để nhận tiền giải ngân!`,
          },
        ],
        choices: [
          {
            text: 'Không bấm link, kiểm tra trực tiếp với phòng Kế toán công ty hoặc tự mở app eTax Mobile chính thức',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Bấm vào cổng etax-hoanthue-noibo.net để liên kết thẻ nhận 6,85 triệu',
            nextNode: 'step_2_browser',
          },
        ],
      },
      step_2_browser: {
        browserPage: WEB_CORP_TAX_PORTAL,
        choices: [
          {
            text: 'Nhập mật khẩu ngân hàng, số thẻ Visa, mã CVV và OTP để nhận 6.850.000đ',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Thấy đòi cả mật khẩu ngân hàng và 3 số CVV mặt sau thẻ nên đóng trình duyệt ngay',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'XUẤT SẮC: BẠN ĐÃ NHẬN DIỆN CỔNG HOÀN THUẾ GIẢ MẠO!',
        consequences:
          'Thẻ tín dụng và tài khoản ngân hàng của bạn được bảo vệ an toàn tuyệt đối.',
        actionRequired: [
          'Cảnh báo cho bộ phận IT / Kế toán và đồng nghiệp trong công ty.',
          'Báo cáo trang web giả mạo lên chongluadao.vn.',
        ],
        preventionTips: [
          'Để nhận tiền hoàn thuế hoặc nhận lương, KHÔNG BAO GIỜ cần nhập mật khẩu ngân hàng, mã CVV hay OTP.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ TRUY CẬP CỔNG HOÀN THUẾ GIẢ!',
        consequences:
          'Bạn đã mở trang phishing nhưng kịp dừng lại trước khi điền thông tin thẻ.',
        actionRequired: [
          'Đóng trình duyệt và chỉ tra cứu thuế trên ứng dụng eTax Mobile.',
        ],
        preventionTips: [
          'Website cơ quan Thuế Việt Nam luôn có đuôi .gov.vn.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: THẺ TÍN DỤNG & TÀI KHOẢN ĐÃ BỊ RÚT TIỀN!',
        consequences:
          'Kẻ gian dùng ngay số thẻ, mã CVV và OTP bạn vừa nhập để thanh toán hàng chục triệu đồng.',
        actionRequired: [
          'Gọi hotline ngân hàng khóa thẻ Visa/Mastercard và tài khoản ngay lập tức.',
          'Trình báo cơ quan Công an.',
        ],
        preventionTips: [
          '3 số CVV mặt sau thẻ tín dụng tuyệt đối không được cung cấp trên bất kỳ trang web nhận tiền nào.',
        ],
      },
    },
  },

  // =========================================================================
  // PHẦN III: GIAO DIỆN CALL (channel: "call")
  //   Chuẩn: Số điện thoại, Nội dung thoại.
  //   Lựa chọn câu trả lời bằng khung lựa chọn ở ngay dưới.
  // =========================================================================

  // 11. Call Giả danh Công an điều tra rửa tiền (Chuyển đổi từ call-police-scam)
  {
    id: 'call-police-scam',
    title: 'Cuộc gọi giả danh Công an điều tra đường dây rửa tiền 2,8 tỷ đồng',
    channel: 'call',
    appSubType: 'Cuộc gọi Thoại',
    difficulty: 'hard',
    targetGroup: 'elderly',
    phone: '+84 24 9999 113 (Giả mạo Cơ quan Điều tra)',
    summary:
      'Đối tượng dùng phần mềm giả số điện thoại cố định gọi đến, tự xưng Cán bộ điều tra Bộ Công an thông báo bạn liên quan vụ án rửa tiền và yêu cầu kê khai sổ tiết kiệm.',
    clues: [
      {
        id: 'clue-call-spoof-num',
        label: 'Số điện thoại có dấu + hoặc dãy số lạ tự xưng Công an',
        explanation:
          'Tội phạm mạng ở nước ngoài dùng tổng đài ảo VoIP để giả mạo đầu số, cơ quan Công an không bao giờ gọi điện điều tra án.',
      },
      {
        id: 'clue-call-isolation',
        label: 'Cấm kể cho người nhà, bắt giữ bí mật tuyệt đối',
        explanation:
          'Kẻ gian luôn cô lập nạn nhân khỏi con cháu để dễ bề thao túng tâm lý.',
      },
      {
        id: 'clue-call-safe-acc',
        label: 'Đòi chuyển tiền tiết kiệm vào "Tài khoản giám định an toàn"',
        explanation:
          'Hoàn toàn không tồn tại cái gọi là "Tài khoản tạm giữ xác minh dòng tiền" của cơ quan Công an.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        speechHtml: `🗣️ <strong>[Tiếng nói nghiêm trọng kèm tiếng bộ đàm giả]</strong>: <em>"Tôi là Đại úy Hoàng — Cơ quan Cảnh sát Điều tra gọi từ số <span class="lab-clue-target" data-clue-id="clue-call-spoof-num">+84 24 9999 113</span>. Chúng tôi vừa bắt giữ đối tượng khai đã mua tài khoản ngân hàng mang tên ông/bà để rửa 2,8 tỷ đồng tiền ma túy! <span class="lab-clue-target" data-clue-id="clue-call-isolation">Đây là chuyên án mật, yêu cầu ông/bà tìm phòng kín nghe máy một mình, cấm tiết lộ cho bất kỳ ai</span>!"</em>`,
        choices: [
          {
            text: 'Sợ hãi nghe theo, đi vào phòng kín và hỏi làm sao để chứng minh mình vô tội',
            nextNode: 'step_2_demand',
          },
          {
            text: 'Khẳng định Công an không làm việc qua điện thoại, cúp máy ngay và báo cho con cháu / Công an phường',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Lo lắng khai báo toàn bộ số dư các sổ tiết kiệm đang có để thanh minh',
            outcomeId: 'ending_risky',
          },
        ],
      },
      step_2_demand: {
        speechHtml: `🗣️ <strong>[Đối tượng quát lớn qua điện thoại]</strong>: <em>"Viện Kiểm sát đã ký Lệnh phong tỏa tài sản! Muốn chứng minh tiền dưỡng già của ông/bà là hợp pháp, ông/bà phải <span class="lab-clue-target" data-clue-id="clue-call-safe-acc">tất toán ngay toàn bộ sổ tiết kiệm và chuyển vào Tài khoản Giám định của Bộ Công an</span> trong 30 phút để quét mã vạch, chiều nay sẽ hoàn trả!"</em>`,
        choices: [
          {
            text: 'Làm theo hướng dẫn chuyển toàn bộ tiền tiết kiệm sang tài khoản đó để được minh oan',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Nghe tới chữ "chuyển tiền vào tài khoản giám định" là biết chắc chắn giả mạo, lập tức cúp máy!',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'VỮNG VÀNG: BẠN ĐÃ ĐÁNH BẠI CUỘC GỌI GIẢ DANH CÔNG AN!',
        consequences:
          'Bạn đã dập máy kịp thời và giữ an toàn tuyệt đối cho toàn bộ số tiền tiết kiệm của gia đình.',
        actionRequired: [
          'Chặn số điện thoại vừa gọi và phản ánh tới tổng đài 156.',
          'Kể lại cho người thân trong nhà cùng nâng cao cảnh giác.',
        ],
        preventionTips: [
          'Cơ quan Công an, Viện Kiểm sát, Tòa án KHÔNG BAO GIỜ làm việc qua điện thoại và KHÔNG BAO GIỜ yêu cầu chuyển tiền để chứng minh vô tội.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ ĐỂ LỘ THÔNG TIN SỔ TIẾT KIỆM!',
        consequences:
          'Việc bạn tiết lộ mình có bao nhiêu tiền ở ngân hàng nào sẽ khiến băng nhóm lừa đảo liên tục gọi điện đe dọa tiếp.',
        actionRequired: [
          'Cúp máy ngay, chặn số lạ và báo ngay cho con cái trong gia đình biết.',
        ],
        preventionTips: [
          'Không bao giờ kê khai tài sản hay số dư ngân hàng qua điện thoại.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: TIỀN TIẾT KIỆM ĐÃ BỊ TỘI PHẠM CHIẾM ĐOẠT!',
        consequences:
          'Ngay khi bạn chuyển tiền vào "tài khoản giám định", băng nhóm lừa đảo ở nước ngoài đã rút sạch toàn bộ số tiền của bạn.',
        actionRequired: [
          'Gọi KHẨN CẤP tới tổng đài ngân hàng yêu cầu phong tỏa giao dịch.',
          'Ra ngay trụ sở Công an gần nhất trình báo.',
        ],
        preventionTips: [
          'Hoàn toàn không tồn tại "Tài khoản giám định / Tài khoản tạm giữ an toàn" nào của cơ quan chức năng.',
        ],
      },
    },
  },

  // 12. Call Báo người thân cấp cứu cần chuyển tiền gấp (Chuyển đổi từ call-relative-emergency)
  {
    id: 'call-relative-emergency',
    title: 'Cuộc gọi giả danh Bác sĩ báo người thân cấp cứu cần chuyển tiền mổ gấp',
    channel: 'call',
    appSubType: 'Cuộc gọi Thoại',
    difficulty: 'hard',
    targetGroup: 'parents',
    phone: '0912 345 678 (Tự xưng BS. Nguyễn Văn Dũng - BV Chợ Rẫy)',
    summary:
      'Đối tượng tự xưng bác sĩ khoa Cấp cứu gọi báo người nhà bạn vừa bị tai nạn giao thông nguy kịch, yêu cầu chuyển gấp 30 triệu đồng để truyền máu và phẫu thuật.',
    clues: [
      {
        id: 'clue-call-panic-sound',
        label: 'Dàn dựng tiếng còi cấp cứu và thúc ép chuyển tiền trong 5 phút',
        explanation:
          'Tạo âm thanh hỗn loạn giả tại phòng cấp cứu để nạn nhân hoảng loạn không kịp gọi kiểm chứng người thân.',
      },
      {
        id: 'clue-call-doctor-tk',
        label: 'Yêu cầu chuyển viện phí vào tài khoản cá nhân của bác sĩ',
        explanation:
          'Bệnh viện không bao giờ yêu cầu chuyển tiền phẫu thuật vào tài khoản cá nhân của bác sĩ hay y tá.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        speechHtml: `🗣️ <strong>[Tiếng còi xe cấp cứu hú vang phía sau]</strong>: <em>"Alo gia đình nghe rõ không?! Tôi là Bác sĩ Dũng trực cấp cứu! <span class="lab-clue-target" data-clue-id="clue-call-panic-sound">Người nhà của ông/bà vừa bị tai nạn chấn thương nặng vừa đưa vào viện, mất máu cấp phải mổ ngay trong 5 phút tới!</span> Gia đình chuyển gấp 30.000.000đ tạm ứng mua huyết tương vào <span class="lab-clue-target" data-clue-id="clue-call-doctor-tk">tài khoản cá nhân của tôi (0912345678 - MB Bank - NGUYEN VAN DUNG)</span> để tôi ký lệnh đẩy vào phòng mổ ngay!"</em>`,
        choices: [
          {
            text: 'Yêu cầu bác sĩ đọc rõ họ tên, số CCCD của bệnh nhân và cúp máy gọi trực tiếp cho người thân để kiểm tra',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Hỏi xem bệnh nhân đang nằm ở khoa nào, buồng số mấy của bệnh viện để nhờ người quen trong viện qua xem',
            nextNode: 'step_2_evade',
          },
          {
            text: 'Hoảng sợ chuyển ngay 30.000.000đ vào tài khoản NGUYEN VAN DUNG để bác sĩ cứu người',
            outcomeId: 'ending_trapped',
          },
        ],
      },
      step_2_evade: {
        speechHtml: `🗣️ <strong>[Đối tượng gắt gỏng thúc giục]</strong>: <em>"<span class="lab-clue-target" data-clue-id="clue-call-panic-sound">Đang cấp cứu ngàn cân treo sợi tóc mà còn hỏi buồng số mấy! Không chuyển 30 triệu vào <span class="lab-clue-target" data-clue-id="clue-call-doctor-tk">TK NGUYEN VAN DUNG</span> ngay bây giờ thì chúng tôi ngừng truyền máu đấy!</span>"</em>`,
        choices: [
          {
            text: 'Nhận ra bác sĩ thật không bao giờ nói câu "không chuyển tiền thì ngừng cứu", lập tức cúp máy và gọi cho người thân!',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Run quá nên bấm chuyển khoản 30 triệu ngay',
            outcomeId: 'ending_trapped',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'TỈNH TÁO TUYỆT VỜI: BẠN ĐÃ VẠCH TRẦN BÁC SĨ CẤP CỨU GIẢ MẠO!',
        consequences:
          'Khi bạn gọi điện cho người thân thì mọi người trong nhà đều hoàn toàn bình an. Bạn bảo vệ được 30.000.000đ.',
        actionRequired: [
          'Phản ánh số điện thoại lừa đảo tới tổng đài 156.',
          'Dặn dò các thành viên trong gia đình về kịch bản giả danh bác sĩ cấp cứu.',
        ],
        preventionTips: [
          'Y đức và quy định ngành Y tế luôn cứu người nguy kịch trước, không bao giờ đòi chuyển tiền vào tài khoản cá nhân của bác sĩ.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN SUÝT BỊ CUỐN THEO ÁP LỰC TÂM LÝ!',
        consequences:
          'Bạn đã giữ được tiền nhưng cần nhớ gọi ngay cho người thân để xác nhận thay vì đôi co lâu với kẻ gian.',
        actionRequired: [
          'Chặn số điện thoại lừa đảo.',
        ],
        preventionTips: [
          'Luôn kiểm chứng qua điện thoại của người thân và đường dây nóng chính thức của bệnh viện.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: BẠN ĐÃ MẤT 30 TRIỆU CHO BÁC SĨ GIẢ!',
        consequences:
          'Ngay sau khi nhận được 30 triệu đồng, số điện thoại kia tắt máy thuê bao. Người nhà bạn thực tế không hề bị tai nạn.',
        actionRequired: [
          'Gọi hotline ngân hàng yêu cầu tra soát khẩn cấp và trình báo cơ quan Công an.',
        ],
        preventionTips: [
          'Không bao giờ chuyển viện phí vào tài khoản cá nhân khi chưa xác minh trực tiếp với người thân.',
        ],
      },
    },
  },

  // 13. Call Giả nhân viên ngân hàng nâng hạn mức / đọc OTP (Chuyển đổi từ call-bank-otp)
  {
    id: 'call-bank-otp',
    title: 'Cuộc gọi giả danh nhân viên ngân hàng hỗ trợ nâng hạn mức & hủy phí',
    channel: 'call',
    appSubType: 'Cuộc gọi Thoại',
    difficulty: 'medium',
    targetGroup: 'workers',
    phone: '1900 5454 13 (Giả hiển thị số CSKH Ngân hàng)',
    summary:
      'Kẻ gian gọi điện thông báo thẻ của bạn sắp bị trừ 3,6 triệu phí thường niên tự động, đề nghị đọc mã OTP vừa gửi về máy để "hủy thu phí miễn phí".',
    clues: [
      {
        id: 'clue-call-outbound-hotline',
        label: 'Số tổng đài 1900 gọi ra yêu cầu cung cấp thông tin bảo mật',
        explanation:
          'Đầu số 1900 của ngân hàng chỉ dùng để tiếp nhận cuộc gọi đến, kẻ gian đã dùng VoIP giả hiển thị tên người gọi.',
      },
      {
        id: 'clue-call-read-otp',
        label: 'Yêu cầu đọc 6 số mã OTP vừa gửi về điện thoại',
        explanation:
          'Nhân viên ngân hàng thật KHÔNG BAO GIỜ hỏi mật khẩu, mã CVV hay mã OTP của khách hàng dưới bất kỳ hình thức nào.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        speechHtml: `🗣️ <strong>[Giọng nhân viên tổng đài chuyên nghiệp]</strong>: <em>"Em chào anh/chị, em gọi từ <span class="lab-clue-target" data-clue-id="clue-call-outbound-hotline">Trung tâm Thẻ Ngân hàng (1900 5454 13)</span>. Hệ thống báo thẻ của anh/chị vừa kích hoạt gói Bảo hiểm Tín dụng tự động với mức phí <strong>3.600.000đ/năm</strong>. Nếu anh/chị không có nhu cầu, em sẽ hỗ trợ hủy miễn phí ngay bây giờ ạ!"</em>`,
        choices: [
          {
            text: 'Đồng ý nhờ nhân viên hủy giúp gói phí 3,6 triệu đó',
            nextNode: 'step_2_ask_otp',
          },
          {
            text: 'Từ chối làm việc qua cuộc gọi đến, cúp máy và tự kiểm tra trực tiếp trên ứng dụng ngân hàng',
            outcomeId: 'ending_safe',
          },
        ],
      },
      step_2_ask_otp: {
        speechHtml: `🗣️ <strong>[Đối tượng hướng dẫn lấy mã OTP]</strong>: <em>"Dạ em vừa gửi lệnh hủy phí 3.600.000đ trên hệ thống. Bây giờ điện thoại của anh/chị sẽ nhận được tin nhắn chứa 6 chữ số xác nhận. <span class="lab-clue-target" data-clue-id="clue-call-read-otp">Anh/chị đọc giúp em 6 số mã OTP đó trong vòng 30 giây để em hoàn tất hủy trừ tiền nhé</span>!"</em>`,
        choices: [
          {
            text: 'Đọc ngay 6 số OTP vừa báo về máy cho nhân viên tổng đài',
            outcomeId: 'ending_trapped',
          },
          {
            text: 'Nhìn tin nhắn thấy ghi "Mã OTP xác nhận giao dịch thanh toán 25.000.000đ" nên tuyệt đối không đọc và cúp máy ngay!',
            outcomeId: 'ending_safe',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'XUẤT SẮC: BẠN ĐÃ GIỮ BÍ MẬT TUYỆT ĐỐI MÃ OTP NGÂN HÀNG!',
        consequences:
          'Bạn đã nhận ra chiêu trò mượn cớ "hủy phí thường niên" để xin mã OTP thanh toán của kẻ gian. Tài khoản của bạn hoàn toàn an toàn.',
        actionRequired: [
          'Đổi mật khẩu ứng dụng ngân hàng nếu nghi ngờ kẻ gian đã biết mật khẩu đăng nhập của bạn.',
          'Báo cáo cuộc gọi giả mạo tới tổng đài ngân hàng và đầu số 156.',
        ],
        preventionTips: [
          'Nhân viên ngân hàng KHÔNG BAO GIỜ yêu cầu khách hàng đọc mã OTP hay mã CVV.',
          'Luôn đọc kỹ nội dung tin nhắn đi kèm mã OTP (xác nhận chuyển tiền/thanh toán chứ không phải hủy phí).',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ CUNG CẤP MỘT PHẦN THÔNG TIN CÁ NHÂN!',
        consequences:
          'Dù chưa đọc OTP nhưng hãy kiểm tra lại thẻ trên ứng dụng ngân hàng.',
        actionRequired: [
          'Mở ứng dụng ngân hàng kiểm tra trạng thái thẻ và đổi mật khẩu.',
        ],
        preventionTips: [
          'Mọi thao tác khóa thẻ/đóng tính năng thanh toán online đều tự làm được ngay trên app ngân hàng.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: BẠN ĐÃ ĐỌC MÃ OTP CHO KẺ GIAN RÚT TIỀN!',
        consequences:
          '6 số OTP bạn vừa đọc thực chất là mã xác nhận giao dịch chuyển 25.000.000đ mà kẻ gian đang thực hiện trên máy của chúng.',
        actionRequired: [
          'Gọi ngay tổng đài ngân hàng yêu cầu khóa khẩn cấp thẻ và tài khoản.',
          'Trình báo cơ quan Công an gần nhất.',
        ],
        preventionTips: [
          'Tuyệt đối không đọc mã OTP cho bất kỳ ai trên đời, kể cả người tự xưng là nhân viên ngân hàng hay công an.',
        ],
      },
    },
  },

  // 14. Call Dọa khóa SIM thuê bao sau 2 giờ (Chuyển đổi từ call-telecom-lock)
  {
    id: 'call-telecom-lock',
    title: 'Cuộc gọi tự động dọa khóa SIM thuê bao hai chiều sau 2 giờ',
    channel: 'call',
    appSubType: 'Cuộc gọi Tự động (Robocall)',
    difficulty: 'medium',
    targetGroup: 'elderly',
    phone: '+84 28 8888 0156 (Giả Tổng đài Cục Viễn thông)',
    summary:
      'Cuộc gọi tự động phát giọng nói ghi âm thông báo SIM của bạn sẽ bị khóa 2 chiều sau 2 giờ nữa và yêu cầu "Bấm phím 1" để gặp tổng đài viên.',
    clues: [
      {
        id: 'clue-call-robocall',
        label: 'Cuộc gọi tự động ghi âm sẵn yêu cầu "Bấm phím 1"',
        explanation:
          'Cục Viễn thông (Bộ TT&TT) không bao giờ gọi điện tự động bắt người dân bấm phím 1 để chuẩn hóa thông tin thuê bao.',
      },
      {
        id: 'clue-call-fake-cccd',
        label: 'Vu khống số CCCD của bạn đăng ký SIM rác lừa đảo',
        explanation:
          'Khi bấm phím 1, kẻ gian sẽ dựng kịch bản "Số CCCD của bạn đứng tên 1 SIM khác đang phát tán tin nhắn lừa đảo" rồi chuyển máy cho "Công an giả".',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        speechHtml: `🗣️ <strong>[Giọng tổng đài tự động ghi âm sẵn]</strong>: <em>"Cục Viễn thông thông báo từ số <span class="lab-clue-target" data-clue-id="clue-call-robocall">+84 28 8888 0156: Thuê bao của quý khách sẽ bị khóa 2 chiều sau 2 giờ nữa</span> do sai lệch dữ liệu căn cước. <span class="lab-clue-target" data-clue-id="clue-call-robocall">Vui lòng bấm phím 1 để gặp nhân viên hỗ trợ</span>, bấm phím 0 để nghe lại."</em>`,
        choices: [
          {
            text: 'Cúp máy ngay lập tức! Nếu muốn kiểm tra thông tin SIM thì tự soạn TTTB gửi 1414 (miễn phí)',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Lo SIM bị khóa không liên lạc được nên bấm phím 1 để hỏi nhân viên',
            nextNode: 'step_2_press1',
          },
        ],
      },
      step_2_press1: {
        speechHtml: `🗣️ <strong>[Kẻ gian bắt máy sau khi bạn bấm phím 1]</strong>: <em>"Chào ông/bà, qua kiểm tra số CCCD ông/bà vừa đọc, chúng tôi phát hiện <span class="lab-clue-target" data-clue-id="clue-call-fake-cccd">số CCCD của ông/bà đã đăng ký 1 số SIM tại Đà Nẵng dùng để lừa đảo 500 triệu đồng!</span> Tôi sẽ nối máy trực tiếp sang Công an Đà Nẵng để ông/bà làm việc kê khai tài sản ngay!"</em>`,
        choices: [
          {
            text: 'Nhận ra đây là kịch bản lừa đảo nối máy cho "Công an giả", lập tức cúp máy và chặn số!',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Sợ hãi nghe máy tiếp theo sự dẫn dắt của "Công an giả" và làm theo yêu cầu chuyển tiền xác minh',
            outcomeId: 'ending_trapped',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'CHÍNH XÁC: BẠN ĐÃ NHẬN DIỆN CUỘC GỌI DỌA KHÓA SIM LỪA ĐẢO!',
        consequences:
          'Bạn đã xử lý đúng chuẩn: Không bấm phím theo cuộc gọi tự động lạ và biết cách tự kiểm tra thông tin thuê bao qua tổng đài 1414.',
        actionRequired: [
          'Báo cáo số điện thoại lừa đảo tới tổng đài 156.',
          'Để kiểm tra thông tin SIM chính chủ thật, chỉ cần nhắn tin: TTTB gửi 1414 (miễn phí).',
        ],
        preventionTips: [
          'Cục Viễn thông không bao giờ gọi điện cho người dân đe dọa khóa SIM hay nối máy sang cơ quan Công an.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: BẠN ĐÃ BẤM PHÍM 1 VÀ TIẾT LỘ SỐ CCCD!',
        consequences:
          'Kẻ gian đã ghi nhận số CCCD của bạn để tiếp tục gọi điện quấy rối từ các số khác.',
        actionRequired: [
          'Chặn các cuộc gọi từ đầu số lạ ngoài danh bạ.',
        ],
        preventionTips: [
          'Tuyệt đối không bấm phím 1 hay phím 9 trong các cuộc gọi tự động không rõ nguồn gốc.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'SẬP BẪY LIÊN HOÀN: TỪ DỌA KHÓA SIM ĐẾN GIẢ DANH CÔNG AN!',
        consequences:
          'Bạn đã rơi vào bẫy tâm lý kép: từ "Nhân viên viễn thông giả" chuyển máy sang "Công an giả" và bị lừa chuyển tiền.',
        actionRequired: [
          'Gọi hotline ngân hàng khóa tài khoản khẩn cấp và trình báo Công an nơi gần nhất.',
        ],
        preventionTips: [
          'Không bao giờ có chuyện nhà mạng nối máy điện thoại trực tiếp sang cơ quan điều tra Công an.',
        ],
      },
    },
  },

  // =========================================================================
  // PHẦN IV: GIAO DIỆN CALL VIDEO (channel: "video_call")
  //   Chuẩn: Tên người dùng, Ảnh đại diện, Mô tả ngắn hình ảnh của camera đối phương,
  //   Nội dung thoại. Lựa chọn câu trả lời bằng khung lựa chọn ở ngay dưới.
  // =========================================================================

  // 15. Call Video Deepfake người thân mượn tiền khẩn (Hợp nhất zalo-deepfake-mom & videocall-deepfake-family)
  {
    id: 'zalo-deepfake-mom',
    title: 'Cuộc gọi Video Deepfake giả người thân mượn tiền cấp cứu khẩn cấp',
    channel: 'video_call',
    appSubType: 'Video Call',
    difficulty: 'hard',
    targetGroup: 'parents',
    username: 'Chị Liên / Em Gái Lan Hương',
    avatar: '👩',
    cameraDesc:
      'Hình ảnh người thân trong phòng thiếu sáng, vùng viền khuôn mặt quanh cằm bị nhòe mờ do ghép AI Deepfake, khẩu hình môi trễ hơn tiếng nói ~0.3 giây, khung hình giật cục.',
    summary:
      'Tài khoản mạng xã hội giống hệt người thân gọi Video Call trong vài giây với hình ảnh mờ nhòe, báo tin đang cấp cứu và giục chuyển gấp 35 triệu vào tài khoản lạ.',
    clues: [
      {
        id: 'clue-face-blur',
        label: 'Viền mặt nhòe mờ, khẩu hình lệch tiếng nói (Dấu hiệu AI Deepfake)',
        explanation:
          'Công nghệ Deepfake ghép mặt thời gian thực thường bị nhòe ở viền cằm/cổ, mắt ít chớp và âm thanh không khớp khẩu hình.',
      },
      {
        id: 'clue-short-call',
        label: 'Viện cớ sóng yếu để tắt camera sau vài giây ngắn ngủi',
        explanation:
          'Kẻ gian chỉ phát đoạn video Deepfake ngắn vài giây rồi báo mất sóng để tránh bị nạn nhân hỏi sâu làm lộ mặt giả.',
      },
      {
        id: 'clue-stranger-bank',
        label: 'Yêu cầu chuyển tiền vào số tài khoản mang tên người lạ',
        explanation:
          'Người thân hỏi vay tiền nhưng lại bảo chuyển vào tài khoản cá nhân của một người hoàn toàn xa lạ.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        cameraDesc:
          'Khuôn mặt người thân hiện lên nhưng vùng viền hàm bị nhòe mờ, ánh sáng mặt lệch với phông nền và khung hình liên tục bị giật lag.',
        speechHtml: `🗣️ <strong>[Tiếng nói rè và ngắt quãng qua Video Call]</strong>: <em>"Em ơi cứu chị với! Cháu bị tai nạn đang nằm phòng cấp cứu... <span class="lab-clue-target" data-clue-id="clue-face-blur">Hình ảnh trên màn hình viền mặt bị nhòe và môi mấp máy lệch tiếng</span>... <span class="lab-clue-target" data-clue-id="clue-short-call">Trong viện sóng yếu quá máy sắp tắt nguồn rồi</span>, em chuyển gấp <strong>35.000.000đ</strong> vào <span class="lab-clue-target" data-clue-id="clue-stranger-bank">TK MB Bank 8899110293 - NGUYEN VAN HUNG (bác sĩ trực)</span> giúp chị ngay nhé!"</em>`,
        choices: [
          {
            text: 'Yêu cầu người trên màn hình vẫy bàn tay ngang qua trước mặt hoặc quay nghiêng đầu để kiểm tra Deepfake',
            nextNode: 'step_2_expose',
          },
          {
            text: 'Tắt cuộc gọi Video này, bấm gọi điện thoại di động thông thường (qua SIM) cho người thân để xác minh',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Thấy đúng khuôn mặt người nhà rồi nên tin tưởng chuyển ngay 35.000.000đ vào TK NGUYEN VAN HUNG',
            outcomeId: 'ending_trapped',
          },
        ],
      },
      step_2_expose: {
        cameraDesc:
          'Khi bị yêu cầu vẫy tay ngang qua mặt, lớp mặt nạ AI Deepfake bị vỡ khung hình làm lộ khuôn mặt người lạ phía sau trong tích tắc trước khi đối phương tắt phụt camera.',
        speechHtml: `🗣️ <strong>[Đối tượng vội vã tắt camera và giục giã]</strong>: <em>"<span class="lab-clue-target" data-clue-id="clue-face-blur">Hình ảnh khuôn mặt AI bị biến dạng lệch khỏi đầu</span>! <span class="lab-clue-target" data-clue-id="clue-short-call">Mạng hỏng camera rồi không bật được nữa đâu</span>, chuyển nhanh 35 triệu vào <span class="lab-clue-target" data-clue-id="clue-stranger-bank">TK 8899110293 - NGUYEN VAN HUNG</span> đi!"</em>`,
        choices: [
          {
            text: 'Chắc chắn 100% là Deepfake lừa đảo! Ngắt cuộc gọi ngay và gọi điện báo cho người thân biết tài khoản đã bị hack',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Vẫn lo lắng nên chuyển thử trước 5 triệu đồng xem sao',
            outcomeId: 'ending_risky',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'XUẤT SẮC: BẠN ĐÃ VẠCH TRẦN CUỘC GỌI VIDEO DEEPFAKE AI!',
        consequences:
          'Khi bạn gọi vào số SIM di động, người thân xác nhận cả nhà hoàn toàn bình an và tài khoản mạng xã hội vừa bị kẻ gian chiếm đoạt. Bạn giữ an toàn 35.000.000đ.',
        actionRequired: [
          'Nhắc người thân thông báo ngay cho toàn bộ bạn bè, họ hàng biết tài khoản đã bị hack.',
          'Báo cáo (Report) tài khoản bị chiếm đoạt để khóa khẩn cấp.',
        ],
        preventionTips: [
          'Áp dụng nguyên tắc "2 Phải": Phải gọi lại bằng số điện thoại SIM di động thông thường và Phải hỏi "Mật khẩu gia đình".',
          'Yêu cầu người gọi vẫy tay ngang qua trước mặt — công nghệ Deepfake sẽ lập tức lộ lỗi vỡ hình.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO: KHÔNG CHUYỂN DÙ CHỈ MỘT ĐỒNG KHI CHƯA GỌI SIM XÁC MINH!',
        consequences:
          'Chuyển thử một khoản tiền nhỏ vẫn khiến bạn mất tiền oan cho tội phạm Deepfake.',
        actionRequired: [
          'Liên hệ ngân hàng kiểm tra giao dịch và gọi ngay qua số SIM cho người thân.',
        ],
        preventionTips: [
          'Tuyệt đối không chuyển khoản vào tài khoản mang tên người lạ.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: BẠN ĐÃ SẬP BẪY LỪA ĐẢO VIDEO DEEPFAKE!',
        consequences:
          '35.000.000đ đã bị chuyển vào tài khoản tội phạm mạng. Ngay sau đó tài khoản kia chặn bạn hoàn toàn.',
        actionRequired: [
          'Gọi hotline ngân hàng yêu cầu hỗ trợ phong tỏa khẩn cấp.',
          'Lưu lại lịch sử cuộc gọi, biên lai chuyển khoản và trình báo cơ quan Công an.',
        ],
        preventionTips: [
          'Hình ảnh và giọng nói trên cuộc gọi mạng xã hội hoàn toàn có thể bị làm giả bằng AI Deepfake.',
        ],
      },
    },
  },

  // 16. Call Video Giả danh Công an đọc lệnh bắt & quét sinh trắc học (Hợp nhất video-fake-police-a05 & videocall-deepfake-police)
  {
    id: 'video-fake-police-a05',
    title: 'Cuộc gọi Video giả danh Cán bộ Điều tra đọc lệnh bắt & ép quét sinh trắc học',
    channel: 'video_call',
    appSubType: 'Video Call',
    difficulty: 'hard',
    targetGroup: 'elderly',
    username: 'Trung tá Vũ Văn Bình - C02 Bộ Công An',
    avatar: '👮‍♂️',
    cameraDesc:
      'Người đàn ông mặc sắc phục Công an ngồi trước phông nền giả phòng hỏi cung, giơ tờ "Lệnh bắt tạm giam có dấu đỏ" ghép ảnh của bạn; phần cổ áo và viền hàm có vệt cắt ghép AI.',
    summary:
      'Đối tượng mặc quân phục giả gọi Video Call giơ lệnh bắt giữ giả mạo, ép bạn nhìn thẳng vào camera làm động tác sinh trắc học và chuyển tiền giám định.',
    clues: [
      {
        id: 'clue-police-video',
        label: 'Tống đạt lệnh bắt giữ và lấy lời khai qua Video Call',
        explanation:
          'Theo pháp luật Việt Nam, Công an KHÔNG BAO GIỜ đọc lệnh bắt hay làm việc điều tra qua cuộc gọi Video.',
      },
      {
        id: 'clue-biometric-steal',
        label: 'Ép nạn nhân nhìn thẳng camera quay đầu, chớp mắt để lấy sinh trắc học',
        explanation:
          'Kẻ gian lợi dụng cuộc gọi video để quay lại dữ liệu khuôn mặt (quay trái/phải, chớp mắt) nhằm vượt qua bước xác thực sinh trắc học ngân hàng!',
      },
      {
        id: 'clue-safe-account',
        label: 'Đòi chuyển tiền vào "Tài khoản Tạm giữ Điều tra"',
        explanation:
          'Cơ quan chức năng không bao giờ yêu cầu công dân chuyển tiền để chứng minh trong sạch.',
      },
    ],
    initialNode: 'step_1',
    nodes: {
      step_1: {
        cameraDesc:
          'Đối tượng mặc sắc phục giơ tờ Lệnh bắt tạm giam giả mạo lên sát camera, yêu cầu bạn bật camera nhìn thẳng để "thu thập dữ liệu khuôn mặt phục vụ hồ sơ".',
        speechHtml: `🗣️ <strong>[Tiếng quát tháo uy hiếp qua Video Call]</strong>: <em>"<span class="lab-clue-target" data-clue-id="clue-police-video">Chúng tôi đang ghi hình tống đạt Lệnh bắt tạm giam trực tuyến</span>! Yêu cầu ông/bà <span class="lab-clue-target" data-clue-id="clue-biometric-steal">nhìn thẳng vào camera, quay mặt sang trái, sang phải, ngẩng đầu và chớp mắt 3 lần để hệ thống Bộ Công an quét sinh trắc học</span> đối chiếu với đối tượng rửa tiền!"</em>`,
        choices: [
          {
            text: 'Nghiêm khắc từ chối: Công an không làm việc qua Video Call và tuyệt đối không để chúng quay khuôn mặt sinh trắc học, cúp máy ngay!',
            outcomeId: 'ending_safe',
          },
          {
            text: 'Sợ bị bắt nên làm theo: Nhìn thẳng vào camera quay trái, quay phải, chớp mắt theo lệnh của chúng',
            nextNode: 'step_2_transfer',
          },
        ],
      },
      step_2_transfer: {
        cameraDesc:
          'Sau khi thu thập xong video sinh trắc học khuôn mặt của bạn, đối tượng lập tức chuyển sang ép chuyển khoản toàn bộ tiền tiết kiệm.',
        speechHtml: `🗣️ <strong>[Đối tượng ép chuyển tiền ngay lập tức]</strong>: <em>"Đã thu thập xong dữ liệu khuôn mặt! Bây giờ yêu cầu ông/bà <span class="lab-clue-target" data-clue-id="clue-safe-account">chuyển toàn bộ số dư ngân hàng vào Tài khoản Tạm giữ Điều tra (STK: 1029384756 - VU VAN BINH)</span> để kiểm tra nguồn tiền, nếu chống đối sẽ bị cảnh sát đến dẫn giải ngay!"</em>`,
        choices: [
          {
            text: 'Bừng tỉnh nhận ra tài khoản nhận tiền là tên cá nhân, lập tức tắt máy và gọi báo ngân hàng khóa xác thực!',
            outcomeId: 'ending_risky',
          },
          {
            text: 'Hoảng loạn chuyển toàn bộ tiền tiết kiệm sang tài khoản VU VAN BINH',
            outcomeId: 'ending_trapped',
          },
        ],
      },
    },
    outcomes: {
      ending_safe: {
        type: 'safe',
        title: 'BẢN LĨNH VỮNG VÀNG: BẠN ĐÃ BẢO VỆ CẢ TÀI SẢN LẪN DỮ LIỆU SINH TRẮC HỌC!',
        consequences:
          'Bạn không chỉ bảo toàn tiền tiết kiệm mà còn ngăn chặn kẻ gian quay lén video khuôn mặt (quay trái/phải, chớp mắt) để làm giả xác thực sinh trắc học ngân hàng.',
        actionRequired: [
          'Chặn tài khoản giả danh và báo cáo tới cơ quan Công an phường sở tại.',
          'Nhắc người cao tuổi trong gia đình tuyệt đối không nhìn camera làm theo khẩu lệnh của người lạ.',
        ],
        preventionTips: [
          'Công an KHÔNG BAO GIỜ làm việc qua Video Call và không bao giờ yêu cầu quét khuôn mặt qua mạng xã hội.',
          'Dữ liệu khuôn mặt sinh trắc học (nhìn thẳng, nghiêng đầu, chớp mắt) cần được bảo mật giống như mã OTP.',
        ],
      },
      ending_risky: {
        type: 'risky',
        title: 'CẢNH BÁO KHẨN: BẠN ĐÃ BỊ QUAY LÉN DỮ LIỆU KHUÔN MẶT SINH TRẮC HỌC!',
        consequences:
          'Dù bạn chưa chuyển tiền, nhưng kẻ gian đã quay được video bạn làm các động tác sinh trắc học (quay đầu, chớp mắt) để chuẩn bị vượt qua lớp bảo mật giao dịch trên 10 triệu đồng.',
        actionRequired: [
          'Gọi ngay tổng đài ngân hàng để thông báo và tạm khóa giao dịch trực tuyến nếu bạn đã từng lộ thông tin CCCD/tài khoản.',
          'Đổi mật khẩu ứng dụng ngân hàng ngay lập tức.',
        ],
        preventionTips: [
          'Tuyệt đối không thực hiện các động tác quay mặt, chớp mắt, gật đầu trước camera khi gọi video với người lạ.',
        ],
      },
      ending_trapped: {
        type: 'trapped',
        title: 'BÁO ĐỘNG ĐỎ: MẤT CẢ DỮ LIỆU SINH TRẮC HỌC LẪN TIỀN TIẾT KIỆM!',
        consequences:
          'Kẻ gian đã chiếm đoạt toàn bộ tiền tiết kiệm bạn chuyển đi cùng dữ liệu khuôn mặt sinh trắc học của bạn.',
        actionRequired: [
          'Gọi KHẨN CẤP tới tổng đài ngân hàng yêu cầu phong tỏa tài khoản.',
          'Ra ngay trụ sở Công an gần nhất trình báo sự việc.',
        ],
        preventionTips: [
          'Không bao giờ có chuyện Công an yêu cầu công dân chuyển tiền vào "Tài khoản điều tra" để chứng minh vô tội.',
        ],
      },
    },
  },
];
