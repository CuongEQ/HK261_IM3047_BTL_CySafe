# YÊU CẦU REFACTOR TOÀN DIỆN PHÂN HỆ PHÒNG LAB MÔ PHỎNG (`#page-lab`)

## 1. Bối cảnh & Mục tiêu Kỹ thuật
- **Kiến trúc hiện tại:** Single Page Application (SPA) sử dụng Vanilla JavaScript ES6+ và Vite, giữ nguyên hệ thống biến màu CSS Custom Properties (`:root`) theo phong cách Cyberpunk Dark Mode của CySafe Vietnam.
- **Mục tiêu:** Tái cấu trúc hoàn toàn mã nguồn và giao diện của `#page-lab` theo hướng Data-Driven (tách biệt dữ liệu kịch bản và logic hiển thị), nâng cấp thành một hệ thống mô phỏng thực chiến đa kênh với 2 cơ chế cốt lõi kết hợp trong từng tình huống: **Săn điểm bất thường (Spot the Red Flags)** và **Tương tác nhập vai đa kết cục (Interactive Roleplay & Branching Endings)**.

---

## 2. Phân loại Kênh Mô phỏng & Độ khó (Channels & Difficulty)

### 2.1. 4 Dạng giao diện mô phỏng (Channel Templates)
Xây dựng 4 bộ khung giao diện (Viewport Templates) mô phỏng sát thực tế nhất ngay bên trong màn hình thiết bị ảo (`.lab-device-viewport`):
1. **Tin nhắn SMS (`channel: "sms"`):** Giao diện trình nhắn tin mặc định của điện thoại. Hiển thị rõ Brandname giả mạo hoặc đầu số lạ (+84, đầu số quốc tế), nội dung văn bản chứa link rút gọn/giả mạo, thời gian nhận.
2. **Tin nhắn Ứng dụng (`channel: "chat_app"` - Zalo, Messenger, Telegram):** Giao diện chat OTT có ảnh đại diện, tên hiển thị, trạng thái hoạt động, nhãn "Người lạ / Chưa kết bạn", bong bóng chat đa phương tiện (hình ảnh chuyển khoản giả, mã QR, file đính kèm `.apk`, thẻ liên kết).
3. **Cuộc gọi Video / Deepfake (`channel: "video_call"`):** Giao diện cuộc gọi video toàn màn hình có luồng hình ảnh/video mô phỏng đối tượng lừa đảo (công an giả, người thân bị Deepfake), hiệu ứng nhiễu sóng/lag khung hình, sóng âm thanh, và cụm nút điều khiển cuộc gọi (Tắt mic, Tắt cam, Kết thúc).
4. **Thư điện tử (`channel: "email"`):** Giao diện trình đọc Email hiện đại. Hiển thị đầy đủ Header (Tên người gửi, Địa chỉ email thực sự `<...>`, Tiêu đề, Nhãn cảnh báo), nội dung HTML của email và danh sách file đính kèm (`.pdf.exe`, `.zip`) hoặc nút CTA giả mạo.

### 2.2. Hệ thống phân loại & Bộ lọc (Filtering)
- Mỗi tình huống phải gắn nhãn **Độ khó (`difficulty`)** gồm 3 mức:
  - `easy` (**Dễ** - Màu `--safe` `#10b981`): Dấu hiệu lừa đảo lộ liễu (sai chính tả, tên miền lạ `.xyz`, đòi tiền trực tiếp).
  - `medium` (**Trung bình** - Màu `--warn` `#f59e0b`): Kịch bản thao túng tâm lý có đầu tư, giả mạo Brandname hoặc giao diện ngân hàng/cơ quan nhà nước.
  - `hard` (**Khó** - Màu `--danger` `#f43f5e`): Tấn công kết hợp công nghệ cao (Deepfake hình ảnh/giọng nói, Email spoofing tinh vi, lừa đảo nhiều bước).
- Trên đầu `#page-lab`, thiết kế thanh bộ lọc kép cho phép lọc đồng thời theo **Loại hình (Tất cả / SMS / Chat App / Video Call / Email)** và **Độ khó (Tất cả / Dễ / Trung bình / Khó)**.

