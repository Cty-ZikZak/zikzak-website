import React from 'react';
import SiteLayout from '../components/SiteLayout.jsx';
import SheepJump from '../components/SheepJump.jsx';
import AnimatedLogo from '../components/AnimatedLogo.jsx';
import '../styles/coming-soon.css';

/* Trang "sắp ra mắt": chỉ có logo ZikZak đang ngủ và lời nhắn */
export default function ComingSoonPage({ title }) {
	return (
		<SiteLayout title={`${title} — sắp ra mắt`} description="ZikZak sẽ ra mắt sớm thôi… hãy theo dõi để không bỏ lỡ nhé.">
			<section className="zz-soon">
				<div className="zz-soon__scene">
					<SheepJump className="zz-soon__sheep" />
				<div className="zz-soon__logo">
					<AnimatedLogo sleeping interactive={false} label="Logo ZikZak đang ngủ" />
					<span className="zz-soon__z zz-soon__z--1" aria-hidden="true">z</span>
					<span className="zz-soon__z zz-soon__z--2" aria-hidden="true">Z</span>
					<span className="zz-soon__z zz-soon__z--3" aria-hidden="true">Z</span>
				</div>
				</div>
				<h1 className="zz-soon__title">ZikZak sẽ ra mắt sớm thôi…</h1>
				<p className="zz-soon__text">hãy theo dõi để không bỏ lỡ nhé</p>
			</section>
		</SiteLayout>
	);
}
