import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import QuickContact from './QuickContact.jsx';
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

	// Gợn nước trên nền: nhẹ nhàng tự lan toả, mạnh hơn tại chỗ khi click/chạm
	useEffect(() => {
		const box = backdropRef.current;
		if (plain || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
		const ring = (x, y, size, ms, delay = 0, strong = false) => {
			if (box.childElementCount > 12) return;
			const el = document.createElement('span');
			el.className = `zz-ripple${strong ? ' zz-ripple--strong' : ''}`;
			el.style.cssText = `left:${x}px;top:${y}px;--r:${size};animation-duration:${ms}ms;animation-delay:${delay}ms`;
			el.addEventListener('animationend', () => el.remove(), { once: true });
			box.appendChild(el);
		};
		const ambient = () => {
			if (document.hidden) return;
			ring(Math.random() * window.innerWidth, Math.random() * window.innerHeight, '60vmax', 9000);
		};
		const onClick = (e) => {
			ring(e.clientX, e.clientY, '100vmax', 2400, 0, true);
			ring(e.clientX, e.clientY, '80vmax', 2400, 200, true);
			ring(e.clientX, e.clientY, '60vmax', 2400, 400, true);
		};
		const timer = setInterval(ambient, 4200);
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
		</div>
	);
}
