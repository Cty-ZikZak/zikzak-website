import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Logo from './Logo.jsx';
import { nav } from '../data/site.js';

export default function SiteHeader() {
	const [isOpen, setIsOpen] = useState(false);
	const [openGroup, setOpenGroup] = useState(null); // nhóm đang xổ trong menu điện thoại
	const location = useLocation();
	const navRef = useRef(null);

	useEffect(() => {
		setIsOpen(false);
	}, [location.pathname]);

	// mỗi lần mở menu chỉ thấy các mục chính
	useEffect(() => {
		if (!isOpen) setOpenGroup(null);
	}, [isOpen]);

	// chạm ra ngoài menu thì rút menu lại
	useEffect(() => {
		if (!isOpen) return undefined;

		const onOutside = (e) => {
			if (navRef.current?.contains(e.target) || e.target.closest?.('.zz-burger')) return;

			setIsOpen(false);
		};

		document.addEventListener('pointerdown', onOutside);

		return () => {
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
				<span className="zz-cap" aria-hidden="true" />
				<Logo />

				<nav className="zz-nav" aria-label="Điều hướng chính">
					{nav.filter((item) => !item.mobileOnly).map((item) => (item.children ? (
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
					) : item.soon ? (
						<div className="zz-nav__item" key={item.label}>
							<NavLink to={item.href} end className="zz-nav__link zz-nav__link--soon">{item.label}<small>Sắp ra mắt</small></NavLink>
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
					<span className="zz-burger__bars" aria-hidden="true"><i /><i /><i /></span>
					<span className="zz-burger__ring" aria-hidden="true" />
				</button>
			</div>

			<nav id="zz-mobile-nav" ref={navRef} className={`zz-mobile-nav zz-lg${isOpen ? ' is-open' : ''}`} aria-hidden={!isOpen} aria-label="Điều hướng">
				{nav.map((item) => (item.children ? (
					<React.Fragment key={item.label}>
						<button
							type="button"
							className="zz-mobile-nav__toggle"
							aria-expanded={openGroup === item.label}
							style={{ '--i': k += 1 }}
							onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
						>
							{item.label}
							<ChevronDown />
						</button>
						<div className={`zz-mobile-nav__sub${openGroup === item.label ? ' is-open' : ''}`} inert={openGroup === item.label ? undefined : ''}>
							<div>
								{item.children.map((child) => (
									<NavLink key={child.href} to={child.href} className="zz-mobile-nav__child">
										{child.label}
									</NavLink>
								))}
							</div>
						</div>
					</React.Fragment>
				) : item.soon ? (
					<NavLink key={item.label} to={item.href} end className="zz-mobile-nav__soon" style={{ '--i': k += 1 }}>{item.label}<small>Sắp ra mắt</small></NavLink>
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
