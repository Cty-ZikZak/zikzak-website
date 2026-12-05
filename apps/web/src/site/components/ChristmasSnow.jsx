import { useEffect, useRef } from 'react';

// Tuyết Giáng sinh phủ toàn trang: canvas cố định, không bắt chuột, chỉ chạy khi tab đang hiện.
// Bông tuyết là hạt trắng nhỏ, hơi trong, không đổ bóng (vẽ sẵn một lần, rồi chỉ dán lại).
export default function ChristmasSnow() {
	const ref = useRef(null);

	useEffect(() => {
		const canvas = ref.current;
		if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
		const ctx = canvas.getContext('2d');
		let w = 0;
		let h = 0;
		let flakes = [];
		let raf = 0;
		let last = 0;

		const sprite = document.createElement('canvas');
		sprite.width = 64;
		sprite.height = 64;
		const sc = sprite.getContext('2d');
		sc.fillStyle = '#fff';
		sc.beginPath();
		sc.arc(32, 32, 30, 0, Math.PI * 2);
		sc.fill();

		const make = (fromTop) => {
			const r = 1.2 + Math.random() ** 1.6 * 2.6;
			return {
				x: Math.random() * w,
				y: fromTop ? -r * 2 : Math.random() * h,
				r,
				vy: 18 + r * 9 + Math.random() * 14,
				sway: 8 + Math.random() * 18,
				freq: 0.4 + Math.random() * 0.7,
				ph: Math.random() * Math.PI * 2,
				a: 0.5 + Math.random() * 0.3,
			};
		};

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = window.innerWidth;
			h = window.innerHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			const n = Math.round(Math.min(Math.max(w / 10, 40), 110));
			flakes = Array.from({ length: n }, () => make(false));
		};

		const frame = (t) => {
			raf = requestAnimationFrame(frame);
			if (document.hidden) { last = 0; return; }
			const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
			last = t;
			ctx.clearRect(0, 0, w, h);
			for (const f of flakes) {
				f.y += f.vy * dt;
				const x = f.x + Math.sin(t / 1000 * f.freq + f.ph) * f.sway;
				if (f.y - f.r > h) Object.assign(f, make(true));
				ctx.globalAlpha = f.a;
				ctx.drawImage(sprite, x - f.r, f.y - f.r, f.r * 2, f.r * 2);
			}
			ctx.globalAlpha = 1;
		};

		resize();
		raf = requestAnimationFrame(frame);
		window.addEventListener('resize', resize);
		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('resize', resize);
		};
	}, []);

	return <canvas ref={ref} className="zz-snow" aria-hidden="true" />;
}
