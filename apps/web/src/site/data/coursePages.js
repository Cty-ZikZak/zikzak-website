/*
  Các trang khoá lẻ (phần mềm đồ hoạ, lộ trình đồ hoạ/UX-UI, vẽ kỹ thuật số) và hai môn luyện thi.
  Dùng chung mẫu pages/ProgramPage.jsx; nội dung chuyển từ các trang cũ, sửa chữ ở đây là cập nhật trang.
*/

const META_8 = ['8 buổi', 'Mỗi buổi 2.5 – 4 giờ', 'Học online / offline', 'Thực hành trực tiếp', '1.900.000đ'];

/* Khoá phần mềm 8 buổi: ai học, lợi ích (tuỳ trang), lộ trình 8 buổi, sau khoá học */
const khoaPhanMem = ({ path, name, lead, who, why, steps, after, afterTitle = 'Sau khoá học bạn có thể', roadBand = 'dark', mascotKey = 'designer' }) => ({
	path,
	program: 'do-hoa',
	badge: 'Khoá học',
	title: 'Khoá Học',
	accent: name,
	lead,
	mascotKey,
	blocks: [
		{ type: 'path', eyebrow: 'Dành cho ai', title: 'Khoá học phù hợp với', items: who },
		...why,
		{ type: 'roadmap', band: roadBand, eyebrow: 'Lộ trình đào tạo', title: '8 buổi, từng bước một', items: steps },
		{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Thông tin khoá học', title: 'Khoá học ở một cái nhìn', items: META_8 },
		{ type: 'stickers', eyebrow: 'Thành quả', title: afterTitle, items: after },
	],
});

/* Học phí lớp luyện thi (dùng chung cho hai môn) */
const fees = {
	type: 'fees',
	eyebrow: 'Học phí',
	title: 'Chọn gói phù hợp',
	columns: [
		{
			name: 'Lớp offline',
			groups: [
				{ name: 'Gói 1 tháng', rows: [['899.000đ / tháng', '2 buổi / tuần'], ['1.399.000đ / tháng', '3 buổi / tuần'], ['1.799.000đ / tháng', '4 buổi / tuần'], ['2.199.000đ / tháng', '5 buổi / tuần']] },
				{ name: 'Gói 3 tháng', rows: [['2.808.000đ / 3 tháng', '2 buổi / tuần'], ['3.942.000đ / 3 tháng', '3 buổi / tuần'], ['5.292.000đ / 3 tháng', '4 buổi / tuần'], ['6.372.000đ / 3 tháng', '5 buổi / tuần']], save: 'Tiết kiệm từ 108.000đ – 432.000đ so với đăng ký từng tháng' },
				{ name: 'Gói 6 tháng', rows: [['5.616.000đ / 6 tháng', '2 buổi / tuần'], ['7.884.000đ / 6 tháng', '3 buổi / tuần'], ['10.152.000đ / 6 tháng', '4 buổi / tuần'], ['12.096.000đ / 6 tháng', '5 buổi / tuần']], save: 'Tiết kiệm từ 216.000đ – 1.512.000đ so với đăng ký từng tháng' },
			],
		},
		{
			name: 'Lớp online',
			groups: [
				{ name: 'Gói 1 tháng', rows: [['550.000đ / tháng', '1 buổi / tuần'], ['750.000đ / tháng', '2–3 buổi / tuần'], ['950.000đ / tháng', 'Học full tất cả các buổi']] },
				{ name: 'Gói 3 tháng', rows: [['1.485.000đ / 3 tháng', '1 buổi / tuần'], ['2.050.000đ / 3 tháng', '2–3 buổi / tuần'], ['2.550.000đ / 3 tháng', 'Học full tất cả các buổi']], save: 'Tiết kiệm từ 165.000đ – 300.000đ so với đăng ký từng tháng' },
				{ name: 'Gói 6 tháng', rows: [['2.900.000đ / 6 tháng', '1 buổi / tuần'], ['4.050.000đ / 6 tháng', '2–3 buổi / tuần'], ['5.050.000đ / 6 tháng', 'Học full tất cả các buổi']], save: 'Tiết kiệm từ 400.000đ – 650.000đ so với đăng ký từng tháng' },
			],
		},
	],
	perSession: { name: 'Tính theo buổi (lớp offline)', rows: [['1 – 5 buổi', '162.000đ / buổi'], ['6 – 10 buổi', '135.000đ / buổi'], ['11 buổi trở lên', '108.000đ / buổi']] },
	perks: ['Giảm 10% mỗi bạn khi đăng ký lần đầu từ 2 bạn trở lên', 'Đăng ký khoá ★: tặng combo chì trị giá 385.000đ hoặc 1 hộp màu Pentel 12 màu trị giá 430.000đ', 'Đăng ký khoá ★★: tặng combo chì 385.000đ hoặc combo màu trị giá 765.000đ'],
};

/* Bài giới thiệu ngắn: một đoạn lời dẫn và lối vào các chương trình */
const khamPha = (path, title, accent, lead) => ({
	path,
	program: 'thieu-nhi',
	badge: 'Giáo dục mỹ thuật · 5/8/2024',
	title,
	accent,
	lead,
	blocks: [
		{
			type: 'courses',
			band: 'cyan',
			variant: 'mini',
			eyebrow: 'Chương trình',
			title: 'Bắt đầu từ đâu?',
			items: [
				{ name: 'Mỹ thuật thiếu nhi', to: '/zikzak-art-kid-or-my-thuat-thieu-nhi' },
				{ name: 'Mỹ thuật chuyên sâu', to: '/zikzak-art-pro-or-my-thuat-chuyen-sau' },
				{ name: 'Luyện thi đại học', to: '/zikzak-art-luyen-thi-dai-hoc' },
				{ name: 'Workshop nghệ thuật', to: '/zikzak-art-workshop' },
				{ name: 'Thiết kế đồ hoạ', to: '/graphic-design-or-thiet-ke-djo-hoa' },
				{ name: 'Vẽ kỹ thuật số', to: '/digital-painting-or-ve-ky-thuat-so' },
			],
		},
	],
});

export const coursePages = [
	khoaPhanMem({
		path: '/khoa-photoshop',
		name: 'Photoshop',
		lead: 'Chỉnh ảnh đẹp, thiết kế ấn tượng, biến ý tưởng thành hình ảnh — bắt đầu từ con số 0.',
		who: ['Người chưa biết Photoshop (bắt đầu từ 0)', 'Sinh viên, dân văn phòng', 'Người làm marketing, content', 'Freelancer muốn kiếm thêm thu nhập', 'Chủ shop muốn tự làm hình ảnh sản phẩm'],
		why: [
			{
				type: 'numbers',
				band: 'cyan',
				eyebrow: 'Lợi ích',
				title: 'Lợi ích khi học Photoshop',
				items: [
					{ title: 'Chỉnh sửa ảnh chuyên nghiệp', lines: ['Làm sáng ảnh bị tối, chỉnh màu đẹp hơn, làm da mịn, xoá mụn, xoá khuyết điểm.', 'Từ một bức ảnh “bình thường” trở thành ảnh “đẹp như studio”.'] },
					{ title: 'Tạo thiết kế ấn tượng', lines: ['Tự làm poster quảng cáo, banner Facebook, website, bài đăng social, menu, flyer, brochure.', 'Không cần thuê designer.'] },
					{ title: 'Biến ý tưởng thành hình ảnh', lines: ['Photoshop giúp bạn “hiện thực hoá” suy nghĩ thành hình ảnh.', 'Nghĩ được gì, làm ra được cái đó.'] },
					{ title: 'Mở rộng cơ hội nghề nghiệp', lines: ['Cần cho thiết kế đồ hoạ, marketing – content, bán hàng online, freelancer.', 'Nhận job chỉnh ảnh, làm banner – poster thuê, hoặc kiếm thêm thu nhập tại nhà.'] },
				],
			},
		],
		roadBand: 'cyan',
		steps: [
			{ title: 'Làm quen Photoshop', points: ['Giới thiệu phần mềm Photoshop', 'Giao diện làm việc (Workspace)', 'Mở – lưu file đúng cách', 'Làm quen với Layer'], notes: [['Kết quả', 'Hiểu cách Photoshop hoạt động']] },
			{ title: 'Công cụ cơ bản', points: ['Move, Crop, Brush, Eraser', 'Công cụ chọn vùng (Selection)', 'Cắt ảnh, chỉnh bố cục', 'Phím tắt quan trọng'], notes: [['Thực hành', 'Chỉnh sửa ảnh đơn giản']] },
			{ title: 'Layer & Mask', points: ['Hiểu rõ Layer hoạt động thế nào', 'Sử dụng Mask để ghép ảnh', 'Clipping Mask'], notes: [['Thực hành', 'Ghép ảnh cơ bản']] },
			{ title: 'Chỉnh sửa ảnh (Retouch)', points: ['Chỉnh sáng – tối – màu sắc', 'Làm đẹp da, xoá mụn', 'Xoá vật thể không mong muốn'], notes: [['Thực hành', 'Chỉnh ảnh chân dung / sản phẩm']] },
			{ title: 'Typography & bố cục', points: ['Cách chọn font', 'Cách đặt chữ đẹp', 'Nguyên tắc bố cục cơ bản'], notes: [['Thực hành', 'Thiết kế poster đơn giản']] },
			{ title: 'Thiết kế ứng dụng', points: ['Thiết kế banner Facebook', 'Ảnh quảng cáo', 'Nội dung social media'], notes: [['Thực hành', 'Tạo 1 sản phẩm hoàn chỉnh']] },
			{ title: 'Kỹ thuật nâng cao', points: ['Blend màu nâng cao', 'Hiệu ứng ánh sáng', 'Ghép ảnh sáng tạo'], notes: [['Thực hành', 'Tạo sản phẩm sáng tạo cá nhân']] },
			{ title: 'Dự án cuối khoá', points: ['Làm 1 sản phẩm hoàn chỉnh', 'Hướng dẫn chỉnh sửa & hoàn thiện', 'Xuất file đúng chuẩn'], notes: [['Kết quả', 'Có sản phẩm thực tế để sử dụng']] },
		],
		after: ['Chỉnh ảnh đẹp như studio', 'Tự thiết kế banner, poster', 'Ghép ảnh sáng tạo', 'Nhận job freelance chỉnh ảnh'],
	}),

	khoaPhanMem({
		path: '/khoa-illustration',
		name: 'Illustrator',
		lead: 'Phần mềm thiết kế vector quan trọng nhất cho Designer — học workflow thiết kế và sử dụng thành thạo qua bài tập thực tế.',
		who: ['Người mới bắt đầu, chưa biết sử dụng Illustrator', 'Sinh viên ngành thiết kế muốn học bài bản công cụ quan trọng nhất của ngành Design', 'Freelancer / Content Creator muốn tự tạo artwork, mascot, visual social media', 'Nhân viên Marketing muốn chủ động thiết kế social media, poster, banner', 'Người muốn theo nghề Designer, cần nền tảng thiết kế vector chuyên nghiệp'],
		why: [
			{
				type: 'numbers',
				band: 'yellow',
				eyebrow: 'Bạn sẽ học được gì?',
				title: 'Học xong, bạn làm được',
				items: [
					{ title: 'Giao diện Illustrator', lines: ['Hiểu toàn bộ workspace, panel và hệ thống công cụ quan trọng.'] },
					{ title: 'Pen Tool', lines: ['Sử dụng Pen Tool chính xác để vẽ vector chuyên nghiệp.'] },
					{ title: 'Logo & Vector', lines: ['Tự tạo logo, icon và illustration bằng vector.'] },
					{ title: 'Màu sắc', lines: ['Làm việc với gradient, color palette, blend màu và hệ thống màu trong thiết kế.'] },
					{ title: 'Poster & Social media', lines: ['Ứng dụng Illustrator vào thiết kế truyền thông thực tế.'] },
					{ title: 'Xuất file đúng chuẩn', lines: ['Hiểu quy trình export cho in ấn và digital.'] },
				],
			},
		],
		roadBand: 'yellow',
		steps: [
			{ title: 'Làm quen Illustrator', points: ['Illustrator là gì?', 'Phân biệt AI và Photoshop', 'Workspace & giao diện', 'Artboard…'] },
			{ title: 'Shape & Pen Tool', points: ['Shape Tool', 'Pathfinder', 'Align', 'Pen Tool', 'Curvature Tool…'] },
			{ title: 'Vector Illustration', points: ['Kỹ thuật vẽ vector', 'Shape building', 'Line art', 'Stroke', 'Expand object', 'Kỹ thuật bo góc'] },
			{ title: 'Màu sắc & Gradient', points: ['Hệ màu RGB / CMYK', 'Color palette', 'Gradient', 'Blend màu', 'Transparency', 'Appearance'] },
			{ title: 'Typography & Layout', points: ['Text Tool', 'Typography cơ bản', 'Layout design', 'Grid', 'Visual hierarchy', 'Cân bằng bố cục'] },
			{ title: 'Logo design', points: ['Quy trình thiết kế logo', 'Logo vector', 'Icon system', 'Geometry trong logo', 'Tối ưu logo'] },
			{ title: 'Poster & Social media design', points: ['Poster design', 'Banner', 'Social media', 'Kết hợp typography + vector', 'Mockup presentation'] },
			{ title: 'Final project', points: ['Hoàn thiện project cuối khoá', 'Sắp xếp file chuyên nghiệp', 'Package file', 'Export PNG / PDF / SVG / AI', 'Chuẩn file in cơ bản'] },
		],
		after: ['Thành thạo Adobe Illustrator', 'Sử dụng tốt Pen Tool', 'Tự thiết kế vector chuyên nghiệp', 'Tạo logo và social media design', 'Hiểu workflow thiết kế thực tế', 'Tự xuất file đúng chuẩn', 'Có nền tảng để học Branding & Graphic Design nâng cao'],
	}),

	khoaPhanMem({
		path: '/khoa-indesign',
		name: 'InDesign',
		lead: 'Làm chủ công cụ dàn trang: tổ chức cả hệ thống nội dung thành ấn phẩm chuyên nghiệp — magazine, sách, catalogue, brochure, ebook PDF, portfolio.',
		who: ['Người mới bắt đầu — chưa từng học thiết kế nhưng muốn làm chủ công cụ dàn trang chuyên nghiệp', 'Designer đồ hoạ muốn nâng cao kỹ năng layout, editorial và thiết kế xuất bản', 'Sinh viên thiết kế cần làm portfolio, đồ án, presentation, magazine', 'Nhân viên Marketing muốn tự thiết kế brochure, profile, proposal, tài liệu thương hiệu', 'Freelancer muốn tăng khả năng nhận dự án catalogue, ebook, hồ sơ năng lực'],
		why: [
			{
				type: 'stickers',
				band: 'green',
				eyebrow: 'Bạn sẽ học được gì?',
				title: 'Mười điều bạn mang về',
				items: ['Sử dụng thành thạo Adobe InDesign', 'Thiết kế magazine & editorial layout', 'Thiết kế brochure – catalogue – profile', 'Thiết kế ebook PDF chuyên nghiệp', 'Xuất file in đúng chuẩn', 'Kết hợp hiệu quả Photoshop & Illustrator với InDesign', 'Làm việc chuyên nghiệp với typography', 'Xây dựng grid system và bố cục nhiều trang', 'Thiết kế portfolio cá nhân chuyên nghiệp', 'Hiểu workflow thiết kế xuất bản thực tế'],
			},
		],
		roadBand: 'green',
		steps: [
			{ title: 'Làm quen InDesign', points: ['Tổng quan về InDesign', 'Giao diện phần mềm', 'Workspace', 'Pages & Document Setup', 'Làm việc với text và image', 'Các công cụ cơ bản', 'Thiết lập file đúng chuẩn'] },
			{ title: 'Nguyên lý bố cục', points: ['Tư duy bố cục trong editorial design', 'Grid system', 'Margin & Column', 'Hierarchy trong layout', 'Khoảng trắng trong thiết kế', 'Cân bằng thị giác'] },
			{ title: 'Typography', points: ['Font và hệ thống chữ', 'Character & Paragraph', 'Leading – Tracking – Kerning', 'Kết hợp font hiệu quả', 'Readability & Legibility', 'Typographic hierarchy'] },
			{ title: 'Hình ảnh và màu sắc', points: ['Làm việc với hình ảnh', 'Image Frame', 'Clipping Mask', 'Liên kết file', 'Color palette', 'Swatches & Gradient', 'Hệ màu RGB – CMYK'] },
			{ title: 'Dàn trang nâng cao', points: ['Master Pages', 'Parent Pages', 'Layout nhiều trang', 'Paragraph Style', 'Character Style', 'Object Style', 'Page Number', 'Tăng tốc workflow'] },
			{ title: 'Table, Infographic & Long document', points: ['Table trong InDesign', 'Thiết kế biểu bảng', 'Layout báo cáo', 'Mục lục tự động', 'Page Number', 'Book & Long Document'] },
			{ title: 'In ấn & Xuất file', points: ['Kiến thức in ấn cơ bản', 'Bleed & Crop Mark', 'Packaging file', 'Preflight', 'Xuất PDF in', 'Xuất PDF online', 'Chuẩn file cho nhà in'] },
			{ title: 'Final project', points: ['Hoàn thiện sản phẩm cuối khoá', 'Presentation layout', 'Feedback chỉnh sửa', 'Tối ưu portfolio', 'Định hướng ứng dụng thực tế'] },
		],
		after: ['Thành thạo công cụ InDesign', 'Hiểu tư duy layout chuyên nghiệp', 'Có sản phẩm portfolio sau khoá học', 'Ứng dụng thực tế trong công việc', 'Tự tin nhận dự án thiết kế dàn trang'],
	}),

	khoaPhanMem({
		path: '/khoa-premier',
		name: 'Premiere',
		lead: 'Học dựng video quảng cáo, vlog, cinematic, TikTok, YouTube — cắt ghép, chuyển cảnh, chỉnh màu, âm thanh chỉ sau 8 buổi thực hành.',
		who: ['Người mới bắt đầu — chưa từng học dựng video nhưng muốn tạo video đẹp và chuyên nghiệp', 'Content Creator muốn tự dựng TikTok, Reels, YouTube mà không phụ thuộc editor', 'Designer cần bổ sung kỹ năng video cho truyền thông và social media', 'Freelancer muốn mở rộng dịch vụ dựng video quảng cáo, social content, video thương hiệu', 'Chủ doanh nghiệp nhỏ muốn tự sản xuất video marketing tiết kiệm chi phí'],
		why: [
			{
				type: 'duo',
				band: 'lime',
				eyebrow: 'Lợi ích',
				title: 'Lợi ích khi học Premiere',
				items: [
					{ title: 'Kỹ năng dựng', lines: ['Biết cách dùng timeline, sequence, cut, trim, audio, export và workflow dựng video chuyên nghiệp.', 'Biết chỉnh màu video, tạo mood phim, thêm transition và motion cơ bản.', 'Làm việc nhanh hơn với project thực tế và quy trình dựng hiện đại.'] },
					{ title: 'Tự dựng được', lines: ['Video TikTok / Reels · Vlog du lịch · Video quảng cáo · Event Recap · Cinematic Video · Video YouTube · Social Media Content.', 'Export đúng chuẩn cho TikTok, Reels, YouTube, Facebook.', 'Kể chuyện bằng hình ảnh, tạo nhịp dựng, xây dựng cảm xúc, phối hợp hình ảnh + âm thanh.'] },
				],
			},
		],
		roadBand: 'dark',
		steps: [
			{ title: 'Làm quen Premiere', points: ['Giao diện phần mềm', 'Sequence & Timeline', 'Import footage', 'Cắt ghép cơ bản', 'Công cụ Selection / Razor', 'Export video cơ bản'] },
			{ title: 'Tư duy cảnh quay & nhịp dựng', points: ['Shot size & camera angle', 'Logic cắt dựng', 'Nhịp dựng video', 'Continuity editing', 'Thực hành dựng sequence ngắn'] },
			{ title: 'Chuyển cảnh & Storyboard', points: ['Transition cơ bản', 'Match cut', 'Smooth transition', 'Kịch bản quay video', 'Storyboard cho social video'] },
			{ title: 'Âm thanh & Speed Ramping', points: ['Chỉnh âm thanh', 'Mixing audio', 'Sound effects', 'Slow motion', 'Speed ramp', 'Sync nhạc theo beat'] },
			{ title: 'Thực hành quay & Dựng thô', points: ['Quay footage thực tế', 'Organize project', 'Rough cut', 'Chọn shot hiệu quả', 'Dựng video theo brief'] },
			{ title: 'Color grading & Title', points: ['Chỉnh màu cơ bản', 'Lumetri Color', 'LUTs', 'Typography trong video', 'Motion title', 'Intro / Outro'] },
			{ title: 'Keyframe & Effects', points: ['Animation cơ bản', 'Keyframe', 'Motion effects', 'Zoom transition', 'Masking cơ bản', 'Hiệu ứng nâng cao'] },
			{ title: 'Final project', points: ['Hoàn thiện video cuối khoá', 'Export chuẩn nền tảng', 'Feedback & chỉnh sửa', 'Thuyết trình sản phẩm', 'Xây dựng portfolio video'] },
		],
		after: ['Thành thạo Premiere Pro', 'Hiểu tư duy dựng phim', 'Tự tạo content chất lượng', 'Hoàn thiện portfolio cá nhân'],
	}),

	khoaPhanMem({
		path: '/khoa-after-effects',
		name: 'After Effects',
		lead: 'Từ người mới hoàn toàn đến tự tạo được video motion graphics, intro, hiệu ứng và content animation chuyên nghiệp chỉ sau 8 buổi.',
		who: ['Người mới bắt đầu học Motion Graphics', 'Designer muốn nâng cấp kỹ năng animation', 'Content Creator / Video Editor', 'Sinh viên thiết kế đồ hoạ', 'Người làm social media marketing', 'Freelancer muốn tăng giá trị công việc'],
		why: [
			{
				type: 'numbers',
				band: 'lime',
				eyebrow: 'Lợi ích',
				title: 'Lợi ích khi học After Effects',
				items: [
					{ title: 'Video motion hiện đại', lines: ['Thiết kế video motion dành cho social media, quảng cáo và thương hiệu.'] },
					{ title: 'Intro & logo animation', lines: ['Tự tạo intro YouTube, logo animation, opening video chuyên nghiệp.'] },
					{ title: 'Hiệu ứng', lines: ['Glow, particle, transition, distortion, light effect, camera movement…'] },
					{ title: 'Kinetic typography', lines: ['Tạo video typography chuyển động sinh động theo nhạc và nội dung.'] },
					{ title: 'Workflow chuẩn', lines: ['Biết workflow chuẩn để tự phát triển lên Motion Designer hoặc Video Editor.'] },
				],
			},
		],
		roadBand: 'cyan',
		steps: [
			{ title: 'Làm quen với After Effects', points: ['Giao diện phần mềm', 'Composition', 'Timeline', 'Layer', 'Import file', 'Animation cơ bản', 'Keyframe'] },
			{ title: 'Motion graphic cơ bản', points: ['Position', 'Scale', 'Rotation', 'Opacity', 'Easy Ease', 'Graph Editor'] },
			{ title: 'Kinetic Typography', points: ['Typography animation', 'Text transition', 'Nhịp điệu chuyển động', 'Sync với âm thanh'] },
			{ title: 'Transition & Effect', points: ['Transition', 'Blur', 'Glow', 'Distortion', 'Light effect', 'Camera movement'] },
			{ title: 'Storyboard & Video Motion', points: ['Tư duy storyboard', 'Xây dựng flow chuyển động', 'Motion storytelling'] },
			{ title: 'Character Animation cơ bản', points: ['Puppet Tool', 'Rigging đơn giản', 'Character movement', 'Facial expression'] },
			{ title: 'Hiệu ứng nâng cao', points: ['Particle', '3D Layer', 'Camera', 'Expression cơ bản', 'Motion nâng cao'] },
			{ title: 'Final project', points: ['Hoàn thiện project cuối khoá', 'Thuyết trình sản phẩm', 'Chỉnh sửa & feedback'] },
		],
		after: ['Làm Motion Graphics', 'Tạo video animation', 'Thiết kế Kinetic Typography', 'Làm content TikTok / Reels', 'Nhận job freelance', 'Nâng cấp portfolio', 'Ứng tuyển Motion Designer'],
	}),

	khoaPhanMem({
		path: '/khoa-capcut',
		name: 'CapCut',
		lead: 'Thành thạo CapCut từ cơ bản đến nâng cao — tự quay, dựng, edit và tạo video thu hút ngay cả khi chưa từng học trước đó.',
		who: ['Học sinh, sinh viên muốn học edit video để sáng tạo nội dung và phát triển kỹ năng nghề nghiệp', 'Content creator muốn nâng cấp kỹ năng dựng video cho TikTok, Reels và YouTube', 'Chủ shop, kinh doanh online muốn tự làm video quảng cáo và social content cho thương hiệu', 'Nhân viên Marketing muốn tự quay dựng video bán hàng nhanh và chuyên nghiệp', 'Người mới bắt đầu muốn học một công cụ dễ dùng và thực tế'],
		why: [
			{
				type: 'stickers',
				band: 'cyan',
				eyebrow: 'Điểm nổi bật',
				title: 'Điểm nổi bật của khoá học',
				items: ['CapCut PC & Mobile — linh hoạt trong mọi tình huống làm việc', 'Cập nhật xu hướng video mới trên TikTok và Social Media', 'Thực hành 100% — mỗi buổi đều có bài tập và sản phẩm thực tế', 'Giáo trình dễ hiểu cho cả người mới bắt đầu'],
			},
		],
		roadBand: 'dark',
		steps: [
			{ title: 'Fundamentals of CapCut', points: ['Tổng quan về ngành Video Content', 'Làm quen giao diện CapCut', 'Các công cụ dựng video cơ bản', 'Cắt ghép và sắp xếp timeline', 'Xuất file đúng chuẩn Social Media'] },
			{ title: 'Tư duy quay video', points: ['Tư duy bố cục hình ảnh', 'Các góc máy phổ biến', 'Kỹ thuật quay bằng điện thoại', 'Chuyển động camera cơ bản', 'Thực hành quay video thực tế'] },
			{ title: 'Keyframe & Motion', points: ['Kỹ thuật Keyframe', 'Animation cơ bản trong video', 'Hiệu ứng chuyển động', 'Speed ramp và slow motion', 'Ứng dụng motion trong video ngắn'] },
			{ title: 'Text, Effects & Audio', points: ['Thiết kế typography trong video', 'Hiệu ứng text động', 'Chọn nhạc và sync nhịp', 'Chỉnh âm thanh cơ bản', 'Green Screen & tách nền'] },
			{ title: 'Storytelling & Script', points: ['Quy trình sản xuất video content', 'Tư duy xây dựng nội dung', 'Viết kịch bản video ngắn', 'Storytelling cho TikTok & Reels', 'Thực hành sửa bài tại lớp'] },
			{ title: 'Color grading & Retouch', points: ['Kiến thức ánh sáng trong video', 'Chỉnh màu bằng CapCut', 'Color tone điện ảnh', 'Retouch và làm đẹp nhân vật', 'Tạo mood video chuyên nghiệp'] },
			{ title: 'CapCut mobile workflow', points: ['Workflow dựng video trên điện thoại', 'Hiệu ứng nổi bật trên CapCut Mobile', 'Tối ưu tốc độ edit', 'Export video chất lượng cao', 'Thực hành dựng video hoàn chỉnh'] },
			{ title: 'AI Tools & Final project', points: ['Ứng dụng AI trong CapCut', 'Auto Caption & AI Effects', 'Tài nguyên video miễn phí', 'Hoàn thiện Final Project', 'Review & định hướng phát triển nghề nghiệp'] },
		],
		afterTitle: 'Sau khoá học bạn làm được gì?',
		after: ['Dựng video chuyên nghiệp bằng CapCut', 'Tạo video ngắn bắt trend (TikTok, Reels, Shorts)', 'Thành thạo CapCut PC & Mobile', 'Tự sản xuất video content: lên ý tưởng, viết kịch bản, quay và hậu kỳ'],
	}),

	khoaPhanMem({
		path: '/khoa-canva',
		name: 'Canva',
		lead: 'Thiết kế social media, poster, slide và video chuyên nghiệp chỉ với Canva — không cần biết design vẫn học được.',
		who: ['Học sinh, sinh viên', 'Nhân viên văn phòng', 'Content creator', 'Chủ shop / kinh doanh online', 'Người mới bắt đầu'],
		why: [
			{
				type: 'numbers',
				band: 'green',
				eyebrow: 'Điểm nổi bật',
				title: 'Điểm nổi bật của khoá học',
				items: [
					{ title: 'Tặng tài nguyên', lines: ['Template, font và tài nguyên thiết kế tặng kèm.'] },
					{ title: 'Giảng viên hỗ trợ trực tiếp', lines: ['Được hướng dẫn và chỉnh bài trực tiếp trong suốt khoá học.'] },
					{ title: 'Thực hành 100%', lines: ['Mỗi buổi học đều có bài tập thực tế.'] },
					{ title: 'Nhiều dạng ấn phẩm', lines: ['Thiết kế được nhiều dạng ấn phẩm khác nhau.'] },
				],
			},
		],
		roadBand: 'dark',
		steps: [
			{ title: 'Làm quen Canva', points: ['Giới thiệu Canva & tư duy thiết kế cơ bản', 'Giao diện và thao tác cơ bản', 'Làm việc với kho template và tài nguyên', 'Xuất file đúng chuẩn'] },
			{ title: 'Hình ảnh & Text', points: ['Chỉnh sửa hình ảnh trên Canva', 'Cắt ghép và xử lý ảnh cơ bản', 'Typography cơ bản', 'Kết hợp text và hình ảnh hiệu quả'] },
			{ title: 'Bố cục & Màu sắc', points: ['Dòng chảy thị giác', 'Quy tắc bố cục trong thiết kế', 'Lý thuyết màu sắc cơ bản', 'Thực hành thiết kế thiệp / banner'] },
			{ title: 'Thiết kế Poster', points: ['Nguyên lý thiết kế poster', 'Tư duy sắp xếp thông tin', 'Thiết kế poster truyền thông', 'Thực hành chỉnh sửa layout'] },
			{ title: 'Social media design', points: ['Các định dạng social phổ biến', 'Thiết kế bài đăng Facebook / Instagram', 'Thumbnail & Story', 'Tối ưu hình ảnh social media'] },
			{ title: 'Thiết kế slide', points: ['Tư duy thiết kế slide hiện đại', 'Layout slide chuyên nghiệp', 'Animation & chuyển cảnh', 'Thuyết trình bằng Canva'] },
			{ title: 'Video với Canva', points: ['Tổng quan video editing trên Canva', 'Timeline & animation cơ bản', 'Chèn nhạc, hiệu ứng và text motion', 'Thực hành dựng video ngắn'] },
			{ title: 'Final project', points: ['Hoàn thiện sản phẩm cuối khoá', 'Chỉnh sửa và tối ưu thiết kế', 'Chia sẻ kinh nghiệm học tập', 'Định hướng ứng dụng Canva trong công việc'] },
		],
		afterTitle: 'Sau khoá học bạn làm được gì?',
		after: ['Thiết kế social media nhanh chóng', 'Tự làm slide thuyết trình ấn tượng', 'Tự tạo video content đơn giản', 'Tự chủ hình ảnh thương hiệu', 'Nhận file bài giảng & tài nguyên thực hành', 'Hỗ trợ sau khoá học, review bài tập trực tiếp'],
	}),

	khoaPhanMem({
		path: '/khoa-thiet-ke-ui',
		name: 'UI Design',
		lead: 'Thiết kế Website & Mobile App chuyên nghiệp bằng Figma — học thực chiến ngay trong khoá và hoàn thiện Portfolio.',
		who: ['Người mới bắt đầu muốn học thiết kế UI bài bản', 'Sinh viên ngành Thiết kế, Multimedia, Marketing, CNTT', 'Graphic Designer muốn chuyển sang UI/UX Design', 'Freelancer muốn mở rộng dịch vụ thiết kế Website / App', 'Chủ shop, startup muốn tự thiết kế giao diện sản phẩm số'],
		why: [
			{
				type: 'stickers',
				band: 'green',
				eyebrow: 'Lợi ích',
				title: 'Lợi ích khi học thiết kế UI',
				items: ['Làm quen và sử dụng thành thạo công cụ thiết kế UI phổ biến nhất hiện nay', 'Thiết kế giao diện ứng dụng iOS và Android theo chuẩn hiện đại', 'Hiểu quy trình tạo bố cục giao diện logic, dễ sử dụng và hiện đại', 'Biến thiết kế tĩnh thành trải nghiệm tương tác chuyên nghiệp', 'Tự tạo giao diện website bán hàng, landing page và trang giới thiệu sản phẩm'],
			},
		],
		roadBand: 'cyan',
		steps: [
			{ title: 'Fundamentals', points: ['Tổng quan về UI/UX Design', 'Làm quen giao diện Figma', 'Công cụ và thao tác cơ bản', 'Quy trình thiết kế giao diện hiện đại'] },
			{ title: 'Layout & Wireframe', points: ['Nguyên lý bố cục trong UI', 'Grid System và khoảng cách', 'Wireframe cho Website / App', 'Thực hành xây dựng layout'] },
			{ title: 'Typography & Color', points: ['Typography trong giao diện số', 'Phối màu UI hiện đại', 'Visual Hierarchy', 'Thực hành thiết kế section giao diện'] },
			{ title: 'Landing Page Design', points: ['Cấu trúc Landing Page hiệu quả', 'Thiết kế Hero Banner', 'CTA & hành vi người dùng', 'Thiết kế Landing Page hoàn chỉnh'] },
			{ title: 'iOS Design', points: ['iOS Design Guideline', 'Thiết kế giao diện Mobile App', 'Components & UI Elements', 'Thực hành app UI'] },
			{ title: 'Material Design', points: ['Material Design System', 'Thiết kế Android App', 'Design consistency', 'Thực hành giao diện thực tế'] },
			{ title: 'Prototype', points: ['Tạo Prototype trong Figma', 'Tạo chuyển động và tương tác', 'Flow điều hướng người dùng', 'Demo sản phẩm UI'] },
			{ title: 'Final Project', points: ['Hoàn thiện dự án cuối khoá', 'Trình bày và bảo vệ sản phẩm', 'Chỉnh sửa Portfolio', 'Đánh giá & định hướng nghề nghiệp'] },
		],
		after: ['Dùng thành thạo Figma', 'Thiết kế app iOS & Android', 'Dựng landing page, website bán hàng', 'Có portfolio UI để đi làm hoặc nhận job'],
		afterTitle: 'Học xong bạn sẽ…',
	}),

	/* ───────────── Lộ trình đồ hoạ ───────────── */
	{
		path: '/gd-khoa-chuyen-sau',
		program: 'do-hoa',
		badge: 'Lộ trình 6 tháng',
		title: 'Thiết Kế Đồ Hoạ',
		accent: 'Chuyên Sâu',
		lead: 'Khoá học từ cơ bản đến chuyên sâu dành cho người muốn trở thành Graphic Designer chuyên nghiệp.',
		mascotKey: 'designer',
		blocks: [
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Khoá học dành cho',
				items: ['Học sinh – sinh viên muốn theo đuổi ngành Thiết kế Đồ hoạ và phát triển sự nghiệp trong lĩnh vực sáng tạo – truyền thông', 'Nhân sự ngành sáng tạo tại Agency, Studio, Production House hoặc doanh nghiệp cần nâng cao kỹ năng thiết kế chuyên nghiệp', 'Người muốn chuyển ngành, bổ sung kỹ năng mới và mở rộng cơ hội việc làm'],
			},
			{
				type: 'numbers',
				band: 'cyan',
				eyebrow: 'Bạn sẽ được học gì?',
				title: 'Vì sao lộ trình này khác?',
				items: [
					{ title: 'Hệ thống hoá kiến thức', lines: ['Nội dung xây dựng cho cả người mới lẫn người đã có kiến thức cơ bản, tiếp cận thiết kế theo lộ trình rõ ràng và dễ hiểu.'] },
					{ title: 'Phương pháp đào tạo hiện đại', lines: ['Quan sát – tổng hợp – phân tích – đánh giá – tổng kết để tạo ra một bản thiết kế hoàn chỉnh, thay vì chỉ học phần mềm đơn lẻ.'] },
					{ title: 'Tính ứng dụng cao', lines: ['Lý thuyết luôn đi kèm thực hành: làm bài tập, xử lý brief thực tế và xây dựng sản phẩm thật trong suốt khoá học.'] },
					{ title: 'Tiết kiệm thời gian', lines: ['Lộ trình 6 tháng tập trung vào những phần quan trọng nhất, tránh học lan man.'] },
				],
			},
			{
				type: 'roadmap',
				band: 'dark',
				eyebrow: 'Lộ trình đào tạo',
				title: 'Năm chặng của 72 buổi',
				items: [
					{ title: 'Tư duy thiết kế & nguyên lý thị giác', points: ['Bố cục trong thiết kế (Layout Principles)', 'Tư duy thị giác và cách đặt mắt người xem', 'Màu sắc và tâm lý màu sắc', 'Hệ thống phân cấp thông tin (Visual Hierarchy)', 'Grid System trong thiết kế hiện đại', 'Cách xây dựng concept và moodboard'], notes: [['Kết quả', 'Hiểu nền tảng cốt lõi của một thiết kế tốt; biết cách phân tích và phát triển ý tưởng']] },
					{ title: 'Công cụ thiết kế chuyên nghiệp', points: ['Photoshop: chỉnh sửa hình ảnh, retouch cơ bản, poster, social media', 'Illustrator: vector, logo, bao bì sản phẩm', 'InDesign: dàn trang chuyên sâu, catalogue – profile – sách'], notes: [['Kết quả', 'Thành thạo các công cụ phổ biến; tự tin triển khai sản phẩm từ ý tưởng đến hoàn thiện']] },
					{ title: 'Brand Identity', points: ['Tư duy xây dựng thương hiệu', 'Logo Design', 'Màu sắc thương hiệu', 'Typography trong Brand Identity', 'Hệ thống nhận diện cơ bản', 'Brand guideline cơ bản'], notes: [['Kết quả', 'Hiểu cách xây dựng hình ảnh thương hiệu hoàn chỉnh; có khả năng phát triển dự án branding thực tế']] },
					{ title: 'Typography & dàn trang chuyên nghiệp', points: ['Cách lựa chọn và phối hợp font chữ', 'Typography trong poster, social media, branding', 'Thiết kế dàn trang sách, catalogue, profile', 'Bố cục đẹp – rõ ràng – chuyên nghiệp'], notes: [['Kết quả', 'Sử dụng chữ đúng và hiệu quả; thiết kế bố cục chuyên nghiệp, thẩm mỹ cao']] },
					{ title: 'Thiết kế bao bì & ấn phẩm thực tế', points: ['Tư duy thiết kế bao bì theo khách hàng mục tiêu', 'Phân tích sản phẩm và định vị thương hiệu', 'Bao bì mỹ phẩm, thực phẩm, handmade', 'Poster quảng cáo · Brochure – Flyer – Catalogue'], notes: [['Kết quả', 'Tạo sản phẩm có tính ứng dụng cao; hiểu cách thiết kế phục vụ mục tiêu kinh doanh']] },
				],
			},
			{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Thông tin khoá học', title: 'Khoá học ở một cái nhìn', items: ['6 tháng', '72 buổi học', '1 đồ án cuối khoá', '15.900.000đ'] },
			{
				type: 'results',
				eyebrow: 'Đầu ra',
				title: 'Kết quả sau khoá học',
				items: [
					{ text: 'Tư duy sáng tạo đa chiều, linh hoạt và hiện đại' },
					{ text: 'Sử dụng và kết hợp các yếu tố đồ hoạ hiệu quả, có tính thẩm mỹ cao' },
					{ text: 'Thành thạo Photoshop – Illustrator – InDesign' },
					{ text: 'Vận dụng lý thuyết vào thiết kế bộ Brand Identity hoàn chỉnh' },
					{ text: 'Nhận chứng chỉ hoàn thành khoá học Thiết kế Đồ hoạ Chuyên sâu' },
				],
			},
		],
	},

	{
		path: '/gd-khoa-ux-ui-toan-dien',
		program: 'do-hoa',
		badge: 'Lộ trình 3 tháng',
		title: 'Thiết Kế',
		accent: 'UI UX Toàn Diện',
		lead: 'Làm chủ tư duy thiết kế sản phẩm số – xây dựng Portfolio chuyên nghiệp – sẵn sàng đi làm thực tế.',
		mascotKey: 'designer',
		blocks: [
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Khoá học dành cho',
				items: ['Học sinh – sinh viên muốn định hướng nghề nghiệp rõ ràng trong lĩnh vực sáng tạo, công nghệ và thiết kế sản phẩm số', 'Designer muốn chuyển ngành: Graphic Designer, Freelancer, Content Creator mở rộng sang Product Design', 'Người đi làm muốn nâng cấp kỹ năng: Developer, Marketing, Product Executive muốn hiểu sâu hơn về trải nghiệm người dùng và quy trình sản phẩm'],
			},
			{
				type: 'stickers',
				band: 'green',
				eyebrow: 'Điểm khác biệt',
				title: 'ZikZak đồng hành cùng bạn',
				items: ['Lộ trình học tinh gọn, dễ hiểu, ứng dụng cao', 'Tư vấn lộ trình miễn phí', 'Hỗ trợ trước – trong – sau khoá học', 'Đội ngũ giảng viên giàu kinh nghiệm'],
			},
			{
				type: 'roadmap',
				band: 'cyan',
				eyebrow: 'Lộ trình đào tạo',
				title: 'Năm học phần',
				items: [
					{ tag: 'Học phần 01', title: 'UX Design Essentials (2 buổi)', points: ['UX là gì?', 'UI và UX khác nhau như thế nào?', 'UX Roles trong doanh nghiệp', 'Design Thinking', 'Tư duy thiết kế lấy người dùng làm trung tâm'] },
					{ tag: 'Học phần 02', title: 'UX Research (4 buổi)', points: ['UX Research trong doanh nghiệp', 'Các phương pháp UX Research', 'User Persona', 'Customer Journey Map (CJM)', 'Phân tích hành vi người dùng', 'Xác định pain point & nhu cầu thật sự'] },
					{ tag: 'Học phần 03', title: 'UX Design (2 buổi)', points: ['Problem Solving', 'User Flow', 'Information Architecture', 'Wireframe cơ bản đến nâng cao', 'Giải pháp thiết kế phù hợp với hành vi người dùng'] },
					{ tag: 'Học phần 04', title: 'Design Tool (2 buổi)', points: ['Figma Design', 'Figma Prototype', 'FigJam', 'Auto Layout', 'Components', 'Interactive Prototype'] },
					{ tag: 'Học phần 05', title: 'UI Design (6 buổi)', points: ['UI Elements', 'Color Theory', 'Typography', 'Layout System', 'Grid System', 'Design System', 'Responsive Design', 'Visual Hierarchy', 'UI Practice Project'] },
				],
			},
			{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Thông tin khoá học', title: 'Khoá học ở một cái nhìn', items: ['3 tháng', '24 buổi học', 'Hỗ trợ học bù linh hoạt', '9.000.000đ'] },
			{
				type: 'results',
				eyebrow: 'Đầu ra',
				title: 'Kết quả sau khoá học',
				items: [
					{ text: 'Tư duy thiết kế sản phẩm bài bản giúp bạn phát triển lâu dài trong ngành UX/UI' },
					{ text: 'Thành thạo Figma, FigJam, Prototype, Wireframe, Design System và quy trình làm việc thực tế' },
					{ text: 'Sở hữu Portfolio chất lượng, được giảng viên review kỹ lưỡng trước khi ứng tuyển' },
					{ text: 'Chứng chỉ hoàn thành khoá học giúp làm đẹp hồ sơ và tăng lợi thế cạnh tranh' },
				],
			},
		],
	},

	/* ───────────── Vẽ kỹ thuật số ───────────── */
	{
		path: '/khoa-ve-digital-toan-dien',
		program: 'ky-thuat-so',
		badge: '56 buổi',
		title: 'Khoá Vẽ',
		accent: 'Digital Toàn Diện',
		lead: 'Đi từng bước từ làm quen công cụ, luyện nét, dựng hình, phối màu đến hoàn thiện một artwork cá nhân.',
		mascotKey: 'digital',
		blocks: [
			{
				type: 'story',
				eyebrow: 'Yêu thích vẽ digital?',
				title: 'Không chỉ học phần mềm',
				paragraphs: ['Bạn yêu thích vẽ digital nhưng chưa biết bắt đầu từ đâu? Khoá học giúp bạn làm quen công cụ, luyện nét, dựng hình, phối màu và hoàn thiện artwork cá nhân.', 'Bạn còn được rèn tư duy quan sát, sửa bài, tạo nhân vật, không gian và cảm xúc cho tranh.'],
			},
			{
				type: 'stickers',
				band: 'lime',
				check: false,
				eyebrow: 'Bạn sẽ được học gì?',
				title: 'Năm mảng kiến thức',
				items: ['Công cụ vẽ Digital', 'Nền tảng mỹ thuật', 'Thiết kế nhân vật', 'Vẽ bối cảnh và minh hoạ', 'Phát triển phong cách cá nhân'],
			},
			{
				type: 'roadmap',
				band: 'dark',
				eyebrow: 'Chương trình đào tạo · 56 buổi',
				title: 'Sáu chặng học',
				items: [
					{ title: 'Nhập môn Digital Drawing', points: ['Làm quen với phần mềm, bảng vẽ, layer và các thao tác cơ bản. Học viên bắt đầu bằng luyện nét, dựng hình đơn giản và kiểm soát tay vẽ trên môi trường digital.'] },
					{ title: 'Nền tảng mỹ thuật ứng dụng', points: ['Các kiến thức quan trọng như hình khối, tỷ lệ, bố cục, phối cảnh và cách quan sát vật thể.', 'Giúp tranh không bị sai hình, lệch bố cục hoặc thiếu chiều sâu; xây dựng một bức tranh chắc từ nền tảng.'] },
					{ title: 'Màu sắc, ánh sáng và chất liệu', points: ['Cách phối màu, tạo sáng tối, xử lý khối và thể hiện chất liệu trong tranh digital.', 'Màu đẹp hơn, ánh sáng hợp lý hơn và bề mặt vật thể thuyết phục hơn.'] },
					{ title: 'Thiết kế nhân vật', points: ['Cách phát triển nhân vật từ ý tưởng đến dáng pose, biểu cảm, trang phục, phụ kiện và bảng màu.', 'Không chỉ vẽ nhân vật đẹp, mà còn biết cho nhân vật có cá tính, câu chuyện và phong cách riêng.'] },
					{ title: 'Không gian, bối cảnh và kể chuyện bằng hình ảnh', points: ['Cách xây dựng bối cảnh, đặt nhân vật vào không gian và tạo chiều sâu cho tranh.', 'Artwork có câu chuyện hơn: không còn là một hình rời rạc mà trở thành một khung cảnh có cảm xúc.'] },
					{ title: 'Hoàn thiện artwork và portfolio cá nhân', points: ['Tổng hợp kiến thức để hoàn thiện một artwork cá nhân từ sketch, màu sắc, ánh sáng đến chi tiết cuối cùng.', 'Sản phẩm cuối khoá dùng để đăng tải, lưu vào portfolio hoặc làm nền tảng cho các dự án sáng tạo tiếp theo.'] },
				],
			},
			{
				type: 'numbers',
				band: 'cyan',
				eyebrow: 'Sau khoá học',
				title: 'Bạn sẽ làm được gì?',
				items: [
					{ title: 'Hoạ sĩ truyện tranh', lines: ['Thiết kế nhân vật, biểu cảm và bối cảnh để phát triển truyện tranh, webtoon hoặc các câu chuyện bằng hình ảnh theo phong cách riêng.'] },
					{ title: 'Hoạ sĩ minh hoạ', lines: ['Sáng tạo hình ảnh minh hoạ cho bìa sách, poster, social media, ấn phẩm truyền thông hoặc các dự án sáng tạo cá nhân.'] },
					{ title: 'Hoạ sĩ concept', lines: ['Lên ý tưởng hình ảnh cho nhân vật, trang phục, đạo cụ và bối cảnh, làm nền tảng cho game, truyện tranh hoặc các dự án hình ảnh 2D.'] },
					{ title: 'Character designer', lines: ['Xây dựng nhân vật có ngoại hình, màu sắc, trang phục và cá tính rõ ràng, phù hợp với minh hoạ, truyện tranh, thương hiệu hoặc dự án sáng tạo.'] },
				],
			},
			{ type: 'stickers', check: false, eyebrow: 'Thông tin khoá học', title: 'Khoá học ở một cái nhìn', items: ['56 buổi', '6 chặng học', '21.900.000đ'] },
		],
	},

	{
		path: '/khoa-ve-photoshop',
		program: 'ky-thuat-so',
		badge: '32 buổi',
		title: 'Khoá Vẽ',
		accent: 'Photoshop Painting',
		lead: 'Dành cho người yêu vẽ kỹ thuật số, concept art và illustration bằng Adobe Photoshop — làm chủ hình khối, ánh sáng, màu sắc.',
		mascotKey: 'digital',
		blocks: [
			{
				type: 'numbers',
				band: 'yellow',
				eyebrow: 'Vì sao chọn khoá này?',
				title: 'Học như một Artist',
				items: [
					{ title: 'Học theo tư duy hội hoạ thực tế', lines: ['Không chỉ học công cụ Photoshop mà còn học cách “tư duy như một artist”.'] },
					{ title: 'Thực hành liên tục theo project', lines: ['Mỗi buổi học đều có bài tập và artwork thực tế để luyện kỹ năng.'] },
					{ title: 'Mentor chỉnh bài trực tiếp', lines: ['Góp ý chi tiết về bố cục, ánh sáng, màu sắc và kỹ thuật render.'] },
					{ title: 'Giáo trình hiện đại – dễ tiếp cận', lines: ['Lộ trình rõ ràng cho cả người mới bắt đầu.'] },
					{ title: 'Học theo phong cách industry', lines: ['Tiếp cận workflow của Illustration, Game Art và Concept Art hiện đại.'] },
				],
			},
			{
				type: 'roadmap',
				band: 'dark',
				eyebrow: 'Chương trình đào tạo · 32 buổi',
				title: 'Năm chặng của một Artist',
				items: [
					{ title: 'Foundation', points: ['Làm quen với tư duy Digital Painting', 'Tư duy hình khối', 'Ánh sáng và bóng đổ', 'Màu sắc trong hội hoạ', 'Bố cục thị giác', 'Cách quan sát và phân tích hình ảnh'] },
					{ title: 'Photoshop for Artists', points: ['Thành thạo Photoshop dành riêng cho vẽ Digital Art', 'Brush & Brush Settings', 'Layer Workflow', 'Masking', 'Blending', 'Texture', 'Lighting Effect…'] },
					{ title: 'Photoshop for Artists — chuyên sâu', points: ['Character Design', 'Environment Design', 'Anatomy cơ bản', 'Facial Structure', 'Pose & Gesture', 'Material Rendering', 'Cinematic Lighting', 'Mood & Atmosphere'] },
					{ title: 'Creative Development', points: ['Xây dựng tư duy sáng tạo và phong cách cá nhân', 'Cách phát triển idea', 'Art Direction cơ bản', 'Storytelling bằng hình ảnh', 'Xây dựng visual mood', 'Phân tích artwork chuyên nghiệp', 'Tạo phong cách cá nhân'] },
					{ title: 'Final Project & Portfolio', points: ['Hoàn thiện dự án cuối khoá như một Artist thực thụ', 'Thực hiện artwork hoàn chỉnh', 'Được mentor chỉnh bài trực tiếp', 'Hoàn thiện portfolio cá nhân', 'Học cách trình bày artwork chuyên nghiệp', 'Định hướng phát triển nghề nghiệp trong lĩnh vực sáng tạo'] },
				],
			},
			{
				type: 'stickers',
				band: 'lime',
				eyebrow: 'Xuyên suốt 32 buổi học',
				title: 'Bạn sẽ nhận được',
				items: ['Feedback trực tiếp từ Mentor: chỉnh chi tiết ánh sáng, màu sắc, bố cục và kỹ thuật render', 'Học theo workflow của Artist hiện đại', 'Xây dựng portfolio ngay trong quá trình học', 'Mỗi giai đoạn đều có bài tập và artwork thực tế'],
			},
			{ type: 'stickers', check: false, eyebrow: 'Thông tin khoá học', title: 'Khoá học ở một cái nhìn', items: ['32 buổi', '5 chặng học', '14.500.000đ'] },
		],
	},

	{
		path: '/khoa-ve-procreate',
		program: 'ky-thuat-so',
		badge: '32 buổi',
		title: 'Khoá Vẽ',
		accent: 'Procreate',
		lead: 'Vẽ digital trên iPad — biến ý tưởng thành tranh minh hoạ chuyên nghiệp chỉ với iPad và Apple Pencil.',
		mascotKey: 'digital',
		blocks: [
			{
				type: 'path',
				eyebrow: 'Dành cho ai',
				title: 'Khoá học phù hợp với',
				items: ['Người mới bắt đầu vẽ digital', 'Học sinh – sinh viên yêu thích minh hoạ', 'Designer muốn bổ sung kỹ năng vẽ tay', 'Content creator cần tự tạo hình ảnh riêng', 'Người muốn làm sticker, tranh cá nhân hoặc portfolio', 'Các bạn muốn phát triển nghề freelance illustration'],
			},
			{
				type: 'numbers',
				band: 'green',
				eyebrow: 'Vì sao chọn khoá này?',
				title: 'Học dễ hiểu, thực hành ngay',
				items: [
					{ title: 'Học dễ hiểu, thực hành ngay', lines: ['Không học lý thuyết khô khan. Mỗi buổi học gắn với bài thực hành cụ thể để thấy rõ sự tiến bộ qua từng sản phẩm.'] },
					{ title: 'Làm chủ Procreate từ căn bản', lines: ['Dùng brush, layer, màu sắc, clipping mask, blend mode, texture… để vẽ nhanh, sạch và chuyên nghiệp hơn.'] },
					{ title: 'Phát triển tư duy vẽ minh hoạ', lines: ['Học cách lên ý tưởng, dựng bố cục, phối màu, xử lý ánh sáng và hoàn thiện tranh có phong cách riêng.'] },
					{ title: 'Có sản phẩm thật sau khoá học', lines: ['Tự vẽ sticker, nhân vật, tranh minh hoạ, avatar, postcard hoặc artwork để đưa vào portfolio.'] },
				],
			},
			{
				type: 'roadmap',
				band: 'dark',
				eyebrow: 'Chương trình đào tạo · 32 buổi',
				title: 'Năm chặng học',
				items: [
					{ title: 'Làm quen Procreate', points: ['Học cách sử dụng giao diện, canvas, layer, brush, Apple Pencil và các thao tác quan trọng để bắt đầu vẽ digital dễ dàng hơn.'] },
					{ title: 'Nền tảng nét vẽ và bố cục', points: ['Cách phác thảo, đi nét, dựng hình, sắp xếp bố cục và tạo điểm nhấn để tranh rõ ràng, cân đối và thu hút hơn.'] },
					{ title: 'Màu sắc, ánh sáng và texture', points: ['Biết cách chọn bảng màu, lên màu sạch, tạo bóng đổ, thêm chất liệu và làm tranh có chiều sâu hơn.'] },
					{ title: 'Vẽ nhân vật, sticker và minh hoạ ứng dụng', points: ['Thực hành vẽ nhân vật stylized, biểu cảm, phụ kiện, sticker set, tranh minh hoạ và các sản phẩm có thể ứng dụng thực tế.'] },
					{ title: 'Project cuối khoá', points: ['Tự chọn chủ đề, lên ý tưởng, phác thảo, hoàn thiện artwork và trình bày sản phẩm cuối khoá như một tác phẩm trong portfolio.'] },
				],
			},
			{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Thông tin khoá học', title: 'Khoá học ở một cái nhìn', items: ['32 buổi', '5 chặng học', '14.500.000đ'] },
		],
	},

	/* ───────────── Hai môn luyện thi ───────────── */
	{
		path: '/hinh-hoa-chi',
		program: 'luyen-thi',
		badge: 'Môn luyện thi',
		title: 'Hình Hoạ',
		accent: 'Chì',
		lead: 'Học cách nhìn, phân tích hình khối, ánh sáng và cấu trúc vật thể — không chỉ là “vẽ giống mẫu”.',
		mascotKey: 'sketch',
		blocks: [
			{
				type: 'story',
				eyebrow: 'Môn nền tảng',
				title: 'Quan trọng nhất trong luyện thi mỹ thuật',
				paragraphs: ['Hình hoạ chì giúp học viên rèn khả năng quan sát, phân tích hình khối, ánh sáng và cấu trúc từ cơ bản đến nâng cao.', 'Khoá học xây nền móng vững chắc, phù hợp cho cả người mới bắt đầu lẫn học viên đang cần cải thiện kỹ năng thi.'],
			},
			{
				type: 'roadmap',
				band: 'cyan',
				eyebrow: 'Lộ trình học',
				title: 'Từ căn bản đến nâng cao',
				items: [
					{ tag: 'Giai đoạn 1', title: 'Khối cơ bản', points: ['Cách cầm bút và kiểm soát nét chì', 'Dựng hình khối cơ bản', 'Đánh bóng, tạo sắc độ', 'Hiểu ánh sáng và không gian'], notes: [['Giai đoạn nền tảng', 'tối thiểu 2 tháng']] },
					{ tag: 'Giai đoạn 2', title: 'Vẽ tĩnh vật', points: ['Dựng bố cục vật mẫu', 'Phân tích cấu trúc vật thể', 'Diễn tả chất liệu (gốm, thuỷ tinh, kim loại…)', 'Cân đối tỷ lệ và không gian bài vẽ'] },
					{ tag: 'Giai đoạn 3', title: 'Vẽ đầu tượng', points: ['Tỷ lệ đầu người chuẩn', 'Phân tích khối mặt: trán, mũi, má, cằm', 'Ánh sáng trên bề mặt tượng', 'Dựng khối chân dung cổ điển'] },
					{ tag: 'Giai đoạn 4', title: 'Vẽ chân dung', points: ['Quan sát thần thái nhân vật', 'Diễn tả nét mặt và biểu cảm', 'Xử lý tóc, da, mắt, mũi, môi', 'Tăng độ chính xác trong tỷ lệ khuôn mặt'], notes: [['Dành cho', 'học viên thi môn chân dung']] },
					{ tag: 'Giai đoạn 5', title: 'Vẽ toàn thân', points: ['Tỷ lệ cơ thể người toàn thân', 'Tư thế đứng, ngồi, chuyển động', 'Giải phẫu cơ bản tay – chân – thân người', 'Cân đối dáng người trong bố cục lớn'], notes: [['Dành cho', 'học viên thi môn toàn thân']] },
				],
			},
			{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Lưu ý', title: 'Thi vào Đại học Mỹ thuật TP.HCM', items: ['Hoàn thành 2 khoá nền tảng: Hình hoạ chì + Trang trí màu', 'Sau đó luyện đề chuyên sâu: chân dung, toàn thân, bố cục màu'] },
			fees,
			{
				type: 'story',
				flip: true,
				eyebrow: 'Học xong rồi?',
				title: 'Mình học gì tiếp?',
				paragraphs: ['Sau mùa thi năng khiếu, hành trình học vẽ của bạn vẫn còn rất nhiều điều thú vị phía trước. Bạn có thể quay lại tiếp tục các khoá nâng cao, chuyên sâu hơn để rèn kỹ năng, phát triển phong cách cá nhân và chuẩn bị tốt hơn cho chặng đường học tập sau này.'],
			},
		],
	},

	{
		path: '/trang-tri-mau',
		program: 'luyen-thi',
		badge: 'Môn luyện thi',
		title: 'Trang Trí',
		accent: 'Màu',
		lead: 'Không chỉ là “tô cho đẹp” mà còn rèn tư duy bố cục, sáng tạo và xử lý màu sắc có chủ đích.',
		mascotKey: 'craft',
		blocks: [
			{
				type: 'story',
				eyebrow: 'Môn nền tảng',
				title: 'Song hành cùng Hình hoạ chì',
				paragraphs: ['Theo lộ trình ZikZak, đây là môn nền tảng bắt buộc song song với Hình hoạ chì trong luyện thi mỹ thuật – kiến trúc.', 'Với môn thi Bố cục màu, lộ trình sẽ có sự thay đổi để tập trung vào môn thi.'],
			},
			{
				type: 'roadmap',
				band: 'green',
				eyebrow: 'Lộ trình học',
				title: 'Từ màu cơ bản đến giải đề',
				items: [
					{ tag: 'Giai đoạn 1', title: 'Màu cơ bản', points: ['Vòng thuần sắc', 'Gam nóng – lạnh', 'Sắc độ, cường độ màu', 'Kỹ thuật pha màu và chuyển màu cơ bản'], notes: [['Giai đoạn nền tảng', 'khoảng 2 – 3 tháng']] },
					{ tag: 'Giai đoạn 2', title: 'Cách điệu hoạ tiết', points: ['Cách điệu hoa lá, động vật, hình học', 'Chuyển vật thể thật thành hoạ tiết trang trí', 'Tạo nhịp điệu bằng nét và mảng', 'Xây dựng ngôn ngữ tạo hình cá nhân'] },
					{ tag: 'Giai đoạn 3', title: 'Giải đề cơ bản', points: ['Phân tích đề bài', 'Chia bố cục mảng chính – phụ', 'Sắp xếp hoạ tiết vào không gian', 'Tạo điểm nhấn thị giác'], notes: [['Giai đoạn', 'vận dụng kiến thức vào bài thi']] },
					{ tag: 'Giai đoạn 4', title: 'Giải đề nâng cao', points: ['Luyện đề thi các năm trước', 'Làm quen nhiều dạng chủ đề', 'Kết hợp chữ và hình trong bố cục', 'Rèn tốc độ xử lý bài trong thời gian giới hạn'] },
				],
			},
			{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Lưu ý', title: 'Thi vào Đại học Mỹ thuật TP.HCM', items: ['Hoàn thành 2 khoá nền tảng: Hình hoạ chì + Trang trí màu', 'Sau đó luyện đề chuyên sâu: chân dung, toàn thân, bố cục màu'] },
			fees,
			{
				type: 'story',
				flip: true,
				eyebrow: 'Học xong rồi?',
				title: 'Mình học gì tiếp?',
				paragraphs: ['Sau mùa thi năng khiếu, hành trình học vẽ của bạn vẫn còn rất nhiều điều thú vị phía trước. Bạn có thể quay lại tiếp tục các khoá nâng cao, chuyên sâu hơn để rèn kỹ năng, phát triển phong cách cá nhân và chuẩn bị tốt hơn cho chặng đường học tập sau này.'],
			},
		],
	},
	/* ───────────── Hai bài giới thiệu (5/8/2024) ───────────── */
	khamPha('/khm-ph-th-gii-gio-dc-m-thut-ti-zikzak', 'Khám Phá Thế Giới', 'Giáo Dục Mỹ Thuật', 'Zikzak mang đến những sản phẩm và dịch vụ giáo dục mỹ thuật, thiết kế đồ hoạ, in ấn và hoạ phẩm chất lượng. Hãy cùng chúng tôi khám phá những cơ hội học tập và sáng tạo mới mẻ trong lĩnh vực nghệ thuật và thiết kế.'),
	khamPha('/khm-ph-th-gii-ngh-thut-cng-zikzak', 'Khám Phá Thế Giới', 'Nghệ Thuật Cùng ZikZak', 'Zikzak mang đến cho bạn những sản phẩm giáo dục mỹ thuật và thiết kế đồ hoạ chất lượng. Khám phá các khoá học, tài liệu và hoạ phẩm đa dạng, giúp bạn phát triển kỹ năng sáng tạo và nghệ thuật một cách hiệu quả nhất.'),
];
