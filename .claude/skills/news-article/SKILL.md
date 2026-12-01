---
name: news-article
description: Biến nội dung thô và hình ảnh do người dùng gửi thành bài tin tức ZikZak hoàn chỉnh rồi đăng lên PocketBase (bảng news), tuỳ chọn đưa lên dải thông tin trang chủ. Dùng khi người dùng nhờ viết/đăng bài, tin tức, thông báo, chúc mừng, sự kiện.
---

# Quy trình làm bài tin tức ZikZak

Người dùng chỉ gửi: ý chính + hình ảnh. Việc của bạn là viết thành bài báo chỉnh chu và đăng.

## 1. Thu thập (hỏi tối thiểu, chỉ khi thiếu)
Cần biết: **chuyện gì xảy ra, ai, khi nào, ở đâu**. Nếu thiếu thông tin quan trọng (tên trường, tên giải, ngày), hỏi MỘT lần gọn. Không bịa số liệu, tên người, tên giải, thứ hạng, trích dẫn. Chỗ nào không chắc thì bỏ, hoặc hỏi.
Mặc định: đăng ngay (`published: true`) và lên dải thông tin (`in_ticker: true`) trừ khi người dùng bảo nháp / không lên dải.

## 2. Viết bài (tiếng Việt, giọng ấm áp, chuyên nghiệp, hợp phụ huynh và học viên)
- **title**: ≤ 90 ký tự, nêu sự kiện cụ thể, không giật tít.
- **tag**: 1–3 từ: "Chúc mừng", "Thông báo", "Sự kiện", "Hoạt động lớp", "Tuyển sinh", "Workshop".
- **summary**: 1–2 câu, ≤ 200 ký tự (hiện trên dải thông tin). Tự đủ nghĩa.
- **body** (HTML): đoạn mở đầu trả lời "ai - làm gì - khi nào - ở đâu"; 2–4 mục `<h2>` ngắn; đoạn văn 2–4 câu; dùng `<ul>` khi liệt kê; `<blockquote>` chỉ khi người dùng cung cấp lời trích thật; kết bài bằng một câu mời/cảm ơn/kêu gọi học thử. Không dùng `<h1>`. Chỉ dùng thẻ: p, h2, h3, ul, ol, li, strong, em, blockquote, a, img, figure, figcaption, hr, table.
- **color**: chọn theo chủ đề: #00E070 chúc mừng/thành tích, #0A5CF5 thông báo, #FFE600 ưu đãi/tuyển sinh, #00E1FF sự kiện/workshop, #1A00C8 nhà trường, #B8F03C hoạt động vui.
- **slug**: để trống (tự tạo từ tiêu đề) hoặc đặt ngắn gọn không dấu.

## 3. Xử lý ảnh
- Ảnh người dùng gửi: chọn ảnh đẹp, ngang, rõ nhất làm **cover**; các ảnh còn lại vào **gallery** (đặt tên 01.jpg, 02.jpg… theo thứ tự muốn hiện). Nên có ≥ 2 ảnh gallery để ô tròn trên dải thông tin đẹp.
- Định dạng jpg/png/webp, ≤ 15 MB/ảnh. Nếu là HEIC hoặc quá lớn, chuyển/giảm (vd. `convert` hoặc `sips`/`cwebp`) trước.
- Ảnh có trẻ em: đăng khi người dùng đã gửi chính các ảnh đó cho mục đích này; không thêm ảnh từ nguồn khác.

## 4. Tạo thư mục bài và kiểm tra
Tạo `news-drafts/<slug>/` (đã được gitignore) gồm `article.json` + `cover.*` + `gallery/`. `article.json`:
```json
{ "title": "...", "tag": "...", "summary": "...", "color": "#00E070",
  "in_ticker": true, "published": true, "body": "<p>...</p><h2>...</h2>" }
```
Kiểm tra: `node apps/web/tools/news/publish.mjs news-drafts/<slug> --dry-run`

## 5. Đăng
Cần `PB_URL`, `PB_ADMIN_EMAIL`, `PB_ADMIN_PASSWORD` (tài khoản quản trị PocketBase). Nếu chưa có trong môi trường, xin người dùng qua cơ chế nhập thông tin bảo mật; KHÔNG yêu cầu dán mật khẩu vào chat, không ghi vào file trong repo.
Chạy: `node apps/web/tools/news/publish.mjs news-drafts/<slug>`
(chạy lại cùng slug = cập nhật bài, không tạo trùng). Nếu không kết nối được PocketBase từ môi trường này, đưa người dùng thư mục bài đã chuẩn bị và lệnh trên để họ chạy trên máy có PocketBase.

## 6. Báo lại
Trả lời ngắn: tiêu đề, tóm tắt, đường dẫn `/tin-tuc/<slug>`, có lên dải thông tin hay không, và những chỗ bạn đã tự quyết (màu, nhãn) để họ chỉnh nếu muốn. Muốn sửa: sửa `article.json`/ảnh rồi chạy lại.
