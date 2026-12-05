const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/*
  Nón ông già Noel (từ file Illustrator của khách): 14 kiểu, ảnh webp nền trong suốt.
  w/h: kích thước ảnh. ax/ay: điểm đặt nón lên đầu (giữa mép dưới dải lông), tính theo tỉ lệ ảnh.
  band: bề ngang dải lông so với bề ngang ảnh — để chỉnh nón vừa với đầu nhân vật.
*/
const RAW = [
	[300, 233, 0.37, 0.93, 0.74],
	[300, 274, 0.6, 0.8, 0.62],
	[300, 232, 0.4, 0.93, 0.76],
	[300, 272, 0.62, 0.76, 0.62],
	[195, 300, 0.5, 0.96, 0.92],
	[194, 300, 0.5, 0.96, 0.92],
	[195, 300, 0.5, 0.96, 0.9],
	[193, 300, 0.5, 0.95, 0.95],
	[193, 300, 0.5, 0.95, 0.95],
	[194, 300, 0.5, 0.95, 0.95],
	[300, 272, 0.34, 0.8, 0.62],
	[300, 232, 0.47, 0.92, 0.78],
	[300, 232, 0.56, 0.92, 0.74],
	[300, 272, 0.3, 0.62, 0.55],
];

export const HATS = RAW.map(([w, h, ax, ay, band], i) => ({
	src: `${BASE}/brand/xmas/hat-${String(i + 1).padStart(2, '0')}.webp`,
	ratio: h / w,
	ax,
	ay,
	band,
}));

/*
  Chỗ đội nón trên từng nhân vật (tỉ lệ so với ảnh nhân vật):
  kind = kiểu nón (cố định cho từng nhân vật), x, y = điểm đặt nón (trên tóc), w = bề ngang dải lông, r = độ nghiêng (độ).
*/
export const HAT_SPOTS = {
	'teacher.webp': { kind: 6, x: 0.34, y: 0.12, w: 0.34, r: -8 },
	'kid-brush.webp': { kind: 0, x: 0.56, y: 0.19, w: 0.44, r: -6 },
	'painter.webp': { kind: 4, x: 0.5, y: 0.16, w: 0.42, r: 6 },
	'sketch.webp': { kind: 2, x: 0.3, y: 0.18, w: 0.34, r: -5 },
	'craft.webp': { kind: 8, x: 0.57, y: 0.225, w: 0.3, r: 6 },
	'designer.webp': { kind: 11, x: 0.42, y: 0.19, w: 0.5, r: -5 },
	'digital.webp': { kind: 1, x: 0.58, y: 0.235, w: 0.38, r: 6 },
};
