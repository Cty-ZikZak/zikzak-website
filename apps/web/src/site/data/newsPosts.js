/*
  Bài tin tức lưu ngay trong website (không cần PocketBase).
  Ảnh nằm ở public/brand/posts/<slug>/. Thêm bài mới: thêm một mục vào đầu danh sách `newsPosts`.
  Bài có `inTicker: true` tự hiện lên dải thông tin ở trang chủ.
*/

const base = (import.meta.env?.BASE_URL || '/').replace(/\/$/, '');
const img = (slug, file) => `${base}/brand/posts/${slug}/${file}`;

const slug2 = 'ky-niem-20-nam-truong-mam-non-mat-troi-be-con';
const slug3 = 'hutech-career-compass-2027-tap-1';
const slug4 = 'net-ve-xanh-mam-non-co-giang';
const slug5 = 'be-ve-sang-tao-cung-bitex-mai-ha-anh';
const slug6 = 'mam-non-30-4-bitex-giai-nhat-giai-nhi';
const slug7 = 'chon-tranh-bitex-phuong-sai-gon';
const slug1 = 'huong-ung-thang-hanh-dong-vi-tre-em-2026';

// Hàng ảnh cạnh nhau: figureRow(slug, [[tên ảnh, chú thích], ...])
const figureRow = (slug, items) => `<div class="zz-figrow">${items.map(([file, caption]) => figure(slug, file, caption)).join('')}</div>`;

// Ảnh xen giữa bài: figure(slug, tên ảnh, chú thích)
const figure = (slug, file, caption) => `<figure><img src="${img(slug, file)}" alt="${caption}" /><figcaption>${caption}</figcaption></figure>`;

