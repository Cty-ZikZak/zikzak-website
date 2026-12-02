import React, { useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import QuickContact from './QuickContact.jsx';
import usePauseOffscreen from '../lib/usePauseOffscreen.js';
import { PenDefs } from './Pen.jsx';
import '../styles/site.css';
import '../styles/glass27.css';

const BLOBS = [
	{ c: '#0A5CF5', s: '46vmax', top: '-12%', left: '-10%', d: '34s', x: '6vmax', y: '4vmax' },
	{ c: '#00E1FF', s: '40vmax', top: '-8%', left: '62%', d: '28s', x: '-5vmax', y: '6vmax' },
	{ c: '#FFE600', s: '34vmax', top: '58%', left: '-8%', d: '30s', x: '5vmax', y: '-4vmax' },
	{ c: '#1A00C8', s: '38vmax', top: '62%', left: '70%', d: '36s', x: '-6vmax', y: '-5vmax' },
	{ c: '#00E070', s: '28vmax', top: '30%', left: '38%', d: '40s', x: '4vmax', y: '5vmax' },
];

const SITE_NAME = 'ZikZak Art';

// plain: nền gần trắng, không bong bóng trang trí (dùng cho trang tin tức, bài viết)
export default function SiteLayout({ title, description, children, plain = false }) {
	const { pathname } = useLocation();
	const rootRef = useRef(null);
	usePauseOffscreen(rootRef);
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

			<div className="zz-backdrop" aria-hidden="true">
				{plain ? null : (
					<>
						{BLOBS.map((b) => (
							<span
								key={b.c}
								className="zz-backdrop__blob"
								style={{ '--c': b.c, '--s': b.s, '--d': b.d, '--x': b.x, '--y': b.y, top: b.top, left: b.left }}
							/>
						))}
						<span className="zz-backdrop__pattern" />
					</>
				)}
			</div>

			<PenDefs />
			<SiteHeader />
			<main id="main" key={pathname} className="zz-page-in">{children}</main>
			<SiteFooter />
			<QuickContact />
		</div>
	);
}
