import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MascotOrb from './MascotOrb.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import SchoolMarquee from './SchoolMarquee.jsx';
import { schoolLevels, schoolPillars } from '../data/site.js';

// Hình vẽ tay nét sáp cho 4 điểm mạnh: sách mở, cô giáo đeo kính, cúp có sao, bảng màu kèm cọ. Mảng tô dùng màu nổi (--pop), nét dùng màu chữ của thẻ (--ink)
const P = (d, fill) => <path d={d} pathLength="1" className={fill ? 'is-fill' : undefined} />;
const PILLAR_ART = [
	<>
		{P('M60 34C46 26 28 26 14 32V94C28 88 46 88 60 96C74 88 92 88 106 94V32C92 26 74 26 60 34Z', true)}
		{P('M60 34V96')}
		{P('M24 48C33 45 42 45 50 48M24 60C33 57 42 57 50 60M24 72C33 69 42 69 50 72M70 48C78 45 87 45 96 48M70 60C78 57 87 57 96 60')}
		{P('M100 4V20M92 12H108M18 6V16M13 11H23')}
	</>,
	<>
		{P('M60 26C84 26 98 42 98 64C98 86 82 100 60 100C38 100 22 86 22 64C22 42 36 26 60 26Z', true)}
		{P('M46 30C48 14 70 12 70 26C70 34 82 32 84 22')}
		{P('M47 58m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M73 58m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M57 58H63')}
		{P('M44 78C52 90 68 90 76 78')}
	</>,
	<>
		{P('M36 20H84L82 50C80 68 70 76 60 76C50 76 40 68 38 50Z', true)}
		{P('M37 30C20 30 20 54 39 54M83 30C100 30 100 54 81 54M60 76V90M44 102H76L72 90H48Z')}
		{P('M60 32L64 41L74 42L66 48L69 58L60 52L51 58L54 48L46 42L56 41Z')}
		{P('M100 8L104 16M110 26L102 26M16 10L22 18')}
	</>,
	<>
		{P('M58 18C28 18 12 40 14 62C16 88 40 102 62 100C76 99 76 88 70 82C64 76 70 68 80 70C96 72 108 62 106 46C104 30 86 18 58 18Z', true)}
		{P('M36 46m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M58 36m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M82 44m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M34 70m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0')}
		{P('M84 110L114 78M78 116C74 108 80 102 86 106')}
	</>,
];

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

			<div className="zz-school__pillars">
				{schoolPillars.map((pillar, i) => {
					return (
						<Reveal key={pillar.title} delay={i * 90} className="zz-pillar" style={{ '--c': pillar.color, '--ink': pillar.ink }}>
							<span className="zz-pillar__num" aria-hidden="true">0{i + 1}</span>
							<svg className="zz-pillar__art" viewBox="0 0 120 120" aria-hidden="true">{PILLAR_ART[i]}</svg>
							<h3>{pillar.title}</h3>
							<p>{nb(pillar.text)}</p>
						</Reveal>
					);
				})}
			</div>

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
