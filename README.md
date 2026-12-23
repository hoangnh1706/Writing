# WriteWise — ENW493c

Ứng dụng luyện IELTS Writing Task 2 và thi thử ENW493c với React, Vite và Tailwind CSS. Có thể luyện viết và xem bài mẫu mà không cần API Key.

## Chạy trên máy cá nhân

Dùng Node.js 24 và npm. Trong PowerShell chạy các lệnh sau.

```powershell
git clone https://github.com/hoangnh1706/Writing.git
cd Writing
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Mở địa chỉ Vite in ra, thường là http://127.0.0.1:5173. Giữ nguyên địa chỉ và cổng để đọc lại dữ liệu. Nếu đã cài thư viện, bỏ qua bước npm ci.

## Luyện viết

- Chọn **Kho đề** để lọc môn, năm và dạng gần nhất. Có thể chọn **Nhập đề riêng** ở chân cột trái. Kéo thanh giữa hai cột hoặc chọn nó và dùng phím mũi tên. Bấm biểu tượng thu gọn để dành toàn màn hình cho bài viết.
- Bấm **Bắt đầu** để tính 40 phút. Hết giờ vẫn có thể viết và nộp. Tải lại trang hoặc chuyển đề sẽ đặt lại giờ. Mốc IELTS là 250 từ. Bộ đếm coi từ có dấu nối hoặc dấu nháy giữa hai chữ là một từ.
- Mở **Dùng thử → Dùng thử với dữ liệu mẫu** để xem gợi ý, dàn bài và chấm thử bài có sẵn. Nếu sửa mẫu, có thể lưu thành bản riêng. Điểm minh họa cố định chỉ dành cho bài mẫu gốc.
- Khi dùng AI, bấm **Phân tích đề**, xem ý tưởng và dàn bài, viết rồi chọn **Nộp bài & Chấm điểm**. Điểm luyện tập là trung bình bốn tiêu chí, làm tròn đến 0,5 gần nhất. Đây là ước lượng để ôn tập.

Ở tab **Ý tưởng** và **Từ vựng**, đánh dấu các gợi ý bạn muốn dùng rồi chọn **Đã chọn** để lọc theo từng đề.

## Kết nối AI

1. Tạo khóa ở [Google AI Studio](https://aistudio.google.com/apikey) hoặc [OpenAI Platform](https://platform.openai.com/api-keys). Kiểm tra hạn mức, quyền truy cập model và chi phí của tài khoản.
2. Mở biểu tượng bánh răng, chọn nhà cung cấp, dán API Key và lưu. Có thể sửa tên model nếu tài khoản dùng model khác hỗ trợ JSON Schema.
3. Nếu bật lưu khóa, đặt mật khẩu riêng từ 8 ký tự. Mở lại Cài đặt sau khi tải lại để giải mã. Quên mật khẩu thì nhập lại khóa mới. Bỏ chọn lưu để dùng trong bộ nhớ của trang hiện tại.

Khóa được mã hóa bằng AES-GCM với khóa dẫn xuất qua PBKDF2 trước khi lưu vào localStorage. Khi mở khóa, mã JavaScript trên trang vẫn có thể đọc khóa trong bộ nhớ. Chỉ chạy trên máy tin cậy, dùng localhost hoặc HTTPS. Nếu triển khai dịch vụ cho nhiều người, nên dùng máy chủ trung gian để bảo vệ khóa dịch vụ. Không đưa khóa dùng chung vào mã nguồn.

Đề và bài được gửi trực tiếp cho nhà cung cấp đã chọn khi yêu cầu AI. Bản nháp, phân tích và lịch sử lưu cục bộ dưới dạng văn bản, không đồng bộ giữa các máy. Có thể xóa từng bài trong Lịch sử. Xóa dữ liệu trang sẽ mất cả lịch sử và khóa đã lưu.

## Dữ liệu và mã nguồn

- `src/bank.js` chứa 30 lượt đề từ 22 ảnh rời và 8 đề bổ sung trong ENW493c.docx. Có 12 đề ENW493c năm 2025–2026 và 18 đề ENW492c năm 2023–2025. Giữ riêng các lượt trùng đề. Bốn ảnh ghi SU26 và SP26 (FE và RE). Ba ảnh đầu không ghi mã kỳ nên tạm xếp vào FA26 theo thứ tự trong tài liệu, chưa xác định FE/RE. Ảnh FA25 RE bổ sung đề bảo vệ môi trường. Một số đề cũ dạng so sánh hoặc nguyên nhân và hệ quả chỉ được xếp vào nhóm IELTS gần nhất.
- `src/main.jsx` quản lý trình soạn thảo, đồng hồ, lưu nháp và luồng luyện viết.
- `src/Panels.jsx` chứa kho đề, cài đặt, gợi ý và báo cáo.
- `src/ai.js` chứa hai system prompt, JSON Schema, kiểm tra phản hồi và kết nối hai API.
- `src/vault.js` mã hóa khóa. `src/demo.js` chứa ví dụ ngoại tuyến. `src/style.css` định nghĩa bố cục responsive.
- `npm.cmd run build` tạo bản tĩnh trong dist. Để chạy kiểm thử, mở Chrome đã cài trên máy qua Playwright bằng `npm.cmd test` khi Vite đang nghe tại 127.0.0.1 cổng 5173. Bộ thử dùng phản hồi giả lập, không gọi AI thật.

Tài liệu tham khảo [OpenAI Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) và [Gemini generateContent](https://ai.google.dev/api/generate-content).

## Thi thử ENW493c

Chọn **Thi thử** và một trong 12 đề ENW493c. FA26 và SU26 yêu cầu 350–400 từ, SP26 yêu cầu 450–500 từ. Fall và Summer 2025 yêu cầu 450–500 từ. Spring và Spring RE 2025 yêu cầu 350–400 từ. Bấm **Bắt đầu thi** để mở đề và bắt đầu 60 phút liên tục. Không đổi đề hay xem gợi ý trong lúc thi. Khi đóng trang, thời hạn vẫn giữ nguyên. Mở lại cùng trình duyệt sau hạn sẽ tự nộp vào Lịch sử. Bài thi có thể nộp sớm và chấm riêng sau đó. Mỗi lần thi nên dùng một tab.

## Gemini trên máy Windows đã cấu hình

Bản chạy bằng npm run dev tại http://127.0.0.1:5173 dùng kết nối Gemini cục bộ nếu có tệp .writewise-gemini.dpapi ở thư mục cha và chạy đúng tài khoản Windows. Mã máy chủ trong gemini-local.js mở khóa khi cần. Khóa này không nằm trong dist. Chỉ chạy máy chủ ở localhost. Mở Cài đặt để chuyển sang khóa cá nhân khác. Khi thu hồi khóa cũ tại Google, kết nối cục bộ dùng khóa cũ cũng ngừng hoạt động. Không gửi ảnh khóa hoặc chia sẻ tệp khóa.

## Luyện lập luận

Chọn **Cách viết · CAR & Paraphrase** bên trái để học chuyển từ loại, phát triển một ý qua bối cảnh, cơ chế, hệ quả, ví dụ và liên hệ đề. Ba đề luyện bổ sung dựa trên ghi chú The Forum Center. Phần phân tích và chấm AI cũng dùng cách này. CAR là kỹ thuật luyện tập, không phải tiêu chí chấm riêng.

Chạy node tests/exam.mjs khi máy chủ đang hoạt động để kiểm tra cả 12 đề, mốc từ, thời hạn và lịch sử.


## Tự chuyển Gemini khi gặp lỗi

Kết nối Gemini trên Windows mặc định ưu tiên Hydrogen → Helium → 3.8 Flash khi phân tích, Helium → Hydrogen → 3.8 Flash khi chấm. Khi bạn đổi model trong nhóm ba model này, model đã chọn được thử đầu tiên. Nếu chọn một model ngoài nhóm hoặc OpenAI, ứng dụng chỉ dùng model đã chọn. Không tự chuyển sang Carbon hay Neon.

Mỗi model được thử tối đa một lần. Lỗi hạn mức 429 khiến ứng dụng tạm bỏ qua model đó trong 60 giây ở phiên hiện tại. Đồng hồ chờ tổng cộng là 45 giây khi phân tích và 180 giây khi chấm. Hủy yêu cầu hoặc lỗi xác thực sẽ dừng chuỗi. Gói thanh toán của dự án Google quyết định chi phí thực tế. Chạy node tests/fallback.mjs để thử bằng phản hồi mô phỏng.
