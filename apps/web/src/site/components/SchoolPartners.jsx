import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MascotOrb from './MascotOrb.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import SchoolMarquee from './SchoolMarquee.jsx';
import { schoolLevels, schoolPillars } from '../data/site.js';

const PILLAR_MS = 4200;

// 4 điểm mạnh: lần lượt hiện từng mục (tiêu đề màu + nội dung bên dưới, căn giữa), hiện rồi mờ đi để mục kế tiếp xuất hiện; chấm bên dưới để chọn
function PillarRotator() {
	const [active, setActive] = useState(0);

	useEffect(() => {
		const t = setTimeout(() => setActive((a) => (a + 1) % schoolPillars.length), PILLAR_MS);

		return () => clearTimeout(t);
	}, [active]);

	return (
		<div className="zz-pillars" style={{ '--ms': `${PILLAR_MS}ms` }}>
			<div className="zz-pillars__stage" aria-live="polite">
				{schoolPillars.map((pillar, i) => (
					<div key={i === active ? `on-${active}` : pillar.title} className={`zz-pillars__item${i === active ? ' is-on' : ''}`} style={{ '--c': pillar.color }} aria-hidden={i !== active}>
						<h3>{pillar.title}</h3>
						<p>{nb(pillar.text)}</p>
					</div>
				))}
			</div>
			<div className="zz-pillars__dots">
				{schoolPillars.map((pillar, i) => (
					<button key={pillar.title} type="button" className={i === active ? 'is-on' : undefined} style={{ '--c': pillar.color }} aria-label={pillar.title} aria-current={i === active} onClick={() => setActive(i)} />
				))}
			</div>
		</div>
	);
}

// Hợp đồng ngoại khoá với nhà trường: 4 cấp học → 4 điểm mạnh → các trường đang hợp tác → nút liên hệ.
export default function SchoolPartners() {
	return (
		<div className="zz-school">
			<div className="zz-school__levels" role="list">
				<svg className="zz-school__path" viewBox="0 0 1000 250" preserveAspectRatio="none" aria-hidden="true">
					<polyline points="125,75 375,119 625,75 875,119" fill="none" vectorEffect="non-scaling-stroke" />
				</svg>
				{schoolLevels.map((level, i) => (
					<Reveal key={level.id} delay={i * 90} className="zz-level2" style={{ '--c': level.color }} role="listitem">
						<MascotOrb src={level.mascot} color={level.color} size={150} float delay={i * 0.6} />
						<span className="zz-level2__name">{level.name}</span>
					</Reveal>
				))}
			</div>

			<PillarRotator />

			<Reveal className="zz-school__partners">
				<span className="zz-school__cap">Quý trường hợp tác cùng ZikZak</span>
			</Reveal>

			<SchoolMarquee />

			<div className="zz-center">
				<Link to="/hop-dong-lien-ket-giang-day" className="zz-btn zz-btn--primary">Tìm hiểu hợp tác <ArrowRight /></Link>
			</div>
		</div>
	);
}