export const newsPosts = [
	{
		id: slug3,
		slug: slug3,
		title: 'HUTECH Career Compass 2027 – Tập\u00A01: Truyền thông, Thiết kế, Nghệ thuật',
		tag: 'Hướng nghiệp',
		summary: 'Họa sĩ Ngô Võ Phong Tiến là diễn giả phiên livestream hướng nghiệp “Từ đam mê bứt phá thành sự nghiệp tỏa sáng” do HUTECH tổ chức.',
		cover: img(slug3, 'cover.jpg'),
		gallery: ['01.jpg'].map((f) => img(slug3, f)),
		color: '#0A5CF5',
		inTicker: true,
		showGallery: false,
		date: '2026-10-23',
		videos: [{ youtube: 'PNao21jfMN4', title: 'HUTECH Career Compass 2027 – Tập 1: Truyền thông – Thiết kế – Nghệ thuật' }],
		body: '<p>Mở màn chuỗi livestream hướng nghiệp <strong>“HUTECH Career Compass 2027 – Hiểu mình, hiểu nghề, chọn đúng tương lai”</strong> của Trường Đại học Công nghệ TP.HCM (HUTECH) là phiên dành cho lĩnh vực <strong>Truyền thông – Thiết kế – Nghệ thuật</strong>, với chủ đề <em>“Từ đam mê bứt phá thành sự nghiệp tỏa sáng”</em>. Họa sĩ <strong>Ngô Võ Phong Tiến</strong> – Giám đốc Trung tâm Mỹ thuật ZikZak, Giảng viên Khoa Truyền thông &amp; Thiết kế HUTECH – là một trong những diễn giả đồng hành cùng chương trình.</p><p>[[video]]</p><h2>Chuỗi 6 phiên livestream hướng nghiệp</h2><p>“HUTECH Career Compass 2027” gồm sáu phiên livestream hướng nghiệp theo từng lĩnh vực đào tạo. Mở màn là nhóm ngành được rất nhiều bạn trẻ quan tâm: truyền thông, thiết kế và nghệ thuật – điểm hẹn dành cho những bạn yêu thích sáng tạo và đang muốn khám phá con đường nghề nghiệp phù hợp.</p><h2>Dành cho những bạn yêu sáng tạo</h2><p>Nếu bạn thích kể chuyện bằng hình ảnh, âm thanh, ngôn ngữ hay nghệ thuật, phiên livestream này giúp học sinh THPT “zoom cận cảnh” thế giới nghề nghiệp phía sau những lĩnh vực đầy màu sắc ấy: từ việc nhận diện năng khiếu, hiểu đặc thù ngành học, đến khám phá cơ hội nghề nghiệp và cách phát triển bản thân trong môi trường sáng tạo. Mục tiêu là giúp các bạn trả lời câu hỏi: <em>“Đam mê của mình có thể đi xa đến đâu?”</em></p><h2>Các diễn giả</h2><ul><li>Nhạc sĩ Nguyễn Sỹ Luân – Phó Viện trưởng Viện Văn hóa – Nghệ thuật – Thể thao</li><li>ThS. Huỳnh Nguyễn Kim Phượng – Giám đốc Chương trình đào tạo Quan hệ công chúng</li><li>ThS. Nguyễn Tăng Minh</li><li>Họa sĩ Ngô Võ Phong Tiến – Giảng viên Khoa Truyền thông &amp; Thiết kế HUTECH</li></ul>' + figure(slug3, '01.jpg', 'Họa sĩ Ngô Võ Phong Tiến tại phiên livestream.') + '<h2>Thông tin chương trình</h2><ul><li><strong>Thời gian:</strong> 19h00, Thứ Sáu, ngày 23/10/2026</li><li><strong>Phát sóng:</strong> Fanpage, TikTok và YouTube của HUTECH</li></ul><p>ZikZak xin cảm ơn HUTECH đã tổ chức một chương trình hướng nghiệp ý nghĩa dành cho các bạn trẻ yêu sáng tạo, và rất vui khi được góp một tiếng nói từ thực tế giảng dạy và làm nghề.</p><p><em>Nguồn thông tin chương trình: HUTECH – Trường Đại học Công nghệ TP.HCM.</em></p>',
	},
	{
		id: slug2,
		slug: slug2,
		title: 'Trường Mầm non Mặt Trời Bé Con – 20\u00A0năm ngày ấy, bây giờ',
		tag: 'Sự kiện',
		summary: 'Lễ kỷ niệm 20 năm thành lập Trường Mầm non Mặt Trời Bé Con rộn ràng sắc màu với những tiết mục của thầy cô, các bé và sự chung vui của ZikZak.',
		cover: img(slug2, 'cover.jpg'),
		gallery: ['04.jpg', '06.jpg', '07.jpg'].map((f) => img(slug2, f)),
		color: '#FFE600',
		inTicker: true,
		showGallery: false,
		date: '2026-11-20',
		body: '<p>Giữa không khí rộn ràng của ngày 20/11 tri ân thầy cô, <strong>Trường Mầm non Mặt Trời Bé Con</strong> long trọng tổ chức lễ kỷ niệm <strong>20 năm thành lập trường (2006 – 2026)</strong>, đồng thời chào mừng Ngày Nhà giáo Việt Nam 20/11. <strong>Thầy Ngô Võ Phong Tiến</strong> – Giám đốc Trung tâm Mỹ thuật ZikZak, giảng viên chuyên ngành Thiết kế đồ họa tại Trường Đại học Công nghệ TP.HCM và Trường Đại học Mỹ thuật TP.HCM – đã có mặt tại buổi lễ với tư cách đại diện ZikZak để chung vui cùng ban giám hiệu, quý thầy cô và các em nhỏ.</p>' + figure(slug2, '01.jpg', 'Thầy Ngô Võ Phong Tiến, Giám đốc Trung tâm Mỹ thuật ZikZak, cùng quý đại biểu trong buổi lễ.') + '<h2>Hai mươi năm – ngày ấy, bây giờ</h2><p>Hai mươi năm là chặng đường dài của biết bao thế hệ thầy cô và học sinh gắn bó với mái trường mầm non. Dưới sân khấu ngập sắc xanh – vàng của bóng bay, dòng chữ <em>“2006 – Ngày ấy, 2026 – Bây giờ”</em> như nhắc nhớ về một hành trình bền bỉ gieo những hạt mầm đầu đời cho trẻ thơ.</p><p>Đồng hành cùng ngôi trường trên chặng đường ấy là Ban lãnh đạo nhà trường: <strong>Cô Trần Minh Thúy</strong> – Chủ đầu tư, <strong>Cô Lê Thị Ngọc Hà</strong> – Hiệu trưởng và <strong>Cô Đỗ Thị Kim Chi</strong> – Phó Hiệu trưởng.</p>' + figure(slug2, '08.jpg', 'Cô Trần Minh Thúy, Chủ đầu tư nhà trường, phát biểu tại buổi lễ.') + '' + figure(slug2, '07.jpg', 'Ban lãnh đạo nhà trường: Cô Trần Minh Thúy – Chủ đầu tư, Cô Lê Thị Ngọc Hà – Hiệu trưởng và Cô Đỗ Thị Kim Chi – Phó Hiệu trưởng.') + '<h2>Sắc màu từ những tiết mục văn nghệ</h2><p>Điểm nhấn của buổi lễ là những tiết mục múa đầy sắc màu: các bé mầm non xinh xắn trong váy trắng – xanh, tay cầm những đóa hoa vàng tươi bên cô giáo duyên dáng trong tà áo dài, rồi điệu múa sen của các cô giáo với những đóa sen đỏ thắm. Mỗi tiết mục là một lời tri ân gửi đến thầy cô và là món quà các cô trò dành cho ngôi trường thân yêu.</p>' + figure(slug2, '04.jpg', 'Các bé mầm non cùng cô giáo trong tiết mục múa chào mừng.') + '' + figure(slug2, '05.jpg', 'Điệu múa sen của các cô giáo trong tà áo dài vàng.') + '<p>Chiếc bánh kỷ niệm với những đóa hoa xanh dịu dàng, mang dấu mốc 2006 – 2026, càng làm không khí buổi lễ thêm ấm áp.</p>' + figure(slug2, '06.jpg', 'Chiếc bánh kỷ niệm 20 năm thành lập Trường Mầm non Mặt Trời Bé Con.') + '<h2>ZikZak chung vui cùng thầy cô</h2><p>Những ngày 20/11 luôn là dịp để mỗi người nhìn lại và nói lời cảm ơn những người thầy, người cô đã lặng thầm dìu dắt các em. Với ZikZak – nơi cũng đồng hành cùng trẻ nhỏ qua từng buổi học vẽ – được hiện diện trong một ngày vui như vậy là niềm vinh dự và là nguồn động viên lớn.</p>' + figure(slug2, '02.jpg', 'Thầy Ngô Võ Phong Tiến trên sân khấu lễ kỷ niệm 20 năm thành lập trường.') + '' + figure(slug2, '03.jpg', 'Khoảnh khắc đẹp của Thầy Ngô Võ Phong Tiến bên phông nền lễ kỷ niệm.') + '<p>ZikZak xin gửi lời chúc mừng đến Ban giám hiệu, quý thầy cô và toàn thể phụ huynh, học sinh Trường Mầm non Mặt Trời Bé Con nhân dịp kỷ niệm 20 năm thành lập trường. Chúc ngôi trường luôn là mái nhà ấm áp, nơi mỗi em bé được yêu thương và lớn lên thật hạnh phúc.</p>',
	},
	{
		id: slug1,
		slug: slug1,
		title: 'Hưởng ứng Tháng hành động vì trẻ em cùng Bệnh viện Tai Mũi Họng',
		tag: 'Sự kiện',
		summary: 'Buổi hướng dẫn vẽ tranh bằng đất sét dành cho các em nhỏ đang điều trị và con em cán bộ, viên chức Bệnh viện Tai Mũi Họng TP.HCM, cùng ZikZak.',
		cover: img(slug1, 'cover.jpg'),
		gallery: ['01.jpg', '02.jpg', '03.jpg', '04.jpg'].map((f) => img(slug1, f)),
		color: '#00E1FF',
		inTicker: true,
		showGallery: false, // ảnh đã xen trong bài; gallery chỉ dùng cho ảnh nhỏ trên dải thông tin
		date: '2026-06-26',
		dateLabel: 'Tháng 6/2026', // ngày chính xác bị che trong ảnh nên chỉ ghi tháng
		body: '<p>Nhân Tháng hành động vì trẻ em, <strong>Bệnh viện Tai Mũi Họng TP.HCM</strong> và <strong>ZikZak</strong> cùng tổ chức một buổi hoạt động mỹ thuật dành cho các em nhỏ đang điều trị tại bệnh viện và con em bác sĩ, viên chức của bệnh viện.</p>' + figure(slug1, '04.jpg', 'Toàn cảnh buổi hướng dẫn vẽ tranh bằng đất sét tại Bệnh viện Tai Mũi Họng TP.HCM.') + '<h2>Một buổi học vừa học vừa chơi</h2><p>Chương trình do Công đoàn Bệnh viện Tai Mũi Họng thực hiện, hưởng ứng Tháng hành động vì trẻ em của Liên đoàn Lao động Thành phố Hồ Chí Minh. Tại buổi hướng dẫn <em>“Vẽ tranh bằng đất sét”</em>, các em được hai thầy của ZikZak là <strong>Thầy Ngô Võ Phong Tiến</strong> (Giám đốc Trung tâm Mỹ thuật ZikZak) và <strong>Thầy Trần Thanh Trung</strong> chỉ dẫn từng bước, tự do chọn màu và thể hiện ý tưởng của riêng mình.</p>' + figure(slug1, '03.jpg', 'Thầy Ngô Võ Phong Tiến và Thầy Trần Thanh Trung (ZikZak) hướng dẫn các em từng bước làm tranh.') + '<p>Sau phần thực hành, từng bạn nhỏ tự tin cầm tác phẩm của mình lên sân khấu, khoe những bức tranh đầy màu sắc cùng nụ cười hồn nhiên.</p>' + figure(slug1, '01.jpg', 'Các em giới thiệu tác phẩm của mình trên sân khấu.') + figure(slug1, '02.jpg', 'Ảnh lưu niệm cuối buổi cùng hai thầy ZikZak và những bức tranh của các em.') + '<h2>Mong muốn của chương trình</h2><p>Bệnh viện Tai Mũi Họng TP.HCM và ZikZak mong muốn mang đến cho các em một không gian vừa học vừa chơi, nơi sức khỏe được quan tâm và sự sáng tạo được nuôi dưỡng mỗi ngày.</p><ul><li>Một bức tranh đầy sắc màu</li><li>Một nụ cười thật rạng rỡ</li><li>Một tuổi thơ luôn khoẻ mạnh</li></ul><p>Cùng nhau, chúng ta tạo nên một mùa hè ý nghĩa với thật nhiều tiếng cười, sắc màu và những trải nghiệm đáng nhớ dành cho các em. Bởi mỗi đứa trẻ đều xứng đáng được lớn lên trong tình yêu thương, an toàn và hạnh phúc.</p><p>Thay mặt hai thầy và đội ngũ ZikZak, xin cảm ơn Công đoàn Bệnh viện Tai Mũi Họng TP.HCM đã đồng hành, và cảm ơn các em nhỏ đã mang đến một buổi sáng thật nhiều niềm vui.</p>',
	},
	{
		id: slug4,
		slug: slug4,
		title: 'Mầm non Cô Giang tỏa sáng tại Hội thi “Nét vẽ xanh” Cầu Ông Lãnh',
		tag: 'Chúc mừng',
		summary: 'Ba học sinh Trường Mầm non Cô Giang được ghi nhận ở vòng sơ khảo, bé Bạch Lê Thiên Phú đạt Giải Khuyến khích cấp Thành phố với tranh “Cùng nhau vượt qua mưa giông”.',
		cover: img(slug4, 'cover.jpg'),
		gallery: ['01.jpg', '02.jpg'].map((f) => img(slug4, f)),
		color: '#00E070',
		inTicker: true,
		showGallery: false,
		date: '2026-07-19',
		body: '<p>Niềm đam mê hội họa cùng sự tự tin thể hiện ý tưởng đã mang đến những thành tích đáng tự hào cho học sinh <strong>Trường Mầm non Cô Giang</strong> – trường đối tác của ZikZak – tại Hội thi <strong>“Nét vẽ xanh”</strong> năm học 2025 – 2026 do phường Cầu Ông Lãnh (TP. Hồ Chí Minh) tổ chức.</p>' + figure(slug4, '01.jpg', 'Tác phẩm “Cùng nhau vượt qua mưa giông” của bé Bạch Lê Thiên Phú, lớp Lá 2, đạt Giải Khuyến khích cấp Thành phố.') + '<h2>Ba bạn nhỏ được ghi nhận ở vòng sơ khảo</h2><p>Nhà trường vinh dự có ba học sinh đạt kết quả tốt tại vòng sơ khảo của hội thi:</p><ul><li><strong>Bé Nguyễn Song Trọng Phúc</strong> – lớp Lá 1</li><li><strong>Bé Bạch Lê Thiên Phú</strong> – lớp Lá 2</li><li><strong>Bé Lưu Phùng Gia An</strong> – lớp Lá 3</li></ul><p>Các bé được Trung tâm Cung ứng dịch vụ công phường Cầu Ông Lãnh trao giấy chứng nhận ngày 28/5/2026 vì đã tham gia tích cực và đạt kết quả tốt tại vòng sơ khảo.</p>' + figureRow(slug4, [['03.jpg', 'Giấy chứng nhận của bé Nguyễn Song Trọng Phúc, lớp Lá 1.'], ['04.jpg', 'Giấy chứng nhận của bé Bạch Lê Thiên Phú, lớp Lá 2.'], ['05.jpg', 'Giấy chứng nhận của bé Lưu Phùng Gia An, lớp Lá 3.']]) + '<h2>Giải Khuyến khích cấp Thành phố cho bé Thiên Phú</h2><p>Đặc biệt, bé <strong>Bạch Lê Thiên Phú</strong> đã xuất sắc đạt <strong>Giải Khuyến khích</strong> của Hội thi “Nét vẽ xanh” cấp Thành phố với tác phẩm <em>“Cùng nhau vượt qua mưa giông”</em>. Đó là thành tích đáng tự hào, ghi nhận sự sáng tạo và nỗ lực của bé, cùng sự tận tâm hướng dẫn của quý Cô giáo và sự đồng hành của gia đình.</p><h2>Ngày hội Môi trường xanh Cầu Ông Lãnh</h2><p>Ngày 19/7/2026, lễ trao giải Hội thi “Nét vẽ xanh” phường Cầu Ông Lãnh diễn ra trong khuôn khổ <strong>Ngày hội Môi trường xanh Cầu Ông Lãnh</strong>, hưởng ứng ngày cao điểm <em>“Tự hào bản sắc – Lan tỏa nét đẹp Việt”</em>. Các bạn nhỏ lên sân khấu nhận quà và giấy chứng nhận trong niềm vui của thầy cô, phụ huynh và các em.</p>' + figure(slug4, '02.jpg', 'Các bé vui vẻ sáng tạo cùng Hội thi “Nét vẽ xanh”.') + '<p>Thành tích hôm nay không chỉ là niềm vui của các em mà còn là động lực để Trường Mầm non Cô Giang tiếp tục tạo môi trường học tập, vui chơi và trải nghiệm, giúp trẻ phát huy năng khiếu, nuôi dưỡng tâm hồn nghệ thuật và mạnh dạn thể hiện bản thân.</p><p>ZikZak xin chúc mừng các con đã đạt được những kết quả đáng khích lệ. Chúc các con luôn giữ vững niềm yêu thích hội họa, tiếp tục học tập, sáng tạo và gặt hái thêm nhiều thành công trên những sân chơi bổ ích phía trước!</p><p><em>Nguồn thông tin hội thi: Mặt trận phường Cầu Ông Lãnh – TP. Hồ Chí Minh.</em></p>',
	},
	{
		id: slug5,
		slug: slug5,
		title: 'Giải Ba cấp Thành phố “Bé vẽ sáng tạo cùng Bitex” cho bé Mai Hà Anh',
		tag: 'Chúc mừng',
		summary: 'Bé Mai Hà Anh, lớp Chồi 1 Trường Mầm non Nguyễn Thái Bình (phường Bến Thành), đạt Giải Ba cấp Thành phố tại Ngày hội “Bé vẽ sáng tạo cùng Bitex” năm học 2025 – 2026.',
		cover: img(slug5, 'cover.jpg'),
		gallery: ['01.jpg', '02.jpg'].map((f) => img(slug5, f)),
		color: '#00E1FF',
		inTicker: true,
		showGallery: false,
		date: '2026-05-13',
		body: '<p>Sáng ngày 13/5/2026, học sinh các cơ sở giáo dục mầm non phường Bến Thành tham gia <strong>Ngày hội “Bé vẽ sáng tạo cùng Bitex”</strong> dành cho giáo dục mầm non Thành phố, năm học 2025 – 2026, do Sở Giáo dục và Đào tạo TP. Hồ Chí Minh tổ chức. Các bé đã xuất sắc mang về nhiều giải cao, trong đó có <strong>Giải Ba cấp Thành phố</strong> của bé Mai Hà Anh, học viên nhỏ của ZikZak.</p>' + figure(slug5, '02.jpg', 'Các bé giới thiệu tác phẩm của mình tại ngày hội.') + '<h2>Ngày hội Bé vẽ sáng tạo cùng Bitex</h2><p>Đây là sân chơi mỹ thuật dành cho các bé mầm non trên toàn Thành phố, được tổ chức lần thứ V trong năm học 2025 – 2026, với sự đồng hành tổ chức và tài trợ của Bitex và Smart Kids. Tại ngày hội, các bé được tự do thể hiện óc sáng tạo, trí tưởng tượng và tình yêu dành cho thiên nhiên, cuộc sống qua những bức tranh đầy màu sắc.</p>' + figure(slug5, '03.jpg', 'Niềm vui của các bé và cô giáo Trường Mầm non Nguyễn Thái Bình tại Ngày hội Bé vẽ sáng tạo cùng Bitex.') + '<h2>Giải Ba cấp Thành phố của bé Mai Hà Anh</h2><p>Trong số các bé của phường Bến Thành, <strong>bé Mai Hà Anh</strong> – lớp Chồi 1, Trường Mầm non Nguyễn Thái Bình – đã xuất sắc giành <strong>Giải Ba cấp Thành phố</strong> tại hội thi. Đó là thành quả của sự yêu thích hội họa, sự chăm chỉ của bé cùng sự đồng hành của quý Cô giáo và gia đình.</p>' + figureRow(slug5, [['01.jpg', 'Bé Mai Hà Anh (Trường Mầm non Nguyễn Thái Bình) tại Ngày hội Bé vẽ sáng tạo cùng Bitex.'], ['04.jpg', 'Các bé và cô giáo chụp ảnh lưu niệm tại ngày hội.']]) + '<h2>Những khoảnh khắc đáng nhớ</h2><p>Bên cạnh những tác phẩm, ngày hội còn để lại nhiều khoảnh khắc vui nhộn khi các bé chụp ảnh cùng thầy cô, khách mời và chú khủng long xanh – linh vật của chương trình.</p>' + figureRow(slug5, [['05.jpg', 'Bé Trường Mầm non Nguyễn Thái Bình vui vẻ tại ngày hội.'], ['06.jpg', 'Các bé vui vẻ sáng tạo cùng ngày hội.']]) + '<p><strong>Thầy Ngô Võ Phong Tiến</strong>, Giám đốc Trung tâm Mỹ thuật ZikZak, xin chúc mừng bé Mai Hà Anh và các bạn nhỏ đã tham gia ngày hội. Chúc các con luôn giữ niềm vui vẽ tranh, tiếp tục sáng tạo và gặt hái thêm nhiều thành công!</p><p><em>Nguồn thông tin ngày hội: Cột cờ Thủ Ngữ – phường Bến Thành, TP. Hồ Chí Minh.</em></p>',
	},
	{
		id: slug6,
		slug: slug6,
		title: 'Mầm non 30/4 giành Giải Nhất, Giải Nhì “Bé vẽ sáng tạo cùng Bitex”',
		tag: 'Chúc mừng',
		summary: 'Hai bé Trần Phúc An và Lăng Phương Nghi của Trường Mầm non 30/4 (phường Sài Gòn) đạt Giải Nhất và Giải Nhì tại Hội thi “Bé vẽ sáng tạo cùng Bitex” cấp Thành phố.',
		cover: img(slug6, 'cover.jpg'),
		gallery: ['01.jpg', '02.jpg'].map((f) => img(slug6, f)),
		color: '#FFE600',
		inTicker: true,
		showGallery: false,
		date: '2026-05-13',
		body: '<p>Sáng ngày 13/5/2026, tại Hội thi <strong>“Bé vẽ sáng tạo cùng Bitex”</strong> cấp Thành phố năm học 2025 – 2026 do Sở Giáo dục và Đào tạo TP. Hồ Chí Minh tổ chức, hai học sinh đại diện <strong>Trường Mầm non 30/4</strong> (phường Sài Gòn) – trường đối tác của ZikZak – đã tự tin tham gia và mang về những giải cao đáng tự hào: <strong>Giải Nhất</strong> và <strong>Giải Nhì</strong>.</p>' + figure(slug6, '01.jpg', 'Các bé say sưa sáng tạo tại hội thi.') + '<h2>Bé Trần Phúc An – Giải Nhất bảng B</h2><p><strong>Bé Trần Phúc An</strong>, lớp Chồi 1: <strong>Giải Nhất bảng B</strong> (4 – 5 tuổi) với tác phẩm <em>“Bé cưỡi cá đi chơi”</em>. Bức tranh mở ra thế giới tuổi thơ ngộ nghĩnh, bay bổng với hình ảnh đáng yêu, màu sắc tươi sáng và ý tưởng sáng tạo.</p><h2>Giấy khen của Giám đốc Sở Giáo dục và Đào tạo</h2><p>Ghi nhận thành tích xuất sắc, <strong>bé Trần Phúc An</strong> – Trường Mầm non 30/4, phường Sài Gòn – đã được Giám đốc Sở Giáo dục và Đào tạo TP. Hồ Chí Minh tặng <strong>Giấy khen</strong> (ngày 19/5/2026) vì đạt <strong>Giải Nhất</strong> trong Hội thi “Bé vẽ sáng tạo cùng Bitex” năm học 2025 – 2026.</p>' + figureRow(slug6, [['05.jpg', 'Giấy khen của Giám đốc Sở Giáo dục và Đào tạo TP. Hồ Chí Minh tặng bé Trần Phúc An.'], ['09.jpg', 'Bé Trần Phúc An vui mừng bên giấy khen Giải Nhất.']]) + '<h2>Lễ chúc mừng tại trường</h2><p>Tại Trường Mầm non 30/4, buổi lễ chúc mừng các bé đạt thành tích xuất sắc tại Hội thi “Bé vẽ sáng tạo cùng Bitex” cấp Thành phố được tổ chức trong không khí ấm áp. Các bé xinh xắn trong những bộ váy nhẹ nhàng, đội vòng hoa trên đầu, hào hứng nhận giấy khen và những món quà dễ thương từ nhà trường.</p>' + figure(slug6, '07.jpg', 'Bé Lăng Phương Nghi (váy trắng) và bé Trần Phúc An (váy vàng) cùng cô giáo tại buổi lễ chúc mừng của Trường Mầm non 30/4.') + '' + figure(slug6, '08.jpg', 'Bé Trần Phúc An nhận giấy khen tại buổi lễ chúc mừng.') + '' + figure(slug6, '06.jpg', 'Các bé sáng tạo trong lớp học dưới sự đồng hành của quý thầy cô.') + '<h2>Bé Lăng Phương Nghi – Giải Nhì bảng C</h2><p><strong>Bé Lăng Phương Nghi</strong>, lớp Lá 1: <strong>Giải Nhì bảng C</strong> (5 – 6 tuổi) với tác phẩm <em>“Em yêu thành phố của em”</em>. Qua từng nét vẽ hồn nhiên, bé thể hiện tình yêu quê hương và niềm tự hào về thành phố thân thương bằng góc nhìn trong trẻo của tuổi thơ.</p>' + figureRow(slug6, [['02.jpg', 'Các bé tập trung sáng tạo tại hội thi.'], ['03.jpg', 'Các bé vui vẻ sáng tạo cùng hội thi.']]) + '<h2>Sân chơi nghệ thuật cho các bé mầm non</h2><p>Hội thi không chỉ là sân chơi nghệ thuật bổ ích dành cho thiếu nhi mà còn là dịp để các bé mạnh dạn thể hiện cảm xúc, nuôi dưỡng tư duy sáng tạo và phát triển năng khiếu thẩm mỹ ngay từ những năm đầu đời.</p>' + figure(slug6, '04.jpg', 'Các bé làm bài thi trong không khí vui tươi.') + '<p>Thành tích này là niềm vui, niềm tự hào của gia đình, giáo viên và tập thể Trường Mầm non 30/4, đồng thời là động lực để nhà trường tiếp tục xây dựng môi trường học tập tích cực, thân thiện, giúp trẻ phát triển toàn diện về trí tuệ, cảm xúc và kỹ năng.</p><p><strong>Thầy Ngô Võ Phong Tiến</strong>, Giám đốc Trung tâm Mỹ thuật ZikZak, xin chúc mừng hai bé Trần Phúc An và Lăng Phương Nghi cùng quý Cô giáo Trường Mầm non 30/4. Chúc các con luôn giữ niềm vui vẽ tranh và gặt hái thêm nhiều thành công!</p><p><em>Nguồn thông tin hội thi: Phường Sài Gòn – Hội tụ và Tỏa sáng.</em></p>',
	},
	{
		id: slug7,
		slug: slug7,
		title: 'Chọn tranh dự Hội thi “Bé vẽ sáng tạo cùng Bitex” tại phường Sài Gòn',
		tag: 'Hoạt động',
		summary: 'Thầy Ngô Võ Phong Tiến, Giám đốc Trung tâm Mỹ thuật ZikZak, tham gia Ban giám khảo chọn ra 06 tác phẩm mầm non tiêu biểu của phường Sài Gòn dự Hội thi “Bé vẽ sáng tạo cùng Bitex” cấp Thành phố.',
		cover: img(slug7, 'cover.jpg'),
		gallery: ['02.jpg', '01.jpg'].map((f) => img(slug7, f)),
		color: '#0A5CF5',
		inTicker: true,
		showGallery: false,
		date: '2026-04-10',
		body: '<p>Ngày 10/4/2026, Ủy ban nhân dân phường Sài Gòn tổ chức buổi tuyển chọn những tác phẩm hội họa xuất sắc của các em học sinh mầm non trên địa bàn để tham dự <strong>Hội thi “Bé vẽ sáng tạo cùng Bitex”</strong> cấp Thành phố. <strong>Thầy Ngô Võ Phong Tiến</strong> – Giám đốc Trung tâm Mỹ thuật ZikZak – vinh dự được mời tham gia Ban giám khảo với vai trò chuyên gia chuyên môn.</p>' + figure(slug7, '01.jpg', 'Ban giám khảo xem và chọn lựa tranh của các bé.') + '<h2>Ban giám khảo tuyển chọn</h2><p>Thành phần Ban giám khảo gồm <strong>Ông Nguyễn Quốc Phong</strong> – Phó Trưởng phòng Văn hóa – Xã hội, <strong>Thầy Ngô Võ Phong Tiến</strong> – chuyên gia chuyên môn mỹ thuật, cùng Hiệu trưởng ba trường mầm non thuộc phường.</p><p>Sau thời gian làm việc nghiêm túc, Ban giám khảo đã chọn ra <strong>06 tác phẩm ấn tượng nhất</strong> của học sinh ba trường:</p><ul><li><strong>Trường Mầm non Hoa Lư:</strong> 03 tranh, các lứa tuổi Mầm, Chồi, Lá</li><li><strong>Trường Mầm non 30/4:</strong> 02 tranh, các lứa tuổi Chồi, Lá</li><li><strong>Trường Mầm non Lê Thị Riêng:</strong> 01 tranh, lứa tuổi Mầm</li></ul>' + figure(slug7, '02.jpg', 'Ban giám khảo bên những bức tranh được tuyển chọn.') + '<h2>Những nét cọ non nớt, ý tưởng độc đáo</h2><p>Các tác phẩm được đánh giá cao về sự hồn nhiên, cách phối màu độc đáo và ý tưởng sáng tạo của các em, đúng với tinh thần của hội thi. Được ngắm nhìn thế giới qua lăng kính đầy màu sắc của các bé mầm non là một trải nghiệm mang lại nhiều cảm hứng: những nét cọ tuy còn non nớt nhưng chứa đựng tư duy phối màu và ý tưởng vô cùng độc đáo.</p>' + figureRow(slug7, [['03.jpg', 'Ban giám khảo cùng xem từng bức tranh.'], ['04.jpg', 'Các bé gửi gắm ý tưởng qua những bức tranh đầy màu sắc.']]) + '<p>Sân chơi này giúp các bé phát triển năng khiếu hội họa, thẩm mỹ và tư duy sáng tạo ngay từ bậc học mầm non. Tại vòng thi cấp Thành phố ngày 13/5/2026, Trường Mầm non 30/4 đã giành Giải Nhất và Giải Nhì.</p><p>ZikZak xin chân thành cảm ơn lãnh đạo Phòng Văn hóa – Xã hội cùng Ban giám hiệu các trường đã tin tưởng giao phó trọng trách cầm cân nảy mực, và chúc các “họa sĩ nhí” của phường Sài Gòn luôn tự tin, tỏa sáng trên những sân chơi phía trước!</p><p><em>Nguồn thông tin buổi tuyển chọn: Phường Sài Gòn – Hội tụ và Tỏa sáng.</em></p>',
	},
];
