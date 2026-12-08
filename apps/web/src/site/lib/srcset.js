import { imageVariants } from '../data/imageVariants.js';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

// srcSet cho ảnh trong website có bản nhỏ (tools/make-image-variants.py): trình duyệt tự chọn cỡ vừa đủ nét
// với chỗ hiển thị và mật độ điểm ảnh của màn hình; ảnh gốc vẫn là lựa chọn lớn nhất. Ảnh khác trả về undefined.
const entryOf = (src) => {
	const path = src && BASE && src.startsWith(BASE) ? src.slice(BASE.length) : src;
	return path && imageVariants[path] ? [path, imageVariants[path]] : [];
};

// tỉ lệ cao/rộng của ảnh (biết sẵn, khỏi tải ảnh để đo); undefined nếu ảnh không có trong danh sách
export function ratioOf(src) {
	const [, entry] = entryOf(src);
	return entry ? entry[1] / entry[0] : undefined;
}

export function srcSetOf(src) {
	const [path, entry] = entryOf(src);
	if (!entry) return undefined;
	const [width, , sizes] = entry;
	const webp = path.replace(/\.[^./]+$/, '.webp');
	return [...sizes.map((w) => `${BASE}/v/${w}${webp} ${w}w`), `${src} ${width}w`].join(', ');
}
