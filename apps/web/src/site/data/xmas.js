import { useEffect, useRef, useState } from 'react';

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
  x, y = điểm đặt nón (trán), w = bề ngang dải lông, r = độ nghiêng (độ).
*/
export const HAT_SPOTS = {
	'teacher.webp': { x: 0.34, y: 0.17, w: 0.38, r: -8 },
	'kid-brush.webp': { x: 0.56, y: 0.25, w: 0.5, r: -6 },
	'painter.webp': { x: 0.5, y: 0.22, w: 0.5, r: 6 },
	'sketch.webp': { x: 0.3, y: 0.21, w: 0.38, r: -5 },
	'craft.webp': { x: 0.57, y: 0.27, w: 0.34, r: 6 },
	'designer.webp': { x: 0.42, y: 0.26, w: 0.6, r: -5 },
	'digital.webp': { x: 0.54, y: 0.27, w: 0.46, r: 6 },
};

let counter = 0;

// Đổi nón qua lại: mỗi chỗ đội có nhịp riêng, nhảy 5 kiểu một lần để hai lần liền nhau luôn khác hẳn.
export function useHatCycle(periodMs = 5200) {
	const [seed] = useState(() => {
		counter += 1;
		return counter;
	});
	const [idx, setIdx] = useState((seed * 3) % HATS.length);
	const timer = useRef(0);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
		const period = periodMs + (seed % 5) * 700;
		timer.current = window.setInterval(() => {
			if (!document.hidden) setIdx((i) => (i + 5) % HATS.length);
		}, period);
		return () => window.clearInterval(timer.current);
	}, [periodMs, seed]);

	return idx;
}
