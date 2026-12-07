/*
  Nội dung các trang chương trình (menu ZikZak Art, Đồ hoạ…).
  Mỗi mục có trang tại đường dẫn `path`, dùng chung mẫu pages/ProgramPage.jsx.
  Sửa chữ ở đây là cập nhật trang; các khối không khai báo sẽ tự ẩn.
*/
export const programPages = [
	{
		path: '/zikzak-art-pro-or-my-thuat-chuyen-sau',
		program: 'chuyen-sau',
		badge: 'ZikZak Art Pro',
		title: 'Mỹ Thuật',
		accent: 'Chuyên Sâu',
		lead: 'Học vẽ bài bản, đi đúng hướng ngay từ nét đầu tiên — để bạn vẽ chắc tay, vẽ có ý tưởng và có phong cách của riêng mình.',
		pains: {
			title: 'Nếu bạn đang…',
			items: [
				'Biết vẽ nhưng không hiểu mình đang làm gì',
				'Vẽ mãi nhưng không tiến bộ',
				'Không biết bắt đầu từ đâu cho đúng',
			],
			answer: 'ZikZak Art sẽ giúp bạn đi đúng hướng ngay từ đầu',
		},
		who: {
			title: 'Khoá học phù hợp với',
			items: [
				'Người đi làm muốn học vẽ để thư giãn, xả stress',
				'Người mới bắt đầu muốn học vẽ bài bản, phục vụ việc học hoặc theo đuổi đam mê',
				'Người yêu thích vẽ nhưng chưa có nền tảng (hoặc học rồi nhưng chưa tới)',
				'Người làm ngành sáng tạo cần trau dồi, nâng cao thêm kỹ năng',
			],
		},
		why: {
			title: 'Tại sao bạn nên chọn ZikZak Art?',
			items: [
				{ title: 'Lộ trình rõ ràng', lines: ['Không học theo kiểu ngẫu hứng.', 'Bạn sẽ được dẫn dắt qua từng giai đoạn với mục tiêu cụ thể.'] },
				{ title: 'Nội dung luôn được cập nhật', lines: ['Lớp Junior & Master thay đổi chủ đề liên tục mỗi tuần.', 'Không lặp lại, không nhàm chán & luôn có thử thách mới.'] },
				{ title: 'Cá nhân hoá học viên', lines: ['Điều chỉnh bài học theo năng lực & góp ý trực tiếp trên bài.', 'Hỗ trợ phát triển phong cách riêng cho mỗi người.'] },
				{ title: 'Không bó buộc', lines: ['Bạn được tự do sáng tạo, thử nhiều cách vẽ khác nhau.', 'Nhưng vẫn có nền tảng hướng dẫn để không bị rối.'] },
			],
		},
		levelsTitle: 'Lộ trình học 3 cấp độ',
		levels: [
			{
				name: 'Starter',
				tag: 'Lớp Khởi đầu (16 buổi)',
				points: ['Làm quen với hình khối, tỷ lệ, ánh sáng – bóng đổ', 'Hiểu nguyên lý màu sắc và cách sử dụng màu', 'Rèn luyện kỹ năng quan sát & dựng hình', 'Làm chủ các công cụ cơ bản'],
				content: ['16 chủ đề cơ bản (học theo lộ trình rõ ràng)', 'Mỗi buổi là một kỹ năng quan trọng, dễ hiểu, dễ áp dụng'],
				result: 'Bạn có thể vẽ đúng – hiểu cách vẽ – kiểm soát được nét và hình',
			},
			{
				name: 'Junior',
				tag: 'Lớp phát triển kỹ năng',
				points: ['Tiếp cận đa dạng chất liệu: chì, mực, màu nước, acrylic…', 'Học bố cục, nhịp điệu thị giác, cách dẫn dắt ánh nhìn', 'Làm quen với nhiều phong cách và đề tài khác nhau', 'Nội dung bài học cập nhật mới mỗi tuần'],
				content: ['Chủ đề thay đổi hàng tuần (không giới hạn số buổi)', 'Luôn cập nhật xu hướng, bài học mới'],
				result: 'Bạn có thể vẽ có chiều sâu – linh hoạt với nhiều chất liệu – thể hiện ý tưởng rõ ràng',
			},
			{
				name: 'Master',
				tag: 'Lớp chuyên sâu',
				points: ['Đào sâu kỹ thuật vẽ và tư duy nghệ thuật', 'Hiểu rõ cách xử lý hình ảnh, ánh sáng, bố cục và phát triển ý tưởng một cách có hệ thống', 'Làm việc với các đề tài nâng cao: concept, illustration, storytelling', 'Định hướng portfolio cá nhân'],
				content: ['Chủ đề nâng cao được cập nhật mỗi tuần', 'Không giới hạn thời gian học – phát triển liên tục'],
				result: 'Hoàn thiện kỹ năng và phong cách cá nhân; tạo ra sản phẩm có chiều sâu và tính ứng dụng cao',
			},
		],
		outcomes: {
			title: 'Kết quả đầu ra sau khoá học',
			items: [
				{ text: 'Biết cách sử dụng các chất liệu phổ biến như chì, màu nước, gouache, acrylic… đúng và hiệu quả, không còn dùng màu bị sai, không kiểm soát được.' },
				{ text: 'Rèn được cách quan sát và tưởng tượng để vẽ, không còn phụ thuộc hoàn toàn vào mẫu – có thể tự nghĩ ý tưởng và triển khai thành bài.' },
				{ text: 'Làm quen với nhiều dạng bài (phong cảnh, chân dung, tĩnh vật…) và hiểu các nguyên lý cơ bản như màu sắc, bố cục, ánh sáng để áp dụng vào bài vẽ thực tế.' },
				{ text: 'Sở hữu các bài vẽ có thể dùng cho:', chips: ['Portfolio', 'Thi cử / học tập', 'Công việc sáng tạo'] },
			],
		},
	},
];

export const programPageByPath = Object.fromEntries(programPages.map((page) => [page.path, page]));
