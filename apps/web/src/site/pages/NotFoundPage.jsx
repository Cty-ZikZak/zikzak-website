import React from 'react';
import { Link } from 'react-router-dom';
import SiteLayout from '../components/SiteLayout.jsx';
import Orb from '../components/Orb.jsx';
import MascotOrb from '../components/MascotOrb.jsx';
import ZigzagChain from '../components/ZigzagChain.jsx';
import ProgramBlock from '../components/ProgramBlocks.jsx';
import Pen from '../components/Pen.jsx';
import '../styles/program.css';
import { brandColors, mascots } from '../data/site.js';

const goTo = {
	type: 'courses',
	band: 'cyan',
	variant: 'mini',
	eyebrow: 'Đi tiếp nào',
	title: 'Hay ghé một chương trình?',
	items: [
		{ name: 'Mỹ thuật thiếu nhi', to: '/zikzak-art-kid-or-my-thuat-thieu-nhi' },
		{ name: 'Mỹ thuật chuyên sâu', to: '/zikzak-art-pro-or-my-thuat-chuyen-sau' },
		{ name: 'Luyện thi đại học', to: '/zikzak-art-luyen-thi-dai-hoc' },
		{ name: 'Thiết kế đồ hoạ', to: '/graphic-design-or-thiet-ke-djo-hoa' },
		{ name: 'Vẽ kỹ thuật số', to: '/digital-painting-or-ve-ky-thuat-so' },
		{ name: 'Tranh học viên', to: '/trien-lam' },
	],
};

export default function NotFoundPage() {
	return (
		<SiteLayout title="Không tìm thấy trang">
			<section className="zz-section">
				<div className="zz-container zz-center">
					<ZigzagChain style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, marginBottom: 32 }}>
						<Orb size={110} color={brandColors.blue} label="4" data-zz-node="" float style={{ marginTop: -40 }} />
						<MascotOrb src={mascots.sketch} color={brandColors.yellow} size={130} float data-zz-node="" style={{ marginTop: 40 }} />
						<Orb size={110} color={brandColors.cyan} label="4" data-zz-node="" float delay={500} style={{ marginTop: -40 }} />
					</ZigzagChain>
					<h1 className="zz-title">Bức tranh này <Pen kind="circle" color="var(--zz-yellow)">chưa được vẽ</Pen></h1>
					<p className="zz-lead">Trang bạn tìm không tồn tại hoặc đã được chuyển đi.</p>
					<div className="zz-mt">
						<Link to="/" className="zz-btn zz-btn--primary">Về trang chủ</Link>
					</div>
				</div>
			</section>
			<ProgramBlock block={goTo} />
		</SiteLayout>
	);
}