---

## 3. Cơ chế Trải nghiệm Kép trong Từng Tình huống

Mỗi tình huống mô phỏng phải hỗ trợ mượt mà cả 2 cơ chế tương tác sau:

### 3.1. Cơ chế 1: Tìm và Xác định Điểm Bất Thường (Spot the Red Flags)
- Trên giao diện của tình huống (SMS, Chat, Video Call, Email), định nghĩa các vùng chứa dấu hiệu lừa đảo thông qua thuộc tính `data-clue-id`.
- **Hiển thị tiến độ:** Có thanh trạng thái góc trên màn hình mô phỏng: *"Điểm bất thường đã phát hiện: `X / Y`"*.
- **Tương tác:**
  - Khi người dùng click trực tiếp vào đúng vùng bất thường (ví dụ: click vào tên miền giả mạo, địa chỉ email người gửi, vùng viền mặt bị nhòe trong Video Call Deepfake, hoặc yêu cầu chuyển khoản gấp):
    1. Khoanh vùng điểm đó bằng hiệu ứng viền cảnh báo đỏ/vàng phát sáng (`--danger` / `--warn`).
    2. Hiển thị một Tooltip/Popover ngắn gọn ngay tại điểm đó giải thích: **Tên dấu hiệu** + **Vì sao đây là điểm bất thường**.
    3. Tăng bộ đếm `X / Y` và cộng điểm thưởng nhận thức.
  - Có nút **"Gợi ý (Hint)"** làm nhấp nháy nhẹ vùng chứa điểm bất thường nếu người dùng chưa tìm ra.

### 3.2. Cơ chế 2: Tương tác Nhập vai & Cây Quyết định Đa Kết Cục (Interactive Roleplay)
- Người dùng không chỉ quan sát mà trực tiếp điều khiển tình huống thông qua cụm **Lựa chọn hành động (Action Choices)** hiển thị bên dưới hoặc tích hợp ngay trong giao diện (trả lời tin nhắn, bấm vào link trong SMS/Email, nghe máy/tắt máy, yêu cầu xác minh...).
- **Luồng phản hồi động (Multi-step Branching):**
  - Khi người dùng chọn một hành động ở Bước 1, hệ thống cập nhật giao diện theo thời gian thực (ví dụ: hiện tin nhắn trả lời của người dùng -> kẻ lừa đảo hiện trạng thái *"Đang nhập..."* -> tung ra tin nhắn thao túng tâm lý tiếp theo ở Bước 2) kèm các lựa chọn mới.
  - Hỗ trợ nút **"Lùi lại 1 bước (Undo Step)"** và **"Chơi lại từ đầu (Reset)"** để người dùng khám phá các nhánh khác nhau.
- **Hệ thống Đa Kết Cục (Multiple Endings):** Tùy thuộc vào chuỗi lựa chọn và số điểm bất thường đã tìm được, người dùng sẽ dẫn tới 1 trong 3 nhóm kết cục:
  1. **Kết cục An toàn Xuất sắc (`endingType: "safe"`):** Nhận diện đúng thủ đoạn, xử lý tỉnh táo, bảo toàn tài sản và báo cáo cơ quan chức năng.
  2. **Kết cục Rủi ro / Cảnh báo (`endingType: "risky"`):** Không mất tiền nhưng đã lỡ cung cấp một phần thông tin cá nhân hoặc bấm vào link lạ (cần khắc phục ngay).
  3. **Kết cục Sập bẫy / Thiệt hại (`endingType: "trapped"`):** Bị thao túng tâm lý, chuyển tiền cho kẻ gian, cài mã độc chiếm quyền điều khiển hoặc lộ mã OTP.

---

## 4. Popup Tổng Kết Kết Cục Chuẩn Hóa (Outcome Summary Modal)

