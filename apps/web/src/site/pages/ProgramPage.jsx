import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import MascotOrb from '../components/MascotOrb.jsx';
import Orb from '../components/Orb.jsx';
import Pen from '../components/Pen.jsx';
import Band from '../components/Band.jsx';
import Reveal from '../components/Reveal.jsx';
import ArtWall from '../components/ArtWall.jsx';
import { ContactBlock } from './RegisterPage.jsx';
import { programPageByPath } from '../data/programPages.js';
import { brandColors, programById } from '../data/site.js';
import '../styles/program.css';

const COLORS = [brandColors.yellow, brandColors.cyan, brandColors.green, brandColors.blue];

const INTEREST_BY_PROGRAM = {
	'thieu-nhi': 'Mỹ thuật thiếu nhi',
	'chuyen-sau': 'Mỹ thuật chuyên sâu',
	'luyen-thi': 'Luyện thi đại học',
	'do-hoa': 'Thiết kế đồ hoạ',
	'ky-thuat-so': 'Vẽ kỹ thuật số',
	workshop: 'Workshop',
};

export default function ProgramPage({ path }) {
	const page = programPageByPath[path];
	const program = programById[page.program];
	const color = program?.color || brandColors.blue;
	const interest = INTEREST_BY_PROGRAM[page.program] || '';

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
							<Link to={`/dang-ky?khoa=${encodeURIComponent(interest)}`} className="zz-btn zz-btn--primary">
								Học thử miễn phí 1 buổi <ArrowRight />
							</Link>
						</div>
					</Reveal>
					<div className="zz-ph-hero__art" aria-hidden="true">
						<span className="zz-ph-blob" style={{ '--c': color }} />
						<MascotOrb src={program?.mascot} color={color} size={240} float />
						<Orb className="zz-ph-dot zz-ph-dot--a" color={brandColors.cyan} size={54} float />
						<Orb className="zz-ph-dot zz-ph-dot--b" color={brandColors.yellow} size={34} float delay={600} />
						<Orb className="zz-ph-dot zz-ph-dot--c" color={brandColors.green} size={44} float delay={1200} />
					</div>
				</div>
			</section>

			{/* 2. Nỗi băn khoăn: dải xanh đậm, bong bóng thoại lệch nhau */}
			{page.pains ? (
				<Band dark className="zz-ph-pains-band">
					<div className="zz-container">
						<SectionHead eyebrow="Bạn có đang gặp?" title={page.pains.title} />
						<div className="zz-ph-pains">
							{page.pains.items.map((line, i) => (
								<Reveal key={line} className="zz-ph-say" delay={i * 110}>{line}</Reveal>
							))}
							<span className="zz-ph-q zz-ph-q--a" aria-hidden="true">?</span>
							<span className="zz-ph-q zz-ph-q--b" aria-hidden="true">?</span>
						</div>
						<Reveal className="zz-ph-answer">
							<Pen kind="swoosh" color="var(--zz-yellow)">{page.pains.answer}</Pen>
						</Reveal>
					</div>
				</Band>
			) : null}

			{/* 3. Dành cho ai: đường zikzak uốn dọc, chữ tự do bên cạnh bong bóng */}
			{page.who ? (
				<section className="zz-section">
					<div className="zz-container">
						<SectionHead eyebrow="Dành cho ai" title={page.who.title} />
						<div className="zz-ph-who">
							{page.who.items.map((line, i) => (
								<Reveal key={line} className="zz-ph-who__item" delay={i * 90}>
									<Orb color={COLORS[i % COLORS.length]} size={86} label={String(i + 1)} />
									<p>{line}</p>
								</Reveal>
							))}
						</div>
					</div>
				</section>
			) : null}

			{/* 4. Điểm khác biệt: dải vàng, số lớn viền, không khung */}
			{page.why ? (
				<Band className="zz-ph-why-band">
					<div className="zz-container">
						<SectionHead eyebrow="Điểm khác biệt" title={page.why.title} />
						<div className="zz-ph-why">
							{page.why.items.map((item, i) => (
								<Reveal key={item.title} className="zz-ph-why__item" delay={i * 80}>
									<span className="zz-ph-why__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
									<h3>{item.title}</h3>
									{item.lines.map((line) => <p key={line}>{line}</p>)}
								</Reveal>
							))}
						</div>
					</div>
				</Band>
			) : null}

			{/* 5. Lộ trình: ba mảng màu hữu cơ xếp như bậc thang đi lên */}
			{page.levels ? (
				<section className="zz-section">
					<div className="zz-container">
						<SectionHead eyebrow="Lộ trình" title={page.levelsTitle} lead="Đi từng bậc: vững nền tảng, mở rộng chất liệu, rồi đào sâu phong cách riêng." />
						<div className="zz-ph-steps">
							{page.levels.map((level, i) => (
								<Reveal key={level.name} className={`zz-ph-step zz-ph-step--${i + 1}`} delay={i * 120}>
									<span className="zz-ph-step__name">{level.name}</span>
									<h3>{level.tag}</h3>
									<ul>
										{level.points.map((line) => <li key={line}>{line}</li>)}
									</ul>
									<p className="zz-ph-step__meta">{level.content.join(' · ')}</p>
									<p className="zz-ph-step__result">{level.result}</p>
								</Reveal>
							))}
						</div>
					</div>
				</section>
			) : null}

			{/* 6. Kết quả: lại dải xanh đậm, số khổng lồ so le */}
			{page.outcomes ? (
				<Band dark className="zz-ph-out-band">
					<div className="zz-container">
						<SectionHead eyebrow="Thành quả" title={page.outcomes.title} />
						<div className="zz-ph-outcomes">
							{page.outcomes.items.map((item, i) => (
								<Reveal key={item.text} className="zz-ph-outcome" delay={i * 90}>
									<span className="zz-ph-outcome__num" style={{ '--c': COLORS[i % COLORS.length] }} aria-hidden="true">{i + 1}</span>
									<div>
										<p>{item.text}</p>
										{item.chips ? (
											<div className="zz-ph-chips">
												{item.chips.map((chip, k) => <span key={chip} style={{ '--c': COLORS[(k + 1) % COLORS.length] }}>{chip}</span>)}
											</div>
										) : null}
									</div>
								</Reveal>
							))}
						</div>
					</div>
				</Band>
			) : null}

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
