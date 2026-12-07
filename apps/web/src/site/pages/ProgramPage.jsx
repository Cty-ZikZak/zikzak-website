import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import ProgramBlock from '../components/ProgramBlocks.jsx';
import MascotOrb from '../components/MascotOrb.jsx';
import Orb from '../components/Orb.jsx';
import Pen from '../components/Pen.jsx';
import Reveal from '../components/Reveal.jsx';
import ArtWall from '../components/ArtWall.jsx';
import { ContactBlock } from './RegisterPage.jsx';
import { programPageByPath } from '../data/programPages.js';
import { brandColors, contact, mascots, programById } from '../data/site.js';
import '../styles/program.css';

const INTEREST_BY_PROGRAM = {
	'thieu-nhi': 'Mỹ thuật thiếu nhi',
	'chuyen-sau': 'Mỹ thuật chuyên sâu',
	'luyen-thi': 'Luyện thi đại học',
	'do-hoa': 'Thiết kế đồ hoạ',
	'ky-thuat-so': 'Vẽ kỹ thuật số',
	workshop: 'Workshop',
};

export default function ProgramPage({ path, page: given }) {
	const page = given || programPageByPath[path];
	const program = programById[page.program];
	const color = program?.color || brandColors.blue;
	const interest = page.interest ?? (INTEREST_BY_PROGRAM[page.program] || '');
	const mascot = page.mascotKey ? mascots[page.mascotKey] : program?.mascot;
	const cta = typeof page.cta === 'object' ? page.cta : { label: page.cta || 'Học thử miễn phí 1 buổi' };

	return (
		<SiteLayout title={`${page.title} ${page.accent || ''}`.trim()} description={page.lead}>
			{/* 1. Mở đầu: không khung, chữ lớn và nhân vật trên mảng màu hữu cơ */}
			<section className="zz-ph-hero">
				<div className="zz-container zz-ph-hero__grid">
					<Reveal className="zz-ph-hero__copy">
						<span className="zz-badge" style={{ '--c': color }}>{page.badge}</span>
						<h1 className="zz-ph-hero__title">
							<span>{page.title}</span>
							{page.accent ? <Pen kind="circle" color="var(--zz-yellow)" className="zz-ph-hero__accent">{page.accent}</Pen> : null}
						</h1>
						<p className="zz-lead">{page.lead}</p>
						<div className="zz-actions zz-mt">
							{cta.href ? (
								<a href={cta.href} target="_blank" rel="noreferrer" className="zz-btn zz-btn--primary">{cta.label} <ArrowRight /></a>
							) : (
								<Link to={`/dang-ky?khoa=${encodeURIComponent(interest)}`} className="zz-btn zz-btn--primary">{cta.label} <ArrowRight /></Link>
							)}
						</div>
					</Reveal>
					<div className="zz-ph-hero__art" aria-hidden="true">
						<span className="zz-ph-blob" style={{ '--c': color }} />
						{page.photo ? <img className="zz-ph-hero__photo" src={page.photo} alt="" /> : <MascotOrb src={mascot} color={color} size={240} float />}
						<Orb className="zz-ph-dot zz-ph-dot--a" color={brandColors.cyan} size={54} float />
						<Orb className="zz-ph-dot zz-ph-dot--b" color={brandColors.yellow} size={34} float delay={600} />
						<Orb className="zz-ph-dot zz-ph-dot--c" color={brandColors.green} size={44} float delay={1200} />
					</div>
				</div>
			</section>

			{page.blocks.map((block, i) => <ProgramBlock key={`${block.type}-${i}`} block={block} page={{ ...page, mascot }} color={color} interest={interest} />)}

			{/* 7. Tranh học viên: tường ảnh như trang chủ */}
			<ArtWall />

			<section className="zz-section">
				<div className="zz-container">
					<ContactBlock defaultInterest={interest} />
				</div>
			</section>
		</SiteLayout>
	);
}