Ngay khi tình huống chạm tới một nhánh Kết cục (`safe`, `risky`, hoặc `trapped`), hiển thị một Modal Popup chuyên nghiệp (`#lab-outcome-modal`, có `role="dialog"`, `aria-modal="true"`) với cấu trúc **bắt buộc gồm 4 phần nội dung rõ ràng**:

1. **Tiêu đề chính (`title`):**
   - Hiển thị kèm Badge trạng thái màu sắc tương ứng (`--safe` xanh lục, `--warn` vàng cam, hoặc `--danger` đỏ) và thống kê số điểm bất thường người dùng đã tìm được (`X/Y`).
   - *Ví dụ:* `"CẢNH BÁO ĐỎ: BẠN ĐÃ SẬP BẪY MÃ ĐỘC CHIẾM QUYỀN ĐIỀU KHIỂN!"` hoặc `"XUẤT SẮC: BẠN ĐÃ VẠCH TRẦN CUỘC GỌI DEEPFAKE!"`.
2. **Hậu quả (`consequences`):**
   - Mô tả trực diện, thực tế điều gì xảy ra tiếp theo từ quyết định của người dùng (ví dụ: thiệt hại tài chính, mất quyền kiểm soát thiết bị, lộ dữ liệu sinh trắc học, hoặc bảo vệ thành công gia đình).
3. **Việc cần làm ngay (`actionRequired`):**
   - Danh sách các bước hành động cụ thể theo thứ tự ưu tiên nếu tình huống này xảy ra ngoài đời thực (ví dụ: *1. Gọi hotline ngân hàng khóa thẻ khẩn cấp; 2. Ngắt kết nối Internet/Wi-Fi của điện thoại; 3. Trình báo cơ quan Công an gần nhất hoặc qua tổng đài 156*).
4. **Cách phòng tránh (`preventionTips`):**
   - Các nguyên tắc cốt lõi giúp miễn nhiễm với thủ đoạn này trong tương lai, gắn liền với công thức **"3 Không – 2 Phải – 1 Báo cáo"**.

**Các nút hành động ở chân Popup:**
- `Thử lại nhánh khác` (Quay lại bước quyết định trước đó).
- `Chia sẻ tình huống này` (Kích hoạt tính năng Chia sẻ).
- `Chuyển sang tình huống tiếp theo`.

---

## 5. Tính năng Chia sẻ Tình huống & Deep Linking (Shareability)

1. **Deep Linking cho từng Tình huống:**
   - Đồng bộ hóa với Hash Router của website theo định dạng: `#/lab?scenario=<scenario_id>`.
   - Khi người dùng truy cập trực tiếp vào URL `#/lab?scenario=zalo-deepfake-mom`, hệ thống tự động mở phân hệ Phòng Lab và nạp ngay tình huống đó lên màn hình.
2. **Nút "Chia sẻ tình huống" (Share Button):**
   - Đặt ở cả **Thẻ danh sách tình huống**, **Thanh công cụ trên đỉnh màn hình mô phỏng**, và trong **Popup Kết cục**.
   - Khi bấm nút Chia sẻ:
     - Nếu trình duyệt hỗ trợ `navigator.share` (Web Share API trên di động), mở menu chia sẻ hệ thống.
     - Nếu trên máy tính, tự động sao chép đường link Deep Link kèm thông điệp mẫu vào Clipboard:
       `"Tôi vừa thử sức với tình huống lừa đảo [Tên Tình Huống] (Độ khó: [Độ khó]) tại Phòng Lab CySafe Vietnam. Bạn có nhận ra hết các điểm bất thường không? Thử ngay tại: https://cysafe-website.vercel.app/#/lab?scenario=[scenario_id] #CySafeVietnam"`
     - Hiển thị thông báo **Custom Cyber Toast** xác nhận đã sao chép thành công (tuyệt đối không dùng `alert()`).

---

## 6. Cấu trúc Dữ liệu Chuẩn (JSON Schema Mẫu cho Kịch bản)

Hãy thiết kế kho dữ liệu kịch bản (`labScenariosData.js`) tuân thủ cấu trúc chuẩn dưới đây và khởi tạo tối thiểu **8 - 12 tình huống điển hình** phủ đều 4 kênh (SMS, Chat App, Video Call, Email) và 3 mức độ khó:

