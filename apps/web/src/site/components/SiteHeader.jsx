import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { nav } from '../data/site.js';

const LIQUID_MAP = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22540%22 viewBox=%220 0 300 540%22 color-interpolation-filters=%22sRGB%22%3E%3Cdefs%3E%3ClinearGradient id=%22x%22 x1=%220%22 x2=%221%22 y1=%220%22 y2=%220%22%3E%3Cstop offset=%220%22 stop-color=%22rgb(255,0,0)%22/%3E%3Cstop offset=%22.09%22 stop-color=%22rgb(128,0,0)%22/%3E%3Cstop offset=%22.91%22 stop-color=%22rgb(128,0,0)%22/%3E%3Cstop offset=%221%22 stop-color=%22rgb(0,0,0)%22/%3E%3C/linearGradient%3E%3ClinearGradient id=%22y%22 x1=%220%22 x2=%220%22 y1=%220%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22rgb(0,255,0)%22/%3E%3Cstop offset=%22.05%22 stop-color=%22rgb(0,128,0)%22/%3E%3Cstop offset=%22.95%22 stop-color=%22rgb(0,128,0)%22/%3E%3Cstop offset=%221%22 stop-color=%22rgb(0,0,0)%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22300%22 height=%22540%22 fill=%22#000%22/%3E%3Crect width=%22300%22 height=%22540%22 fill=%22url(#x)%22/%3E%3Crect width=%22300%22 height=%22540%22 fill=%22url(#y)%22 style=%22mix-blend-mode:screen%22/%3E%3C/svg%3E';

// Chromium mới bẻ cong được ảnh phía sau kính (backdrop-filter: url()); Safari/Firefox dùng kính mờ thường
const CAN_REFRACT = typeof navigator !== 'undefined' && /Chrome\//.test(navigator.userAgent) && !/Mobile.*Safari.*CriOS|FxiOS/.test(navigator.userAgent);

export default function SiteHeader() {
	const [isOpen, setIsOpen] = useState(false);
	const location = useLocation();
	const navRef = useRef(null);

	useEffect(() => {
		setIsOpen(false);
	}, [location.pathname]);

	// menu đóng: không cho focus/bấm vào các mục bên trong (thuộc tính inert)
	useEffect(() => {
		const el = navRef.current;

		if (!el) return;

		if (isOpen) el.removeAttribute('inert');
		else el.setAttribute('inert', '');
	}, [isOpen]);

	let k = 0; // thứ tự để các mục nổi lên lần lượt

	return (
		<header className="zz-header">
			<div className="zz-header__bar zz-lg">
				<Logo />

				<nav className="zz-nav" aria-label="Điều hướng chính">
					{nav.map((item) => (item.children ? (
						<div className="zz-nav__item" key={item.label}>
							<button type="button" className="zz-nav__link" aria-haspopup="true">
								{item.label}
								<ChevronDown />
							</button>
							<div className="zz-nav__menu zz-lg">
								{item.children.map((child) => (
									<Link key={child.href} to={child.href} className="zz-nav__sub">
										<strong>{child.label}</strong>
										<small>{child.note}</small>
									</Link>
								))}
							</div>
						</div>
					) : (
						<div className="zz-nav__item" key={item.href}>
							<NavLink to={item.href} end className="zz-nav__link">
								{item.label}
							</NavLink>
						</div>
					)))}
				</nav>

				<Link to="/dang-ky" className="zz-btn zz-btn--primary zz-btn--small zz-header__cta">
					Học thử miễn phí
				</Link>

				<button
					type="button"
					className="zz-burger"
					aria-expanded={isOpen}
					aria-controls="zz-mobile-nav"
					aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
					onClick={() => setIsOpen((value) => !value)}
				>
					<Menu className="zz-burger__menu" />
					<X className="zz-burger__x" />
					<span className="zz-burger__ring" aria-hidden="true" />
				</button>
			</div>

			<nav id="zz-mobile-nav" ref={navRef} className={`zz-mobile-nav zz-lg${isOpen ? ' is-open' : ''}${CAN_REFRACT ? ' zz-refract' : ''}`} aria-hidden={!isOpen} aria-label="Điều hướng">
				{nav.map((item) => (item.children ? (
					<React.Fragment key={item.label}>
						<div className="zz-mobile-nav__group" style={{ '--i': k += 1 }}>{item.label}</div>
						{item.children.map((child) => (
							<NavLink key={child.href} to={child.href} className="zz-mobile-nav__child" style={{ '--i': k += 1 }}>
								{child.label}
							</NavLink>
						))}
					</React.Fragment>
				) : (
					<NavLink key={item.href} to={item.href} end style={{ '--i': k += 1 }}>
						{item.label}
					</NavLink>
				)))}
				<Link to="/dang-ky" className="zz-btn zz-btn--primary" style={{ '--i': k += 1 }}>Học thử miễn phí 1 buổi</Link>
			</nav>
			<svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
				<filter id="zz-liquid" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
					<feImage href={LIQUID_MAP} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
					<feDisplacementMap in="SourceGraphic" in2="map" scale="34" xChannelSelector="R" yChannelSelector="G" />
				</filter>
			</svg>
		</header>
	);
}
