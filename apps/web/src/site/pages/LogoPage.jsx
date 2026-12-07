import React from 'react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import AnimatedLogo from '../components/AnimatedLogo.jsx';
import Pen from '../components/Pen.jsx';
import Band from '../components/Band.jsx';

const tile = (background, rotate) => ({ padding: 28, background, rotate, borderRadius: '40px 56px 36px 58px / 52px 42px 54px 44px', boxShadow: '0 24px 36px -22px rgb(26 0 200 / 45%)' });

// Trang xem thử logo chuyển động (không có trên menu).
export default function LogoPage() {
	return (
		<SiteLayout title="Logo chuyển động">
			<section className="zz-section zz-section--tight">
				<div className="zz-container">
					<SectionHead eyebrow="Xem thử" title={<>Logo ZikZak <Pen kind="swoosh" color="var(--zz-yellow)">chuyển động</Pen></>} lead="Đôi mắt chớp, miệng cười, chữ nhún nhảy và các hình tròn trôi nhẹ." />
					<div style={{ ...tile('#fff', '-1deg'), padding: 'clamp(16px, 4vw, 48px)' }}>
						<AnimatedLogo />
					</div>
				</div>
			</section>
			<Band dark>
				<div className="zz-container zz-split">
					<div style={tile('var(--zz-yellow)', '-2deg')}><AnimatedLogo /></div>
					<div style={tile('var(--zz-cyan)', '2deg')}><AnimatedLogo /></div>
					<div style={tile('var(--zz-indigo)', '-1deg')}><AnimatedLogo /></div>
				</div>
			</Band>
		</SiteLayout>
	);
}
