import { useEffect, useRef } from 'react';

// Tuyết Giáng sinh phủ toàn trang: canvas cố định, không bắt chuột, chỉ chạy khi tab đang hiện.
// Bông tuyết là hạt trắng mềm có quầng xanh nhạt (vẽ sẵn một lần, rồi chỉ dán lại) để vẫn thấy rõ trên nền sáng.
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
		const g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
		g.addColorStop(0, 'rgba(255, 255, 255, 1)');
		g.addColorStop(0.42, 'rgba(255, 255, 255, 0.95)');
		g.addColorStop(0.62, 'rgba(150, 190, 255, 0.45)');
		g.addColorStop(1, 'rgba(150, 190, 255, 0)');
		sc.fillStyle = g;
		sc.fillRect(0, 0, 64, 64);

		const make = (fromTop) => {
			const r = 2.4 + Math.random() ** 1.6 * 5.6;
			return {
				x: Math.random() * w,
				y: fromTop ? -r * 2 : Math.random() * h,
				r,
				vy: 18 + r * 9 + Math.random() * 14,
				sway: 8 + Math.random() * 18,
				freq: 0.4 + Math.random() * 0.7,
				ph: Math.random() * Math.PI * 2,
				a: 0.75 + Math.random() * 0.25,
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
				ctx.drawImage(sprite, x - f.r * 2, f.y - f.r * 2, f.r * 4, f.r * 4);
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
