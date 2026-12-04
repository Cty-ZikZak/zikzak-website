import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MascotOrb from './MascotOrb.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import SchoolMarquee from './SchoolMarquee.jsx';
import { schoolLevels, schoolPillars } from '../data/site.js';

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
