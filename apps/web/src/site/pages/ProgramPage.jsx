import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import ZigzagChain from '../components/ZigzagChain.jsx';
import MascotOrb from '../components/MascotOrb.jsx';
import Orb from '../components/Orb.jsx';
import Pen from '../components/Pen.jsx';
import Reveal from '../components/Reveal.jsx';
import ArtworkGrid from '../components/ArtworkGrid.jsx';
import { ContactBlock } from './RegisterPage.jsx';
import { useArtworks } from '../lib/artworks.js';
import { programPageByPath } from '../data/programPages.js';
import { brandColors, programById } from '../data/site.js';
import '../styles/program.css';

const COLORS = [brandColors.yellow, brandColors.cyan, brandColors.green, brandColors.blue];
const LEVEL_COLORS = [brandColors.yellow, brandColors.cyan, brandColors.indigo];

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
	const { items } = useArtworks();
	const gallery = items.filter((art) => art.program === page.program);
	const art = (gallery.length >= 4 ? gallery : items).slice(0, 8);

	return (
		<SiteLayout title={`${page.title} ${page.accent || ''}`.trim()} description={page.lead}>
			<section className="zz-ph-hero">
				<div className="zz-container">
					<Reveal className="zz-ph-hero__inner zz-glass zz-glass--tint" style={{ '--c': color }}>
						<div className="zz-ph-hero__copy">
							<span className="zz-badge">{page.badge}</span>
							<h1 className="zz-ph-hero__title">
								{page.title}{' '}
								{page.accent ? <Pen kind="swoosh" color="var(--zz-yellow)" className="zz-ph-hero__accent">{page.accent}</Pen> : null}
							</h1>
							<p className="zz-lead">{page.lead}</p>
							<div className="zz-actions zz-mt">
								<Link to={`/dang-ky?khoa=${encodeURIComponent(interest)}`} className="zz-btn zz-btn--primary">
									Học thử miễn phí 1 buổi <ArrowRight />
								</Link>
							</div>
						</div>
						<div className="zz-ph-hero__art" aria-hidden="true">
							<MascotOrb src={program?.mascot} color={color} size={230} float />
							<Orb className="zz-ph-hero__dot zz-ph-hero__dot--a" color={brandColors.cyan} size={46} float />
							<Orb className="zz-ph-hero__dot zz-ph-hero__dot--b" color={brandColors.yellow} size={30} float delay={600} />
							<Orb className="zz-ph-hero__dot zz-ph-hero__dot--c" color={brandColors.green} size={38} float delay={1200} />
						</div>
					</Reveal>
				</div>
			</section>

			{page.pains ? (
				<section className="zz-section zz-section--tight">
					<div className="zz-container">
						<SectionHead eyebrow="Bạn có đang gặp?" title={page.pains.title} />
						<div className="zz-ph-pains">
							{page.pains.items.map((line, i) => (
								<Reveal key={line} className="zz-ph-bubble zz-glass" delay={i * 90}>
									<span aria-hidden="true">“</span>
									{line}
								</Reveal>
							))}
						</div>
						<Reveal className="zz-ph-answer">
							<Sparkles size={22} aria-hidden="true" />
							<Pen kind="swoosh" color="var(--zz-green)">{page.pains.answer}</Pen>
						</Reveal>
					</div>
				</section>
			) : null}

			{page.who ? (
				<section className="zz-section zz-section--tight">
					<div className="zz-container">
						<SectionHead eyebrow="Dành cho ai" title={page.who.title} />
						<ZigzagChain className="zz-ph-who">
							{page.who.items.map((line, i) => (
								<Reveal key={line} className="zz-ph-who__item" delay={i * 90}>
									<Orb color={COLORS[i % COLORS.length]} size={64} label={String(i + 1)} data-zz-node="" />
									<p className="zz-glass">{line}</p>
								</Reveal>
							))}
						</ZigzagChain>
					</div>
				</section>
			) : null}

			{page.why ? (
				<section className="zz-section zz-section--tight">
					<div className="zz-container">
						<SectionHead eyebrow="Điểm khác biệt" title={page.why.title} />
						<div className="zz-features zz-ph-features">
							{page.why.items.map((item, i) => (
								<Reveal key={item.title} className="zz-feature zz-glass" delay={i * 80}>
									<Orb color={COLORS[i % COLORS.length]} label={String(i + 1)} />
									<h3>{item.title}</h3>
									{item.lines.map((line) => <p key={line}>{line}</p>)}
								</Reveal>
							))}
						</div>
					</div>
				</section>
			) : null}

			{page.levels ? (
				<section className="zz-section">
					<div className="zz-container">
						<SectionHead eyebrow="Lộ trình" title={page.levelsTitle} />
						<ZigzagChain className="zz-levels zz-ph-levels">
							{page.levels.map((level, i) => (
								<Reveal key={level.name} className="zz-level" delay={i * 100}>
									<Orb size={120} color={LEVEL_COLORS[i % LEVEL_COLORS.length]} label={level.name} data-zz-node="" />
									<div className="zz-level__card zz-glass">
										<h3>{level.tag}</h3>
										<ul className="zz-checklist">
											{level.points.map((line) => <li key={line}>{line}</li>)}
										</ul>
										<h4>Nội dung</h4>
										<ul className="zz-ph-plain">
											{level.content.map((line) => <li key={line}>{line}</li>)}
										</ul>
										<p className="zz-ph-result"><Check size={16} aria-hidden="true" /> <strong>Kết quả:</strong> {level.result}</p>
									</div>
								</Reveal>
							))}
						</ZigzagChain>
					</div>
				</section>
			) : null}

			{page.outcomes ? (
				<section className="zz-section zz-section--tight">
					<div className="zz-container">
						<SectionHead eyebrow="Thành quả" title={page.outcomes.title} />
						<div className="zz-ph-outcomes">
							{page.outcomes.items.map((line, i) => (
								<Reveal key={line} className="zz-ph-outcome" delay={i * 80}>
									<span className="zz-ph-outcome__num" style={{ '--c': COLORS[i % COLORS.length] }}>{i + 1}</span>
									<p>{line}</p>
								</Reveal>
							))}
						</div>
					</div>
				</section>
			) : null}

			{art.length ? (
				<section className="zz-section">
					<div className="zz-container">
						<SectionHead eyebrow="Tác phẩm" title="Một vài bài vẽ của học viên" />
						<ArtworkGrid items={art} />
						<div className="zz-center zz-mt">
							<Link to="/trien-lam" className="zz-btn">Xem thêm tranh <ArrowRight /></Link>
						</div>
					</div>
				</section>
			) : null}

			<section className="zz-section">
				<div className="zz-container">
					<ContactBlock defaultInterest={interest} />
				</div>
			</section>
		</SiteLayout>
	);
}
