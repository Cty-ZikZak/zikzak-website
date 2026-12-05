import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import QuickContact from './QuickContact.jsx';
import ChristmasSnow from './ChristmasSnow.jsx';
import ChristmasMusic from './ChristmasMusic.jsx';
import usePauseOffscreen from '../lib/usePauseOffscreen.js';
import { PenDefs } from './Pen.jsx';
import LiquidLens from './LiquidLens.jsx';
import '../styles/site.css';
import '../styles/glass27.css';

const SITE_NAME = 'ZikZak Art';

// plain: nền gần trắng, không bong bóng trang trí (dùng cho trang tin tức, bài viết)
export default function SiteLayout({ title, description, children, plain = false }) {
	const { pathname } = useLocation();
	const rootRef = useRef(null);
	usePauseOffscreen(rootRef);
	const backdropRef = useRef(null);

	// Gợn nước trên nền như mưa rơi nhìn từ trên xuống: giọt rơi ngẫu nhiên, mỗi giọt toả ra vài vòng đồng tâm;
	// click/chạm tạo sóng lớn hơn tại chỗ
	useEffect(() => {
		const box = backdropRef.current;
		if (plain || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
		const ring = (x, y, size, ms, delay = 0, strong = false) => {
			if (box.childElementCount > 36) return;
			const el = document.createElement('span');
			el.className = `zz-ripple${strong ? ' zz-ripple--strong' : ''}`;
			el.style.cssText = `left:${x}px;top:${y}px;--r:${size};animation-duration:${ms}ms;animation-delay:${delay}ms`;
			el.addEventListener('animationend', () => el.remove(), { once: true });
			box.appendChild(el);
		};
		// giọt mưa thưa, vòng lan rộng; chọn chỗ rơi sao cho các vòng không chồng lên nhau
		const drops = [];
		const ambient = () => {
			if (document.hidden) return;
			const now = performance.now();
			while (drops.length && drops[0].end < now) drops.shift();
			const size = 320 + Math.random() * 200;
			for (let i = 0; i < 12; i += 1) {
				const x = Math.random() * window.innerWidth;
				const y = Math.random() * window.innerHeight;
				if (drops.some((d) => Math.hypot(d.x - x, d.y - y) < (d.size + size) / 2)) continue;
				const ms = 4200 + Math.random() * 1000;
				drops.push({ x, y, size, end: now + ms + 520 });
				ring(x, y, `${size}px`, ms);
				ring(x, y, `${size * 0.72}px`, ms, 260);
				ring(x, y, `${size * 0.46}px`, ms, 520);
				return;
			}
		};
		const onClick = (e) => {
			ring(e.clientX, e.clientY, '100vmax', 2400, 0, true);
			ring(e.clientX, e.clientY, '80vmax', 2400, 200, true);
			ring(e.clientX, e.clientY, '60vmax', 2400, 400, true);
		};
		const timer = setInterval(ambient, 1800);
		ambient();
		window.addEventListener('click', onClick);
		return () => {
			clearInterval(timer);
			window.removeEventListener('click', onClick);
		};
	}, [plain]);

	const fullTitle = title ? `${title} | ZikZak Art` : SITE_NAME;

	return (
		<div ref={rootRef} className={`zz${plain ? ' zz--plain' : ''}`}>
			<Helmet>
				<html lang="vi" />
				<title>{fullTitle}</title>
				{description ? <meta name="description" content={description} /> : null}
				<meta property="og:title" content={fullTitle} />
				{description ? <meta property="og:description" content={description} /> : null}
				<meta name="theme-color" content="#1A00C8" />
				<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
				<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
			</Helmet>

			<div ref={backdropRef} className="zz-backdrop" aria-hidden="true">
			</div>

			<PenDefs />
			<LiquidLens />
			<SiteHeader />
			<main id="main" key={pathname} className="zz-page-in">{children}</main>
			<SiteFooter />
			<QuickContact />
			<ChristmasSnow />
			{pathname === '/' ? <ChristmasMusic /> : null}
		</div>
	);
}
