/*
  Nội dung các trang chương trình (menu ZikZak Art, Đồ hoạ, Liên kết trường học, In ấn…).
  Mỗi mục có trang tại đường dẫn `path`, dùng chung mẫu pages/ProgramPage.jsx.
  `blocks` là danh sách các khối, hiện theo đúng thứ tự khai báo; mỗi `type` có một kiểu trình bày riêng
  (xem components/ProgramBlocks.jsx). Sửa chữ ở đây là cập nhật trang.
*/
import { courseBySlug } from './courses.js';
import { cdn, contact } from './site.js';
import { coursePages } from './coursePages.js';

const thieuNhi = courseBySlug['my-thuat-thieu-nhi-offline'];

const monHoc = {
	type: 'sheets',
	eyebrow: 'Cấu trúc thi thực tế',
	title: 'Môn học chính',
	items: [
		{ tag: 'V', title: 'Hình họa chì', points: ['Dựng hình – tỷ lệ – cấu trúc', 'Tĩnh vật – đầu tượng – chân dung', 'Ánh sáng, khối, chất liệu'] },
		{ tag: 'H', title: 'Trang trí màu', points: ['Nguyên lý màu sắc – hòa sắc', 'Cách điệu – sáng tạo họa tiết', 'Bố cục – giải đề thi'] },
	],
};

const khoaDoHoa = (name, to) => ({ name, sessions: '8 buổi', price: '1.900.000đ', to });

