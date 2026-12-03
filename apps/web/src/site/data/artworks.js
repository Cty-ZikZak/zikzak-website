import { cdn } from './site.js';

/*
  Tranh học viên dự phòng — chỉ hiển thị khi website chưa kết nối được
  kho tranh trên trang quản trị (PocketBase, bảng "artworks").
  Khi đã kết nối, giáo viên chỉ cần tải ảnh lên trang quản trị, không cần sửa file này.
*/

const files = [
	['img_0097-oB6wMIKVKiwnK2za.JPG', 'thieu-nhi'],
	['img_7239-Rf4DLnWLjToW8Iot.JPG', 'thieu-nhi'],
	['img_5443-hH0AkjcUdOMz9NeX.JPEG', 'thieu-nhi'],
	['img_1425-E9MCDeks106ha594.JPG', 'thieu-nhi'],
	['img_3435-ACzewxyUlf7CpmCn.JPEG', 'thieu-nhi'],
	['img_9954-Q25Em6qH2kTEg8Qm.JPEG', 'thieu-nhi'],
	['img_4563-RnoA9kBu2wQoDl2W.JPG'],
	['img_5441-UKD0uZyOlK2QnpSQ.JPEG'],
];

// Tranh học viên nguyên ảnh học viên cầm tranh, lưu trong website (public/artworks/01.webp … 40.webp), hiện ở Góc trưng bày và thư viện tranh.
const LOCAL_COUNT = 40;
const localArtworks = Array.from({ length: LOCAL_COUNT }, (_, index) => {
	const src = `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/artworks/${String(index + 1).padStart(2, '0')}.webp`;

	return { id: `local-${index}`, src, thumb: src, title: '', student: '', age: null, program: '', featured: true };
});

const cdnArtworks = files.map(([file, program], index) => ({
	id: `static-${index}`,
	src: cdn(file, 768),
	thumb: cdn(file, 480),
	title: '',
	student: '',
	age: null,
	program: program || '',
	featured: index < 8,
}));

export const fallbackArtworks = [...localArtworks, ...cdnArtworks];
