import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Palette, Smile, Trophy } from 'lucide-react';
import MascotOrb from './MascotOrb.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import { partnerSchools, schoolLevels, schoolPillars } from '../data/site.js';

// Màu tên trường: các sắc thương hiệu đã làm đậm vừa đủ để đọc rõ trên nền xanh ngọc nhạt (xanh dương sáng, xanh lá, xanh ngọc đậm), không dùng xanh tím đậm của chữ cấp học
// Màu thương hiệu: chàm, xanh dương, vàng (vàng có viền chàm để đọc rõ trên nền xanh lơ)
const NAME_COLORS = [
	{ c: '#1A00C8', s: 'rgb(255 255 255 / 70%)' },
	{ c: '#0A5CF5', s: 'rgb(255 255 255 / 70%)' },
	{ c: '#FFE600', s: '#1A00C8' },
];
const PILLAR_ICONS = [BookOpen, Smile, Trophy, Palette];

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
					const Icon = PILLAR_ICONS[i];

					return (
						<Reveal key={pillar.title} delay={i * 90} className="zz-pillar zz-lg" style={{ '--c': pillar.color, '--ic': pillar.iconColor }}>
							<span className="zz-pillar__ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
							<span className="zz-pillar__icon" aria-hidden="true"><Icon /></span>
							<h3>{pillar.title}</h3>
							<p>{nb(pillar.text)}</p>
						</Reveal>
					);
				})}
			</div>

			<Reveal className="zz-school__partners">
				<span className="zz-school__cap">Quý trường hợp tác cùng ZikZak</span>
				<ul>
					{partnerSchools.map((school, i) => (
						<li key={`${school.level}-${school.name}`} style={{ '--nc': NAME_COLORS[i % NAME_COLORS.length].c, '--ns': NAME_COLORS[i % NAME_COLORS.length].s }}>
							<span className="zz-sch__level">{school.level}</span>
							<strong className="zz-sch__name">{school.name}</strong>
						</li>
					))}
					<li className="is-more">và nhiều trường khác…</li>
				</ul>
			</Reveal>

			<div className="zz-center">
				<Link to="/hop-dong-lien-ket-giang-day" className="zz-btn zz-btn--primary">Tìm hiểu hợp tác <ArrowRight /></Link>
			</div>
		</div>
	);
}