export const programPages = [
	/* ───────────── Mỹ thuật chuyên sâu ───────────── */
	{
		path: '/zikzak-art-pro-or-my-thuat-chuyen-sau',
		program: 'chuyen-sau',
		badge: 'ZikZak Art Pro',
		title: 'Mỹ Thuật',
		accent: 'Chuyên Sâu',
		lead: 'Học vẽ bài bản, đi đúng hướng ngay từ nét đầu tiên — để bạn vẽ chắc tay, vẽ có ý tưởng và có phong cách của riêng mình.',
		blocks: [
			{
				type: 'bubbles',
				eyebrow: 'Bạn có đang gặp?',
				title: 'Nếu bạn đang…',
				items: ['Biết vẽ nhưng không hiểu mình đang làm gì', 'Vẽ mãi nhưng không tiến bộ', 'Không biết bắt đầu từ đâu cho đúng'],
				answer: 'ZikZak Art sẽ giúp bạn đi đúng hướng ngay từ đầu',
			},
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Khoá học phù hợp với',
				items: [
					'Người đi làm muốn học vẽ để thư giãn, xả stress',
					'Người mới bắt đầu muốn học vẽ bài bản, phục vụ việc học hoặc theo đuổi đam mê',
					'Người yêu thích vẽ nhưng chưa có nền tảng (hoặc học rồi nhưng chưa tới)',
					'Người làm ngành sáng tạo cần trau dồi, nâng cao thêm kỹ năng',
				],
			},
			{
				type: 'numbers',
				band: 'yellow',
				eyebrow: 'Điểm khác biệt',
				title: 'Tại sao bạn nên chọn ZikZak Art?',
				items: [
					{ title: 'Lộ trình rõ ràng', lines: ['Không học theo kiểu ngẫu hứng.', 'Bạn sẽ được dẫn dắt qua từng giai đoạn với mục tiêu cụ thể.'] },
					{ title: 'Nội dung luôn được cập nhật', lines: ['Lớp Junior & Master thay đổi chủ đề liên tục mỗi tuần.', 'Không lặp lại, không nhàm chán & luôn có thử thách mới.'] },
					{ title: 'Cá nhân hoá học viên', lines: ['Điều chỉnh bài học theo năng lực & góp ý trực tiếp trên bài.', 'Hỗ trợ phát triển phong cách riêng cho mỗi người.'] },
					{ title: 'Không bó buộc', lines: ['Bạn được tự do sáng tạo, thử nhiều cách vẽ khác nhau.', 'Nhưng vẫn có nền tảng hướng dẫn để không bị rối.'] },
				],
			},
			{
				type: 'steps',
				eyebrow: 'Lộ trình',
				title: 'Lộ trình học 3 cấp độ',
				lead: 'Đi từng bậc: vững nền tảng, mở rộng chất liệu, rồi đào sâu phong cách riêng.',
				items: [
					{
						name: 'Starter',
						title: 'Lớp Khởi đầu (16 buổi)',
						points: ['Làm quen với hình khối, tỷ lệ, ánh sáng – bóng đổ', 'Hiểu nguyên lý màu sắc và cách sử dụng màu', 'Rèn luyện kỹ năng quan sát & dựng hình', 'Làm chủ các công cụ cơ bản'],
						meta: ['16 chủ đề cơ bản (học theo lộ trình rõ ràng)', 'Mỗi buổi là một kỹ năng quan trọng, dễ hiểu, dễ áp dụng'],
						result: 'Bạn có thể vẽ đúng – hiểu cách vẽ – kiểm soát được nét và hình',
					},
					{
						name: 'Junior',
						title: 'Lớp phát triển kỹ năng',
						points: ['Tiếp cận đa dạng chất liệu: chì, mực, màu nước, acrylic…', 'Học bố cục, nhịp điệu thị giác, cách dẫn dắt ánh nhìn', 'Làm quen với nhiều phong cách và đề tài khác nhau', 'Nội dung bài học cập nhật mới mỗi tuần'],
						meta: ['Chủ đề thay đổi hàng tuần (không giới hạn số buổi)', 'Luôn cập nhật xu hướng, bài học mới'],
						result: 'Bạn có thể vẽ có chiều sâu – linh hoạt với nhiều chất liệu – thể hiện ý tưởng rõ ràng',
					},
					{
						name: 'Master',
						title: 'Lớp chuyên sâu',
						points: ['Đào sâu kỹ thuật vẽ và tư duy nghệ thuật', 'Hiểu rõ cách xử lý hình ảnh, ánh sáng, bố cục và phát triển ý tưởng một cách có hệ thống', 'Làm việc với các đề tài nâng cao: concept, illustration, storytelling', 'Định hướng portfolio cá nhân'],
						meta: ['Chủ đề nâng cao được cập nhật mỗi tuần', 'Không giới hạn thời gian học – phát triển liên tục'],
						result: 'Hoàn thiện kỹ năng và phong cách cá nhân; tạo ra sản phẩm có chiều sâu và tính ứng dụng cao',
					},
				],
			},
			{
				type: 'results',
				eyebrow: 'Thành quả',
				title: 'Kết quả đầu ra sau khoá học',
				items: [
					{ text: 'Biết cách sử dụng các chất liệu phổ biến như chì, màu nước, gouache, acrylic… đúng và hiệu quả, không còn dùng màu bị sai, không kiểm soát được.' },
					{ text: 'Rèn được cách quan sát và tưởng tượng để vẽ, không còn phụ thuộc hoàn toàn vào mẫu – có thể tự nghĩ ý tưởng và triển khai thành bài.' },
					{ text: 'Làm quen với nhiều dạng bài (phong cảnh, chân dung, tĩnh vật…) và hiểu các nguyên lý cơ bản như màu sắc, bố cục, ánh sáng để áp dụng vào bài vẽ thực tế.' },
					{ text: 'Sở hữu các bài vẽ có thể dùng cho:', chips: ['Portfolio', 'Thi cử / học tập', 'Công việc sáng tạo'] },
				],
			},
		],
	},

	/* ───────────── Mỹ thuật thiếu nhi (trang chọn lớp) ───────────── */
	{
		path: '/zikzak-art-kid-or-my-thuat-thieu-nhi',
		program: 'thieu-nhi',
		badge: 'ZikZak Art Kid',
		title: 'Mỹ Thuật',
		accent: 'Thiếu Nhi',
		lead: 'Lớp vẽ nhóm nhỏ tại ZikZak — nơi bé tự do tưởng tượng, tự tin thể hiện và yêu thích nghệ thuật từ sớm.',
		blocks: [
			{
				type: 'choice',
				eyebrow: 'Chọn hình thức học',
				title: 'Bé học lớp nào?',
				items: [
					{ label: 'Lớp', name: 'Online', to: '/khoa-hoc/my-thuat-thieu-nhi-online', color: 'orange', mascotKey: 'craft' },
					{ label: 'Lớp', name: 'Offline', to: '/khoa-hoc/my-thuat-thieu-nhi-offline', color: 'yellow', mascotKey: 'kidBrush' },
				],
			},
			{
				type: 'numbers',
				band: 'cyan',
				eyebrow: 'Lợi ích',
				title: 'Học tại ZikZak, bé nhận được gì?',
				items: thieuNhi.benefits.map((b) => ({ title: b.title, lines: [b.text] })),
			},
		],
	},

	/* ───────────── Luyện thi đại học (trang chọn lớp) ───────────── */
	{
		path: '/zikzak-art-luyen-thi-dai-hoc',
		program: 'luyen-thi',
		badge: 'ZikZak Art',
		title: 'Luyện Thi',
		accent: 'Đại Học',
		lead: 'Hình họa chì, trang trí màu theo đề thi các trường mỹ thuật, kiến trúc.',
		blocks: [
			{
				type: 'choice',
				eyebrow: 'Chọn hình thức học',
				title: 'Bạn muốn học thế nào?',
				items: [
					{ label: 'Lớp', name: 'Online', to: '/luyen-thi-online', color: 'green', mascotKey: 'sketch' },
					{ label: 'Lớp', name: 'Offline', to: '/luyen-thi-offline', color: 'lime', mascotKey: 'teacher' },
				],
			},
			monHoc,
		],
	},

	/* ───────────── Luyện thi online ───────────── */
	{
		path: '/luyen-thi-online',
		program: 'luyen-thi',
		badge: 'Luyện thi đại học',
		title: 'Luyện Thi',
		accent: 'Online',
		lead: 'Học trực tuyến qua Google Meet, nộp và sửa bài qua Zalo — theo sát như lớp trực tiếp.',
		blocks: [
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Online phù hợp với ai?',
				items: [
					'Học sinh ở xa, không thuận tiện di chuyển đến lớp',
					'Học viên ở tỉnh/thành khác muốn học cùng giảng viên chuyên môn',
					'Người bận lịch học văn hóa nhưng vẫn muốn luyện thi mỹ thuật',
					'Người cần học linh hoạt theo thời gian cá nhân',
				],
			},
			{
				type: 'stickers',
				band: 'green',
				eyebrow: 'Ưu điểm',
				title: 'Ưu điểm lớp online',
				items: ['Học ở bất kỳ đâu', 'Tiết kiệm thời gian di chuyển', 'Linh hoạt chọn lịch học', 'Có thể xem lại bài giảng', 'Theo sát như lớp trực tiếp'],
			},
			{
				type: 'duo',
				eyebrow: 'Cách học',
				title: 'Học online có gì khác?',
				items: [
					{ title: 'Hình thức tương tác', lines: ['Học live cùng giảng viên theo lịch bạn đã chọn', 'Gửi bài qua Zalo để nhận xét', 'Giảng viên sẽ kèm 1:1', 'Được hỗ trợ ngoài giờ nếu cần hỏi bài thêm'] },
					{ title: 'Môi trường học tập', lines: ['Học trực tuyến qua nền tảng Google Meet.', 'Nộp và sửa bài qua Zalo.', 'Mỗi học viên đều có tốc độ tiến bộ khác nhau. Vì vậy, giáo viên sẽ theo dõi sát bài tập từng người để điều chỉnh hướng học phù hợp, đảm bảo không ai bị bỏ lại phía sau.'] },
				],
			},
			monHoc,
			{
				type: 'results',
				eyebrow: 'Thành quả',
				title: 'Kết quả nhận được',
				items: [
					{ text: 'Nắm chắc kiến thức nền tảng' },
					{ text: 'Theo kịp lộ trình luyện thi chuẩn' },
					{ text: 'Tự tin làm bài thi mỹ thuật tại nhà hoặc tại trường' },
					{ text: 'Sẵn sàng bước vào kỳ thi năng khiếu đại học' },
				],
			},
		],
	},

	/* ───────────── Luyện thi offline ───────────── */
	{
		path: '/luyen-thi-offline',
		program: 'luyen-thi',
		badge: 'Luyện thi đại học',
		title: 'Luyện Thi',
		accent: 'Offline',
		lead: 'Học trực tiếp tại lớp: giảng viên theo sát, sửa bài chi tiết, rèn phản xạ làm bài thi.',
		blocks: [
			{
				type: 'path',
				eyebrow: 'Đối tượng',
				title: 'Đối tượng phù hợp',
				items: [
					'Học sinh lớp 10 – 12 định hướng thi khối H, V',
					'Người mới bắt đầu (mất gốc hoàn toàn vẫn học được)',
					'Học viên cần luyện thi cấp tốc giai đoạn nước rút',
					'Người muốn theo đuổi ngành: Thiết kế, Kiến trúc, Mỹ thuật',
				],
			},
			{
				type: 'numbers',
				band: 'lime',
				eyebrow: 'Lợi ích',
				title: 'Lợi ích khi học offline',
				items: [
					{ title: 'Tương tác trực tiếp – hiểu bài ngay tại lớp', lines: ['Được giải đáp thắc mắc ngay lập tức, không bị gián đoạn như học online.'] },
					{ title: 'Giảng viên theo sát từng học viên', lines: ['Sửa bài chi tiết, chỉ ra lỗi sai và hướng dẫn cách cải thiện cụ thể.'] },
					{ title: 'Môi trường học tập tập trung cao', lines: ['Không bị xao nhãng, tạo thói quen học đều đặn và nghiêm túc.'] },
					{ title: 'Rèn kỹ năng làm bài & phản xạ thi', lines: ['Thực hành liên tục với đề thi thật, học cách phân bổ thời gian hiệu quả.'] },
				],
			},
			{
				type: 'stickers',
				band: 'dark',
				eyebrow: 'Phương pháp',
				title: 'Phương pháp giảng dạy',
				items: ['Giảng dễ hiểu, đi từ bản chất → ứng dụng', 'Kết hợp lý thuyết và thực hành ngay tại lớp', 'Cá nhân hoá theo trình độ từng học viên', 'Kiểm tra định kỳ để theo dõi tiến độ'],
			},
			monHoc,
		],
	},

	/* ───────────── Workshop ───────────── */
	{
		path: '/zikzak-art-workshop',
		program: 'workshop',
		badge: 'Trải nghiệm',
		title: 'Workshop',
		accent: 'Nghệ Thuật',
		photo: cdn('img_3435-rUcZo7gqWnci9gOc.JPG', 768),
		lead: 'Không chỉ là lớp học, Workshop tại ZikZak là không gian để bạn thử – chơi – sáng tạo với nhiều chất liệu thú vị.',
		cta: 'Đặt chỗ buổi workshop',
		blocks: [
			{
				type: 'story',
				eyebrow: 'Workshop là gì',
				title: 'Mỗi món đồ quen thuộc đều thành tác phẩm',
				paragraphs: [
					'Từ những vật dụng quen thuộc như áo, nón lá, heo đất… dưới bàn tay của bạn, tất cả đều có thể trở thành tác phẩm độc nhất.',
					'Mỗi workshop thường đã chuẩn bị sẵn dụng cụ, màu vẽ và hướng dẫn cơ bản, để bạn có thể thoải mái làm theo cách của mình mà không cần chuẩn bị gì trước. Bạn có thể đi một mình, đi cùng bạn bè hoặc tham gia theo nhóm – như một buổi thư giãn nhẹ nhàng thay vì một lớp học cố định.',
				],
			},
			{
				type: 'tags',
				band: 'cyan',
				eyebrow: 'Bạn sẽ trải nghiệm gì?',
				title: 'Mỗi buổi là một chất liệu mới',
				lead: 'Mỗi buổi Workshop tại ZikZak là những buổi trải nghiệm ngắn, xoay quanh việc sáng tạo trên nhiều chất liệu khác nhau. Tùy theo từng chủ đề, bạn sẽ được thử sức với các hoạt động như:',
				items: ['Tranh cát', 'Làm tranh in', 'Làm hoa nến', 'Làm gốm', 'Vẽ tranh phấn màu trên bảng', 'Thủ công đơn giản'],
			},
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Dành cho ai?',
				items: [
					'Trẻ em muốn khám phá sáng tạo',
					'Học sinh – sinh viên cần thư giãn sau giờ học',
					'Phụ huynh muốn tham gia cùng con',
					'Bất kỳ ai muốn “đổi gió” bằng nghệ thuật',
				],
			},
			{
				type: 'stickers',
				band: 'yellow',
				eyebrow: 'Điểm đặc biệt',
				title: 'Điểm đặc biệt tại ZikZak',
				items: ['Hướng dẫn từng bước – dễ hiểu, dễ làm', 'Không gian thoải mái, đầy cảm hứng', 'Chuẩn bị đầy đủ dụng cụ – chỉ cần đến và trải nghiệm', 'Mang sản phẩm về ngay sau buổi học'],
			},
			{
				type: 'duo',
				band: 'dark',
				eyebrow: 'Đặt chỗ',
				title: 'Hình thức & lịch workshop',
				items: [
					{ title: 'Hình thức tham gia', lines: ['Workshop được tổ chức theo từng buổi riêng lẻ và đăng ký trước theo lịch.', 'Bạn chỉ cần chọn chủ đề mình thích và đặt chỗ cho buổi đó. Mỗi buổi đã bao gồm sẵn toàn bộ dụng cụ, chất liệu và hướng dẫn cơ bản trong suốt thời gian tham gia.', 'Số lượng chỗ thường giới hạn để đảm bảo trải nghiệm, nên các buổi sẽ được mở đăng ký trước và có thể hết chỗ sớm.'] },
					{ title: 'Lịch workshop', lines: ['Chủ nhật mỗi tuần', 'Có thể đăng ký theo nhóm / lớp riêng', 'Theo dõi fanpage hoặc inbox để cập nhật lịch mỗi tuần mới nhất'] },
				],
			},
		],
	},

	/* ───────────── Thiết kế đồ hoạ ───────────── */
	{
		path: '/graphic-design-or-thiet-ke-djo-hoa',
		program: 'do-hoa',
		badge: 'Graphic Design',
		title: 'Thiết Kế',
		accent: 'Đồ Hoạ',
		lead: 'Học từ nền tảng đến thực tế – tạo ra sản phẩm của riêng bạn.',
		blocks: [
			{
				type: 'bubbles',
				eyebrow: 'Bạn có đang gặp?',
				title: 'Nếu bạn đang…',
				items: ['Không biết bắt đầu từ đâu?', 'Học rồi nhưng vẫn chưa làm được sản phẩm?', 'Thiếu định hướng để phát triển lâu dài?'],
			},
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Khoá học phù hợp với',
				items: [
					'Người mới bắt đầu từ số 0',
					'Học sinh – sinh viên yêu thích sáng tạo',
					'Người muốn làm thiết kế cơ bản / freelance',
					'Học viên cần portfolio thi ngành mỹ thuật',
				],
			},
			{
				type: 'courses',
				band: 'cyan',
				variant: 'mini',
				eyebrow: 'Khoá lẻ',
				title: 'Học từng phần mềm',
				items: [
					khoaDoHoa('Photoshop', '/khoa-photoshop'),
					khoaDoHoa('Illustrator', '/khoa-illustration'),
					khoaDoHoa('InDesign', '/khoa-indesign'),
					khoaDoHoa('Premiere', '/khoa-premier'),
					khoaDoHoa('After Effects', '/khoa-after-effects'),
					khoaDoHoa('UI Design', '/khoa-thiet-ke-ui'),
					khoaDoHoa('CapCut', '/khoa-capcut'),
					khoaDoHoa('Canva', '/khoa-canva'),
				],
			},
			{
				type: 'courses',
				variant: 'big',
				eyebrow: 'Lộ trình toàn diện',
				title: 'Hai lộ trình trọn gói',
				items: [
					{
						name: 'Thiết kế đồ hoạ chuyên sâu',
						sessions: '72 buổi',
						price: '15.900.000đ',
						to: '/gd-khoa-chuyen-sau',
						points: ['Design principles (bố cục, màu sắc, thị giác)', 'Cách phân tích và xây dựng ý tưởng', 'Cách sử dụng chữ chuyên nghiệp', 'Dàn trang (poster, sách, ấn phẩm)', 'Adobe Photoshop · Illustrator · InDesign', 'Thiết kế bao bì · Ấn phẩm truyền thông', 'Logo, màu sắc, hệ thống nhận diện', 'Xây dựng concept thương hiệu'],
					},
					{
						name: 'UX/UI toàn diện',
						sessions: '24 buổi',
						price: '9.000.000đ',
						to: '/gd-khoa-ux-ui-toan-dien',
						points: ['Nghiên cứu người dùng', 'Hành vi & tâm lý người dùng', 'User journey', 'Layout app/web', 'Màu sắc – typography trong UI', 'Thiết kế hệ thống giao diện', 'Figma (chính) · Prototype & interaction', 'Website · Mobile app · Landing page'],
					},
				],
			},
		],
	},

	/* ───────────── Vẽ kỹ thuật số ───────────── */
	{
		path: '/digital-painting-or-ve-ky-thuat-so',
		program: 'ky-thuat-so',
		badge: 'Digital Painting',
		title: 'Vẽ',
		accent: 'Kỹ Thuật Số',
		lead: 'Dẫn dắt để phát triển như một nghệ sĩ thực thụ.',
		blocks: [
			{
				type: 'stickers',
				band: 'lime',
				eyebrow: 'Tại ZikZak Art',
				title: 'Tại ZikZak Art, bạn sẽ được',
				items: [
					'Dẫn dắt để phát triển như một nghệ sĩ thực thụ',
					'Học từ nền tảng bài bản nhất',
					'Hướng dẫn sát sao từng bài học',
					'Thực hành liên tục với sản phẩm thật',
					'Phát triển phong cách cá nhân',
					'Truyền cảm hứng để theo đuổi nghệ thuật lâu dài',
				],
			},
			{
				type: 'courses',
				variant: 'big',
				eyebrow: 'Khoá học',
				title: 'Chọn lộ trình của bạn',
				items: [
					{
						name: 'Khoá vẽ Digital toàn diện',
						sessions: '56 buổi',
						price: '21.900.000đ',
						to: '/khoa-ve-digital-toan-dien',
						text: 'Bắt đầu từ con số 0 – xây nền tảng vững chắc. Học viên được rèn từ nền tảng mỹ thuật, tư duy tạo hình, màu sắc, ánh sáng đến quy trình hoàn thiện tranh.',
						points: ['Phù hợp: người mới học vẽ digital, học sinh – sinh viên, người muốn xây nền tảng vẽ minh họa, nhân vật và bối cảnh', 'Kết quả: tự xây dựng một bức tranh digital hoàn chỉnh từ ý tưởng ban đầu đến bản final'],
					},
					{ name: 'Khoá vẽ Photoshop', sessions: '32 buổi', price: '14.500.000đ', to: '/khoa-ve-photoshop' },
					{ name: 'Khoá vẽ Procreate', sessions: '32 buổi', price: '14.500.000đ', to: '/khoa-ve-procreate' },
				],
			},
		],
	},

	/* ───────────── Liên kết trường học ───────────── */
	{
		path: '/hop-dong-lien-ket-giang-day',
		program: 'thieu-nhi',
		mascotKey: 'teacher',
		interest: 'Liên kết giảng dạy cho trường',
		badge: 'Dành cho nhà trường',
		title: 'Liên Kết',
		accent: 'Giảng Dạy',
		lead: 'ZikZak triển khai mô hình liên kết giảng dạy Mỹ thuật cho các trường Mầm non – Tiểu học – THCS – THPT tại TP.HCM, đồng hành xây dựng chương trình, tổ chức lớp ngoại khóa và hoạt động nghệ thuật, giúp học sinh học vẽ bài bản, sáng tạo và giàu cảm hứng hơn.',
		cta: 'Tư vấn cho nhà trường',
		blocks: [
			{
				type: 'story',
				eyebrow: 'Sứ mệnh',
				title: 'Đưa mỹ thuật đến gần hơn với mọi học sinh',
				paragraphs: [
					'Với sứ mệnh “Đưa mỹ thuật đến gần hơn với mọi học sinh”, Trung Tâm Mỹ Thuật ZikZak triển khai mô hình liên kết giảng dạy Mỹ thuật chuyên nghiệp dành cho các trường Mầm non – Tiểu học – THCS – THPT trên địa bàn TP. Hồ Chí Minh.',
					'ZikZak đồng hành cùng nhà trường trong việc xây dựng chương trình học phù hợp, tổ chức lớp học ngoại khóa, đào tạo năng khiếu mỹ thuật và hỗ trợ các hoạt động nghệ thuật trong môi trường học đường. Mục tiêu của chúng tôi là giúp học sinh được học mỹ thuật một cách bài bản, sáng tạo và giàu cảm hứng hơn.',
				],
			},
			{
				type: 'numbers',
				band: 'yellow',
				eyebrow: 'Chương trình',
				title: 'Giảng dạy bài bản',
				lead: 'ZikZak xây dựng chương trình học theo định hướng phát triển tư duy thẩm mỹ, khả năng quan sát, sáng tạo và biểu đạt cá nhân của học sinh. Nội dung giảng dạy có thể linh hoạt theo:',
				items: [
					{ title: 'Giáo án độc quyền của ZikZak', lines: ['Được thiết kế phù hợp với từng độ tuổi, từng cấp học và năng lực tiếp nhận của học sinh.'] },
					{ title: 'Chương trình Mỹ thuật theo sách giáo khoa', lines: ['Bám sát định hướng của Bộ Giáo dục & Đào tạo, đồng thời bổ sung phương pháp giảng dạy sinh động, dễ hiểu và giàu tính thực hành.'] },
					{ title: 'Lớp học ngoại khóa theo nhu cầu nhà trường', lines: ['Có thể tổ chức theo chuyên đề như vẽ sáng tạo, màu nước, thủ công, tạo hình, mỹ thuật ứng dụng, luyện thi năng khiếu hoặc câu lạc bộ mỹ thuật.'] },
				],
			},
			{
				type: 'story',
				flip: true,
				eyebrow: 'Đội ngũ',
				title: 'Giáo viên chuyên nghiệp',
				paragraphs: [
					'Giáo viên ZikZak là những người có chuyên môn mỹ thuật vững vàng, được đào tạo bài bản và có kinh nghiệm giảng dạy cho nhiều độ tuổi học sinh.',
					'Không chỉ truyền đạt kỹ thuật vẽ, giáo viên còn biết cách khơi gợi cảm xúc, giúp học sinh tự tin thể hiện ý tưởng, phát triển khả năng quan sát và nuôi dưỡng tình yêu nghệ thuật.',
					'ZikZak luôn chú trọng phong cách giảng dạy thân thiện, dễ hiểu, phù hợp với môi trường học đường và tâm lý từng lứa tuổi.',
				],
			},
			{
				type: 'stickers',
				band: 'dark',
				check: false,
				eyebrow: 'Đào tạo',
				title: 'Học sinh tham gia hội thi mỹ thuật',
				lead: 'Với hơn 10 năm kinh nghiệm trong giảng dạy và rèn luyện mỹ thuật, ZikZak có thế mạnh trong việc hỗ trợ nhà trường phát hiện, bồi dưỡng và đào tạo học sinh có năng khiếu tham gia các hội thi mỹ thuật.',
				items: ['Bồi dưỡng đội tuyển mỹ thuật', 'Hướng dẫn học sinh tham gia hội thi', 'Tổ chức sân chơi nghệ thuật cho học sinh'],
			},
			{
				type: 'schools',
				eyebrow: 'Hợp tác',
				title: 'Các trường đang hợp tác cùng ZikZak',
				groups: [
					{
						name: 'Công lập',
						items: [
							['Mầm Non Cô Giang', 'Phường Cầu Ông Lãnh (Quận 1)'],
							['Mầm Non Nguyễn Thái Bình', 'Phường Bến Thành (Quận 1)'],
							['Mầm Non 30/4', 'Phường Sài Gòn (Quận 1)'],
							['Mầm Non Tuổi Hoa', 'Xã Hiệp Phước (Nhà Bè)'],
							['Mầm Non Hướng Dương', 'Xã Hiệp Phước (Nhà Bè)'],
							['Mầm Non Rạng Đông 10', 'Phường Bình Phú (Quận 6)'],
						],
					},
					{
						name: 'Tư thục',
						items: [
							['Mầm Non Mặt Trời Bé Con', 'Quận 7'],
							['Mầm Non Happy Stars', 'Phường Tân Hưng (Quận 7)'],
							['Mầm Non Sao Mai', 'Phường Bình Đông (Quận 8)'],
							['Mầm Non Anh Việt Mỹ', 'Phường Xóm Chiếu (Quận 4)'],
							['Tiểu Học Anh Việt Mỹ', 'Phường Xóm Chiếu (Quận 4)'],
						],
					},
				],
				note: 'Và nhiều trường khác…',
			},
		],
	},

	/* ───────────── In ấn ───────────── */
	{
		path: '/in-an',
		program: 'do-hoa',
		mascotKey: 'designer',
		badge: 'In nhanh – Màu đẹp – Giá sinh viên',
		title: 'In',
		accent: 'Ấn',
		lead: 'ZikZak nhận in poster, portfolio, sticker, bao bì, bộ nhận diện và nhiều sản phẩm thiết kế khác, giúp bài làm của bạn lên bản in chỉn chu, đẹp mắt và chuyên nghiệp.',
		cta: { label: 'Nhắn Zalo gửi file in', href: contact.zalo },
		blocks: [
			{
				type: 'story',
				eyebrow: 'In nhanh – Đẹp màu – Đúng chất liệu',
				title: 'Giá phù hợp sinh viên',
				paragraphs: [
					'ZikZak nhận in ấn các sản phẩm dành cho sinh viên thiết kế, mỹ thuật, truyền thông, kiến trúc, thời trang và các ngành sáng tạo. Từ bài nộp hằng tuần, poster, portfolio, sticker, bao bì đến bộ nhận diện thương hiệu, ZikZak giúp bạn biến file thiết kế thành sản phẩm in thật chỉn chu, đẹp mắt và chuyên nghiệp.',
				],
			},
			{
				type: 'services',
				eyebrow: 'ZikZak nhận in những gì?',
				title: 'Bảy nhóm sản phẩm in',
				items: [
					{ title: 'In nhanh', lines: ['Bao gồm: in A4, A3, A2, in màu, in trắng đen, in poster, moodboard, research board, layout thiết kế, sticker, decal, card, tag, tài liệu học tập, cán màng, cắt thành phẩm và đóng cuốn cơ bản.', 'Phù hợp khi bạn cần in nhanh – lấy sớm – số lượng ít – chi phí hợp lý.'] },
					{ title: 'In poster, board, bảng trình bày', lines: ['Các ấn phẩm trình bày ý tưởng như poster, board concept, bảng thuyết trình, bảng phân tích, board nhận diện thương hiệu, board kiến trúc – nội thất, bảng trình bày đồ án và các sản phẩm bồi formex, bồi carton theo yêu cầu.'] },
					{ title: 'In portfolio, photobook, catalogue', lines: ['ZikZak nhận in portfolio, photobook, lookbook, catalogue, booklet, profile cá nhân, tập bài thiết kế theo môn học và các tài liệu trình bày dự án.', 'Có thể lựa chọn nhiều hình thức hoàn thiện như đóng gáy keo, lò xo, bìa mềm, bìa cứng, đóng ốc hoặc các kiểu gia công phù hợp với phong cách bài làm.'] },
					{ title: 'In bộ nhận diện thương hiệu', lines: ['Bao gồm: name card, letterhead, envelope, folder, brochure, voucher, menu, tag thương hiệu, sticker logo, card cảm ơn và bộ stationery hoàn chỉnh.', 'ZikZak giúp bộ nhận diện của bạn được in đồng bộ, đúng màu và có cảm giác như một sản phẩm thương hiệu thật.'] },
					{ title: 'In bao bì, tem nhãn', lines: ['ZikZak nhận in hộp giấy, túi giấy, tem nhãn, decal, sticker, tag treo, sleeve bao bì, nhãn chai, hộp mô phỏng, bao bì mẫu để chụp hình hoặc thuyết trình.', 'Có các hình thức gia công như cắt bế, cán màng, ép kim, UV, bo góc và bồi giấy theo yêu cầu.'] },
					{ title: 'In ấn phẩm truyền thông, quảng cáo', lines: ['Bao gồm: flyer, leaflet, brochure, poster campaign, standee, wobbler, shelf-talker, tent card, coupon, ticket, invitation card, backdrop mini và các ấn phẩm POSM.', 'Giúp project truyền thông của sinh viên có hệ thống ấn phẩm đầy đủ, đồng bộ và dễ trình bày hơn.'] },
					{ title: 'In sticker, decal, card, quà tặng', lines: ['Phù hợp với sinh viên làm minh họa, character design, sản phẩm cá nhân, handmade hoặc các project nhỏ.', 'ZikZak nhận in sticker rời, sticker sheet, decal trong, decal giấy, postcard, bookmark, tag sản phẩm, thiệp cảm ơn, mini print, art print và các bộ quà tặng thiết kế.'] },
				],
			},
			{
				type: 'process',
				band: 'dark',
				eyebrow: 'Quy trình',
				title: 'Quy trình in tại ZikZak',
				items: [
					{ title: 'Gửi file in', text: 'Bạn gửi file thiết kế qua Zalo của ZikZak hoặc mang file trực tiếp qua cửa hàng.' },
					{ title: 'Kiểm tra và tư vấn', text: 'ZikZak kiểm tra file, tư vấn loại giấy, kích thước, số lượng và hình thức gia công phù hợp.' },
					{ title: 'In và hoàn thiện', text: 'Sản phẩm được in, cắt, cán màng, đóng cuốn hoặc gia công theo yêu cầu.' },
					{ title: 'Nhận thành phẩm', text: 'Bạn nhận sản phẩm hoàn thiện, sẵn sàng để nộp bài, thuyết trình, trưng bày hoặc đưa vào portfolio.' },
				],
			},
		],
	},
	...coursePages,
];

export const programPageByPath = Object.fromEntries(programPages.map((page) => [page.path, page]));
