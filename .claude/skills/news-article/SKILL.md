---
name: news-article
description: Biến nội dung thô và hình ảnh do người dùng gửi thành bài tin tức ZikZak hoàn chỉnh rồi đăng lên PocketBase (bảng news), tuỳ chọn đưa lên dải thông tin trang chủ. Dùng khi người dùng nhờ viết/đăng bài, tin tức, thông báo, chúc mừng, sự kiện.
---

# Quy trình làm bài tin tức ZikZak

Người dùng chỉ gửi: ý chính + hình ảnh. Việc của bạn là viết thành bài báo chỉnh chu và đăng.

## 0. Hồ sơ người dùng (nhớ kỹ, chèn vào bài ở chỗ phù hợp)
Người dùng là **Thầy Ngô Võ Phong Tiến**: Giám đốc Trung tâm Mỹ thuật ZikZak; Giảng viên chuyên ngành Thiết kế đồ họa tại Trường Đại học Công nghệ TP.HCM và Trường Đại học Mỹ thuật TP.HCM.
HUTECH ghi thầy là "Họa sĩ Ngô Võ Phong Tiến – Giảng viên Khoa Truyền thông & Thiết kế HUTECH": bài về HUTECH dùng cách ghi này. Bài do bên khác tổ chức (HUTECH…) phải viết lại bằng lời văn riêng và ghi nguồn cuối bài; không chép nguyên văn.
- Bài có thầy tham gia/được nhắc đến: lần nhắc đầu tiên ghi đủ chức danh "Giám đốc Trung tâm Mỹ thuật ZikZak" (bản dài thêm vai trò giảng viên ở đoạn mở bài), các lần sau chỉ gọi "Thầy Tiến"/"Thầy Ngô Võ Phong Tiến". Chức danh giảng viên chỉ dùng khi hợp ngữ cảnh (sự kiện giáo dục, nhà trường, thiết kế, mỹ thuật), không nhồi vào mọi bài.
- Chú thích ảnh có thầy: "Thầy Ngô Võ Phong Tiến, Giám đốc Trung tâm Mỹ thuật ZikZak, …".
- Giáo viên ZikZak khác đã biết: Thầy Trần Thanh Trung. Không tự thêm tên/chức danh người khác khi chưa được cung cấp.
- Người dùng gửi ảnh chụp bản thân ("đây là tôi") thì ghi đúng tên thầy trong chú thích, không nêu chức danh nếu không chắc.

## 0b. Quy ước chữ viết của người dùng
- Không dùng các từ "rạng rỡ", "rực rỡ" (trừ khi nằm trong nguyên văn người dùng cung cấp). "Tháng hành động vì trẻ em" không ghi kèm năm.
- Viết hoa chữ cái đầu: "Cô" và "Thầy" trước tên người (Cô Trần Minh Thúy, Thầy Ngô Võ Phong Tiến) và "Chủ đầu tư". Chữ "thầy cô" nói chung vẫn viết thường.
- Giới thiệu lãnh đạo nhà trường theo thứ tự: Chủ đầu tư, Hiệu trưởng, rồi Phó Hiệu trưởng. Không ghi "từ trái sang" khi thứ tự khác vị trí trong ảnh.
- Người dùng gửi nhiều ảnh: dùng hết, xen giữa bài kèm chú thích; ngày diễn ra chưa biết thì hỏi hoặc ghi tháng.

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
- **Ảnh phải xen giữa bài, mỗi ảnh có chú thích ngắn bên dưới** (một câu mô tả đúng điều thấy trong ảnh, không bịa tên người/số liệu): dùng `<figure><img src alt><figcaption>…</figcaption></figure>` đặt giữa các đoạn văn, rải đều theo mạch bài; trong `newsPosts.js` dùng hàm `figure(slug, 'file.jpg', 'chú thích')` và đặt `showGallery: false`. Ảnh bìa vẫn ở đầu bài.
- Ảnh người dùng gửi: chọn ảnh đẹp, ngang, rõ nhất làm **cover**; các ảnh còn lại vào **gallery** (đặt tên 01.jpg, 02.jpg… theo thứ tự muốn hiện). Nên có ≥ 2 ảnh gallery để ô tròn trên dải thông tin đẹp.
- Định dạng jpg/png/webp, ≤ 15 MB/ảnh. Nếu là HEIC hoặc quá lớn, chuyển/giảm (vd. `convert` hoặc `sips`/`cwebp`) trước.
- Ảnh có trẻ em: đăng khi người dùng đã gửi chính các ảnh đó cho mục đích này; không thêm ảnh từ nguồn khác.

