import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { nav } from '../data/site.js';

export default function SiteHeader() {
	const [isOpen, setIsOpen] = useState(false);
	const [glass, setGlass] = useState(false);
	const location = useLocation();
	const navRef = useRef(null);

	useEffect(() => {
		setIsOpen(false);
	}, [location.pathname]);

	// làm mờ nền chỉ bật khi menu đã mở xong (đang chuyển động thì tắt để không giật); chạm ra ngoài thì rút menu lại
	useEffect(() => {
		if (!isOpen) {
			setGlass(false);

			return undefined;
		}

		const t = setTimeout(() => setGlass(true), 1000);
		const onOutside = (e) => {
			if (navRef.current?.contains(e.target) || e.target.closest?.('.zz-burger')) return;

			setIsOpen(false);
		};

		document.addEventListener('pointerdown', onOutside);

		return () => {
			clearTimeout(t);
			document.removeEventListener('pointerdown', onOutside);
		};
	}, [isOpen]);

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

			<nav id="zz-mobile-nav" ref={navRef} className={`zz-mobile-nav zz-lg${isOpen ? ' is-open' : ''}${glass ? ' is-glass' : ''}`} aria-hidden={!isOpen} aria-label="Điều hướng">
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
		</header>
	);
}
