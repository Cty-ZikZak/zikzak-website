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
			</div>

			<PenDefs />
			<SiteHeader />
			<main id="main" key={pathname} className="zz-page-in">{children}</main>
			<SiteFooter />
			<QuickContact />
		</div>
	);
}