- Chú thích ảnh: chỉ ghi tên người, ngày, địa điểm khi người dùng đã cung cấp hoặc đọc được rõ trong ảnh/giấy tờ. Ảnh nào chưa có thông tin thì chỉ ghi chung, ví dụ "Các bé vui vẻ sáng tạo cùng hội thi…", "Khoảnh khắc đẹp trong buổi lễ"; không đoán ai là ai.
- Trang bài tự giới hạn chiều cao ảnh (680px) nên ảnh dọc không kéo dài bài. Ảnh bìa ưu tiên ảnh ngang, nhiều người, đủ sáng.
- Nhận diện trường qua đồng phục (người dùng xác nhận): bé mặc áo vàng = học sinh Trường Mầm non Nguyễn Thái Bình. Người dùng nói "không cần bổ sung tên" thì giữ chú thích chung, chỉ ghi tên trường khi đã xác nhận được.
- Bé Lăng Phương Nghi (Mầm non 30/4, Giải Nhì bảng C Bitex) mặc váy trắng trong ảnh lễ chúc mừng, đứng cạnh bé Phúc An.
- Bé Trần Phúc An (Mầm non 30/4, Giải Nhất bảng B Bitex) mặc váy vàng trong ảnh lễ chúc mừng tại trường.
- Nhiều ảnh dọc cùng loại (giấy chứng nhận, tranh…): đặt cạnh nhau bằng `figureRow(slug, [[file, chú thích], ...])` trong `newsPosts.js` thay vì từng ảnh chiếm cả bề ngang. Ảnh chụp màn hình bài đăng nguồn chỉ dùng làm tư liệu, không đưa vào bài.

## 3b. Video trong bài (tự phát khi người xem kéo tới)
- Trong mục `newsPosts` thêm `videos: [{ youtube: 'MÃ_VIDEO', caption: '…', title: '…' }]` (hoặc `{ src: '/brand/posts/<slug>/video.mp4', poster: '…jpg', … }` cho tệp video nhỏ), và trong `body` đặt một đoạn `<p>[[video]]</p>` đúng chỗ muốn hiện (`[[video 2]]` cho video thứ hai).
- Video tự phát khi kéo tới, tự dừng khi kéo đi. Âm thanh: trình duyệt chỉ cho tự bật tiếng khi người xem đã chạm/bấm vào trang; chưa chạm thì video chạy tắt tiếng và tự bật tiếng ngay lần chạm/bấm đầu tiên (không bật lại nếu họ đã tự bấm "Tắt tiếng"). Không có cách nào ép bật tiếng khi chưa có tương tác.
- KHÔNG dùng link Google Drive: Drive không cho website tự phát/điều khiển. Video nên đưa lên YouTube (chế độ "Không công khai" hoặc công khai) rồi lấy mã sau `v=`; tệp mp4 chỉ dùng khi nhỏ (< ~20 MB).
- Môi trường cloud này không truy cập được drive.google.com; không xem được nội dung video, nên phải xin người dùng tóm tắt nội dung/lời thoại, không tự bịa.

## 4. Đăng bài (mặc định: lưu thẳng trong website, không cần PocketBase)
1. Chép ảnh vào `apps/web/public/brand/posts/<slug>/`: `cover.jpg` + `01.jpg`, `02.jpg`… (gallery).
2. Thêm một mục vào ĐẦU mảng `newsPosts` trong `apps/web/src/site/data/newsPosts.js` (xem mục mẫu có sẵn): id, slug, title, tag, summary, cover, gallery, color, inTicker, date (YYYY-MM-DD), body (HTML). Nếu không biết ngày chính xác, đặt thêm `dateLabel: 'Tháng 6/2026'`.
3. Chạy `cd apps/web && npx eslint src/site/data/newsPosts.js && npx vite build`, xem thử bằng trình duyệt nếu cần.
4. Commit và push lên nhánh đang làm việc. Bài hiện sau khi người dùng merge và deploy. Không tạo PR nếu chưa được yêu cầu.

## 4b. Cách khác: đăng qua PocketBase (chỉ khi người dùng có server PocketBase và yêu cầu)
Tạo `news-drafts/<slug>/` (đã gitignore) gồm `article.json` + `cover.*` + `gallery/`, kiểm tra bằng
`node apps/web/tools/news/publish.mjs news-drafts/<slug> --dry-run`, rồi đăng với `PB_URL`, `PB_ADMIN_EMAIL`, `PB_ADMIN_PASSWORD` (xin qua khung nhập bảo mật, không bao giờ nhận mật khẩu trong chat). Bài từ PocketBase trùng slug sẽ ưu tiên hơn bài trong website.

## 6. Báo lại
Trả lời ngắn: tiêu đề, tóm tắt, đường dẫn `/tin-tuc/<slug>`, có lên dải thông tin hay không, và những chỗ bạn đã tự quyết (màu, nhãn) để họ chỉnh nếu muốn. Muốn sửa: sửa `article.json`/ảnh rồi chạy lại.