```javascript
export const LAB_SCENARIOS = [
  {
    id: "sms-brandname-bank",
    title: "Tin nhắn Brandname Ngân hàng báo khóa thẻ",
    channel: "sms", // "sms" | "chat_app" | "video_call" | "email"
    appSubType: "SMS Brandname", // "Zalo" | "Messenger" | "Telegram" | "Gmail" | "FaceTime"
    difficulty: "medium", // "easy" | "medium" | "hard"
    targetGroup: "workers", // "elderly" | "parents" | "workers" | "youth"
    summary: "Nhận được tin nhắn nằm chung luồng SMS thật của ngân hàng thông báo tài khoản bị đăng nhập bất thường kèm đường link xác thực.",
    clues: [
      {
        id: "clue-domain",
        label: "Tên miền giả mạo tinh vi",
        explanation: "Ngân hàng chính thống tại Việt Nam luôn dùng tên miền .com.vn hoặc .vn, tuyệt đối không dùng đuôi .vip, .xyz hay .top."
      },
      {
        id: "clue-urgency",
        label: "Đánh vào tâm lý hoảng loạn, giới hạn thời gian",
        explanation: "Kẻ gian luôn thúc ép 'khóa tài khoản trong 15 phút' để nạn nhân không kịp suy nghĩ hay gọi tổng đài kiểm chứng."
      }
    ],
    initialNode: "step_1",
    nodes: {
      step_1: {
        senderName: "VIETCOMBANK",
        senderMeta: "Tin nhắn văn bản • Hôm nay, 14:32",
        contentHtml: `Thông báo: Tài khoản của quý khách vừa phát sinh giao dịch đáng ngờ trên thiết bị lạ. <span class="lab-clue-target" data-clue-id="clue-urgency">Tài khoản sẽ bị tạm khóa sau 15 phút</span>. Vui lòng truy cập <span class="lab-clue-target" data-clue-id="clue-domain">[https://vietcombank-ibanking.vn-auth.vip](https://vietcombank-ibanking.vn-auth.vip)</span> để hủy giao dịch.`,
        choices: [
          {
            text: "Bấm ngay vào đường link để đăng nhập hủy giao dịch",
            nextNode: "step_2_phishing"
          },
          {
            text: "Không bấm link, mở trực tiếp ứng dụng ngân hàng trên máy hoặc gọi hotline chính thức để kiểm tra",
            outcomeId: "ending_safe"
          },
          {
            text: "Nhắn tin trả lời lại SMS hỏi xem giao dịch ở đâu",
            outcomeId: "ending_risky"
          }
        ]
      },
      step_2_phishing: {
        // Mô phỏng bước tiếp theo khi người dùng lỡ bấm link
        contentHtml: `Giao diện web hiện ra giống hệt ngân hàng và yêu cầu nhập Tên đăng nhập, Mật khẩu và Mã Smart OTP để hủy lệnh chuyển 50.000.000đ.`,
        choices: [
          {
            text: "Nhập đầy đủ mật khẩu và mã OTP để giữ tiền",
            outcomeId: "ending_trapped"
          },
          {
            text: "Nhận thấy URL trên thanh địa chỉ bất thường nên đóng trình duyệt ngay",
            outcomeId: "ending_risky"
          }
        ]
      }
    },
    outcomes: {
      ending_safe: {
        type: "safe",
        title: "PHÒNG THỦ XUẤT SẮC: BẠN ĐÃ VƯỢT QUA BẪY SMS BRANDNAME GIẢ!",
        consequences: "Tài sản và thông tin đăng nhập ngân hàng của bạn được bảo vệ an toàn 100%. Kẻ lừa đảo sử dụng trạm phát sóng BTS giả để chèn tin nhắn vào luồng thật nhưng không thể đánh lừa được bạn.",
        actionRequired: [
          "Chụp màn hình tin nhắn chứa đường link giả mạo.",
          "Phản ánh tin nhắn rác/lừa đảo tới đầu số 156 hoặc 5656 (miễn phí).",
          "Cảnh báo cho người thân về tên miền giả mạo vừa xuất hiện."
        ],
        preventionTips: [
          "Thực hiện nghiêm nguyên tắc '3 Không': Không bấm vào link trong SMS, Không cung cấp mật khẩu/OTP, Không làm theo lời thúc giục.",
          "Luôn kiểm tra biến động số dư trực tiếp trên ứng dụng chính thức của ngân hàng."
        ]
      },
      ending_risky: {
        type: "risky",
        title: "CẢNH BÁO RỦI RO: BẠN ĐÃ TIẾP XÚC VỚI KÊNH CỦA KẺ LỪA ĐẢO!",
        consequences: "Dù bạn chưa mất tiền vì kịp thời dừng lại trước khi nhập OTP, nhưng việc truy cập link lạ hoặc phản hồi đã xác nhận số điện thoại của bạn đang hoạt động và có thể đã làm lộ mật khẩu bước 1.",
        actionRequired: [
          "Mở ngay ứng dụng ngân hàng chính thức và đổi mật khẩu đăng nhập mới.",
          "Xóa lịch sử duyệt web và bộ nhớ đệm (cache) của trình duyệt vừa mở link lạ.",
          "Theo dõi sát biến động tài khoản và báo cáo link độc hại lên cổng ChongLuaDao.vn hoặc NCSC."
        ],
        preventionTips: [
          "Tuyệt đối không tò mò bấm thử vào các đường link nghi vấn dù chỉ để xem giao diện.",
          "Sử dụng công cụ 'Quét Link An Toàn' của CySafe Vietnam trước khi truy cập bất kỳ liên kết lạ nào."
        ]
      },
      ending_trapped: {
        type: "trapped",
        title: "BÁO ĐỘNG ĐỎ: TÀI KHOẢN CỦA BẠN ĐÃ BỊ CHIẾM ĐOẠT!",
        consequences: "Ngay khoảnh khắc bạn nhập mã OTP trên trang web giả mạo, hệ thống tự động của kẻ gian đã dùng chính mã đó để hoàn tất lệnh chuyển toàn bộ số dư trong tài khoản của bạn sang tài khoản rửa tiền.",
        actionRequired: [
          "Gọi NGAY LẬP TỨC tới đường dây nóng khẩn cấp của ngân hàng để yêu cầu đóng băng tài khoản và khóa toàn bộ dịch vụ ngân hàng điện tử.",
          "Lưu lại toàn bộ bằng chứng: Tin nhắn SMS, lịch sử truy cập web, sao kê giao dịch chuyển tiền.",
          "Đến trình báo trực tiếp tại Cơ quan Công an nơi gần nhất để lập hồ sơ phong tỏa tài khoản nhận tiền."
        ],
        preventionTips: [
          "Ghi nhớ nguyên tắc sống còn: Ngân hàng KHÔNG BAO GIỜ gửi đường link yêu cầu khách hàng nhập mật khẩu và mã OTP để 'hủy giao dịch' hay 'nâng cấp bảo mật'.",
          "Mã OTP là chìa khóa cuối cùng để chuyển tiền đi, tuyệt đối không phải là mã để nhận tiền hay hủy lệnh."
        ]
      }
    }
  }
];
```

# 7. Yêu cầu về UI/UX & Accessibility (A11y)
Responsive Design: Khung mô phỏng (.lab-workspace) hiển thị 2 cột trên Desktop (Cột trái: Thông tin tình huống, Tiến độ tìm điểm bất thường, Bộ điều khiển & Nút chia sẻ; Cột phải: Màn hình thiết bị tương tác) và tự động thu gọn thành 1 cột mượt mà trên Mobile.

Accessibility: Toàn bộ nút điều khiển trong Video Call/Chat, nút đóng Popup và các vùng điểm bất thường phải có aria-label rõ ràng và hỗ trợ điều hướng bằng bàn phím (tabindex="0", nhấn Enter/Space để chọn).