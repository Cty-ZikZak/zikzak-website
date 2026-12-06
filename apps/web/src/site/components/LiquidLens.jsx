import React, { useEffect, useState } from 'react';

/*
  Kính khúc xạ thật cho các nút chính: bộ lọc SVG bẻ cong nền phía sau ở mép nút (như nhìn qua miếng kính dày).
  Chỉ Chrome/Edge/Android hỗ trợ bộ lọc SVG trong backdrop-filter; trình duyệt khác (Safari) giữ kính mờ cũ.
  Bản đồ dịch chuyển vẽ một lần bằng canvas: kênh đỏ = lệch ngang, kênh xanh lá = lệch dọc, chỉ ở dải mép.
*/

function lensMap(aspect) {
	const h = 96;
	const w = Math.round(h * aspect);
	const canvas = document.createElement('canvas');
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext('2d');
	const img = ctx.createImageData(w, h);
	const r = h / 2;
	const bezel = r * 1.0;

	for (let y = 0; y < h; y += 1) {
		for (let x = 0; x < w; x += 1) {
			const cx = Math.min(Math.max(x + 0.5, r), w - r);
			const vx = x + 0.5 - cx;
			const vy = y + 0.5 - r;
			const d = Math.hypot(vx, vy) || 1;
			const edge = r - d;
			let dx = 0;
			let dy = 0;
			if (edge > 0 && edge < bezel) {
				const s = (1 - edge / bezel) ** 2;
				dx = (vx / d) * s;
				dy = (vy / d) * s;
			}
			const i = (y * w + x) * 4;
			img.data[i] = 128 + dx * 127;
			img.data[i + 1] = 128 + dy * 127;
			img.data[i + 2] = 128;
			img.data[i + 3] = 255;
		}
	}
	ctx.putImageData(img, 0, 0);

	return canvas.toDataURL('image/png');
}

const isChromium = () => typeof navigator !== 'undefined' && navigator.userAgentData?.brands?.some((b) => /Chromium/.test(b.brand));

export default function LiquidLens() {
	const [maps, setMaps] = useState(null);

	useEffect(() => {
		if (!isChromium()) return undefined;
		setMaps({ pill: lensMap(4), round: lensMap(1) });
		document.documentElement.classList.add('zz-lens');

		return () => document.documentElement.classList.remove('zz-lens');
	}, []);

	if (!maps) return null;

	return (
		<svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
			{Object.entries(maps).map(([key, href]) => (
				<filter key={key} id={`zz-lens-${key}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
					<feImage href={href} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
					<feDisplacementMap in="SourceGraphic" in2="map" scale={key === 'round' ? 90 : 120} xChannelSelector="R" yChannelSelector="G" />
				</filter>
			))}
		</svg>
	);
}
