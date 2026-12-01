/*
  Bài tin tức lưu ngay trong website (không cần PocketBase).
  Ảnh nằm ở public/brand/posts/<slug>/. Thêm bài mới: thêm một mục vào đầu danh sách `newsPosts`.
  Bài có `inTicker: true` tự hiện lên dải thông tin ở trang chủ.
*/

const base = (import.meta.env?.BASE_URL || '/').replace(/\/$/, '');
const img = (slug, file) => `${base}/brand/posts/${slug}/${file}`;

const slug1 = 'huong-ung-thang-hanh-dong-vi-tre-em-2026';

// Ảnh xen giữa bài: figure(slug, tên ảnh, chú thích)
const figure = (slug, file, caption) => `<figure><img src="${img(slug, file)}" alt="${caption}" /><figcaption>${caption}</figcaption></figure>`;

export const newsPosts = [
	{
		id: slug1,
		slug: slug1,
		title: 'ZikZak cùng Bệnh viện Tai Mũi Họng TP.HCM hưởng ứng Tháng hành động vì trẻ em 2026',
		tag: 'Sự kiện',
		summary: 'Buổi hướng dẫn vẽ tranh bằng đất sét dành cho các em nhỏ đang điều trị và con em cán bộ, viên chức Bệnh viện Tai Mũi Họng TP.HCM, cùng ZikZak.',
		cover: img(slug1, 'cover.jpg'),
		gallery: ['01.jpg', '02.jpg', '03.jpg', '04.jpg'].map((f) => img(slug1, f)),
		color: '#00E1FF',
		inTicker: true,
		showGallery: false, // ảnh đã xen trong bài; gallery chỉ dùng cho ảnh nhỏ trên dải thông tin
		date: '2026-06-26',
		dateLabel: 'Tháng 6/2026', // ngày chính xác bị che trong ảnh nên chỉ ghi tháng
		body: '<p>Nhân Tháng hành động vì trẻ em năm 2026, <strong>Bệnh viện Tai Mũi Họng TP.HCM</strong> và <strong>ZikZak</strong> cùng tổ chức một buổi hoạt động mỹ thuật dành cho các em nhỏ đang điều trị tại bệnh viện và con em bác sĩ, viên chức của bệnh viện.</p>' + figure(slug1, '04.jpg', 'Toàn cảnh buổi hướng dẫn vẽ tranh bằng đất sét tại Bệnh viện Tai Mũi Họng TP.HCM.') + '<h2>Một buổi học vừa học vừa chơi</h2><p>Chương trình do Công đoàn Bệnh viện Tai Mũi Họng thực hiện, hưởng ứng Tháng hành động vì trẻ em của Liên đoàn Lao động Thành phố Hồ Chí Minh. Tại buổi hướng dẫn <em>“Vẽ tranh bằng đất sét”</em>, các em được hai thầy của ZikZak là <strong>thầy Ngô Võ Phong Tiến</strong> và <strong>thầy Trần Thanh Trung</strong> chỉ dẫn từng bước, tự do chọn màu và thể hiện ý tưởng của riêng mình.</p>' + figure(slug1, '03.jpg', 'Thầy Ngô Võ Phong Tiến và thầy Trần Thanh Trung (ZikZak) hướng dẫn các em từng bước làm tranh.') + '<p>Sau phần thực hành, từng bạn nhỏ tự tin cầm tác phẩm của mình lên sân khấu, khoe những bức tranh đầy màu sắc cùng nụ cười rạng rỡ.</p>' + figure(slug1, '01.jpg', 'Các em giới thiệu tác phẩm của mình trên sân khấu.') + figure(slug1, '02.jpg', 'Ảnh lưu niệm cuối buổi cùng hai thầy ZikZak và những bức tranh của các em.') + '<h2>Mong muốn của chương trình</h2><p>Bệnh viện Tai Mũi Họng TP.HCM và ZikZak mong muốn mang đến cho các em một không gian vừa học vừa chơi, nơi sức khỏe được quan tâm và sự sáng tạo được nuôi dưỡng mỗi ngày.</p><ul><li>Một bức tranh đầy sắc màu</li><li>Một nụ cười thật rạng rỡ</li><li>Một tuổi thơ luôn khoẻ mạnh</li></ul><p>Cùng nhau, chúng ta tạo nên một mùa hè ý nghĩa với thật nhiều tiếng cười, sắc màu và những trải nghiệm đáng nhớ dành cho các em. Bởi mỗi đứa trẻ đều xứng đáng được lớn lên trong tình yêu thương, an toàn và hạnh phúc.</p><p>Thay mặt hai thầy và đội ngũ ZikZak, xin cảm ơn Công đoàn Bệnh viện Tai Mũi Họng TP.HCM đã đồng hành, và cảm ơn các em nhỏ đã mang đến một buổi sáng thật nhiều niềm vui.</p>',
	},
];
