import React from 'react';
import { Pencil, Scissors, Tablet, Paintbrush } from 'lucide-react';

// Hình minh hoạ trên các tờ giấy của "Vì sao chọn ZikZak": nét kẻ mềm, mặt cười má hồng như ngôi sao và đám mây trên hộp bút của ZikZak.

const INK = '#1A00C8';
const CHEEK = '#FF8FB1';

function Face({ x = 24, y = 28, size = 1 }) {
	return (
		<g transform={`translate(${x} ${y}) scale(${size})`} fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round">
			<path d="M-8 -3 q2.5 -3 5 0" />
			<path d="M3 -3 q2.5 -3 5 0" />
			<path d="M-4 3 q4 4.5 8 0" />
			<ellipse cx="-11" cy="2.5" rx="3" ry="2" fill={CHEEK} stroke="none" />
			<ellipse cx="11" cy="2.5" rx="3" ry="2" fill={CHEEK} stroke="none" />
		</g>
	);
}

export function SmileStar({ fill = '#FFE600', className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<path d="M24 3.5l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L24 32l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" fill={fill} stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
			<Face x={24} y={22} size={0.95} />
		</svg>
	);
}

export function SmileCloud({ className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<path d="M13 36a9 9 0 0 1-1-17.9A11 11 0 0 1 33 15a10 10 0 0 1 3 20z" fill="#fff" stroke="#9FE8FF" strokeWidth="2.5" strokeLinejoin="round" />
			<Face x={24} y={27} size={0.95} />
		</svg>
	);
}

export function Heart({ className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<path d="M24 41C10 30 6 22 6 16a9.5 9.5 0 0 1 18-4 9.5 9.5 0 0 1 18 4c0 6-4 14-18 25z" fill="#FF6FA3" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
			<path d="M13 16a5 5 0 0 1 5-4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
		</svg>
	);
}

export function Sparkle({ fill = '#00E1FF', className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<path d="M24 3c2 11 10 19 21 21-11 2-19 10-21 21-2-11-10-19-21-21 11-2 19-10 21-21z" fill={fill} stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
		</svg>
	);
}

export function Sun({ className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<g stroke="#FFB400" strokeWidth="3.5" strokeLinecap="round">
				{Array.from({ length: 8 }, (_, i) => <path key={i} d="M24 5v6" transform={`rotate(${i * 45} 24 24)`} />)}
			</g>
			<circle cx="24" cy="24" r="10.5" fill="#FFE600" stroke="#fff" strokeWidth="3" />
			<Face x={24} y={25} size={0.62} />
		</svg>
	);
}

function Crayon({ className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<g transform="rotate(35 24 24)">
				<rect x="16" y="14" width="16" height="28" rx="3" fill="currentColor" />
				<path d="M16 14l8-10 8 10z" fill="currentColor" opacity="0.65" />
				<rect x="16" y="22" width="16" height="6" fill="#fff" opacity="0.7" />
			</g>
		</svg>
	);
}

function Drop({ className }) {
	return (
		<svg viewBox="0 0 48 48" className={className} aria-hidden="true">
			<path d="M24 5C16 16 10 22 10 30a14 14 0 0 0 28 0c0-8-6-14-14-25z" fill="currentColor" />
			<path d="M17 31a7 7 0 0 0 5 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
		</svg>
	);
}

// ---- tờ 1: đề tài mỗi tuần ----
const WEEK_DOODLES = [
	{ Art: SmileStar, tint: '#FFE600' },
	{ Art: SmileCloud, tint: '#00E1FF' },
	{ Art: Heart, tint: '#FF6FA3' },
	{ Art: Sun, tint: '#00E070' },
];

export function WeeksExtra() {
	return (
		<ol className="zz-art-weeks" aria-label="Bốn tuần, mỗi tuần một đề tài mới">
			{WEEK_DOODLES.map(({ Art, tint }, i) => (
				<li key={i} style={{ '--k': i, '--tint': tint }}>
					<span className="zz-art-weeks__tape" />
					<Art className="zz-art-weeks__art" />
					<b>Tuần {i + 1}</b>
				</li>
			))}
		</ol>
	);
}

// ---- tờ 2: lớp nhỏ, thầy cô đồng hành ----
const KID_FILLS = ['#FFE600', '#00E1FF', '#00E070', '#B8F03C', '#7AA8FF', '#FFE600'];
const MAX_KIDS = 10;
const MIN_KIDS = 6;

export function KidsExtra() {
	return (
		<div className="zz-art-kids">
			<p className="zz-art-kids__caption"><b>{MIN_KIDS}–{MAX_KIDS}</b> bé mỗi lớp</p>
			<div className="zz-art-kids__row" aria-hidden="true">
				<span className="zz-art-kids__teacher"><SmileStar /><Heart className="zz-art-kids__love" /></span>
				{Array.from({ length: MAX_KIDS }, (_, i) => (
					<i key={i} className={i < MIN_KIDS ? 'is-filled' : undefined} style={{ '--i': i, '--kid': KID_FILLS[i % KID_FILLS.length] }}>
						{i < MIN_KIDS ? (
							<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="var(--kid)" stroke="#fff" strokeWidth="3" /><Face x={24} y={26} size={0.9} /></svg>
						) : null}
					</i>
				))}
			</div>
		</div>
	);
}

// ---- tờ 3: nhiều chất liệu ----
const MATERIALS = [
	{ name: 'Sáp màu', Icon: Crayon, color: '#F2B800' },
	{ name: 'Màu nước', Icon: Drop, color: '#0A5CF5' },
	{ name: 'Màu poster', Icon: Paintbrush, color: '#FF4F94', lucide: true },
	{ name: 'Chì', Icon: Pencil, color: '#00B85A', lucide: true },
	{ name: 'Thủ công', Icon: Scissors, color: '#7A3CFF', lucide: true },
	{ name: 'iPad', Icon: Tablet, color: '#00A9C9', lucide: true },
];

export function MaterialsExtra() {
	return (
		<ul className="zz-art-mats">
			{MATERIALS.map(({ name, Icon, color, lucide }, i) => (
				<li key={name} style={{ '--k': i, '--m': color }}>
					<span className="zz-art-mats__icon">{lucide ? <Icon strokeWidth={2.6} aria-hidden="true" /> : <Icon />}</span>
					{name}
				</li>
			))}
		</ul>
	);
}

// ---- tờ 4: lộ trình lên cấp ----
const LEVELS = ['Starter', 'Junior', 'Master'];

export function LevelsExtra() {
	return (
		<ol className="zz-art-steps" aria-label="Lộ trình Starter, Junior, Master">
			{LEVELS.map((name, i) => (
				<li key={name} style={{ '--k': i }}>
					<span className="zz-art-steps__stars" aria-hidden="true">
						{Array.from({ length: i + 1 }, (_, s) => <SmileStar key={s} />)}
					</span>
					<span className="zz-art-steps__name">{name}</span>
				</li>
			))}
			<li className="zz-art-steps__flag" aria-hidden="true"><Sparkle /></li>
		</ol>
	);
}
