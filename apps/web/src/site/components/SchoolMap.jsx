import React, { useMemo, useState } from 'react';
import { mascots, partnerSchools } from '../data/site.js';

// Bản đồ TP.HCM cách điệu (không đúng tỉ lệ địa lý): mỗi quận là một mảnh giấy cắt, ghim cắm ở quận có trường hợp tác.
// Chọn một quận để xem danh sách trường ở bên cạnh.
const DISTRICTS = [
	{ name: 'Quận 6', x: 150, y: 190, rx: 82, ry: 62, seed: 1.2, ly: 54, c: 'var(--zz-yellow)' },
	{ name: 'Quận 1', x: 330, y: 138, rx: 78, ry: 58, seed: 3.1, ly: 50, c: 'var(--zz-cyan)' },
	{ name: 'Quận 4', x: 372, y: 238, rx: 58, ry: 40, seed: 0.4, c: 'var(--zz-green)' },
	{ name: 'Quận 8', x: 232, y: 312, rx: 82, ry: 54, seed: 2.2, c: 'var(--zz-blue)' },
	{ name: 'Quận 7', x: 424, y: 332, rx: 86, ry: 54, seed: 4.4, c: 'var(--zz-yellow)' },
	{ name: 'Nhà Bè', x: 380, y: 432, rx: 100, ry: 44, seed: 5.3, c: 'var(--zz-green)' },
];

// đường đi nét đứt nối các quận (chỉ lộ ra ở khe giữa các mảnh) và chiếc máy bay giấy bay dọc theo nó
const TRAIL = 'M150 190C210 120 270 112 330 138S372 190 372 238S420 290 424 332S400 392 380 432S270 372 232 312S190 250 150 190';

// các hình vẽ tay nhỏ gắn vào từng quận (toạ độ so với tâm quận); fill = màu thương hiệu, nét chàm
const TREE = (x, y) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x="-1.5" y="6" width="3" height="9" fill="var(--zz-indigo)" />
		<circle cy="0" r="9" fill="var(--zz-green)" stroke="var(--zz-indigo)" strokeWidth="2" />
	</g>
);

const DOODLES = {
	'Quận 1': (
		<>
			{/* Bitexco: tháp nghiêng có sân đáp trực thăng */}
			<g transform="translate(-48 -2)">
				<path d="M-7 36L-5 -6L3 -14L9 -6L8 36Z" fill="var(--zz-cyan)" stroke="var(--zz-indigo)" strokeWidth="2" strokeLinejoin="round" />
				<ellipse cx="9" cy="-6" rx="8" ry="3" fill="var(--zz-yellow)" stroke="var(--zz-indigo)" strokeWidth="2" />
			</g>
			{/* Nhà thờ Đức Bà: hai tháp chuông */}
			<g transform="translate(48 0)">
				<path d="M-17 36V12H17V36Z" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="2" strokeLinejoin="round" />
				<path d="M-15 12V-6L-10 -14L-5 -6V12M5 12V-6L10 -14L15 -6V12" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="2" strokeLinejoin="round" />
				<circle cy="22" r="4" fill="var(--zz-yellow)" stroke="var(--zz-indigo)" strokeWidth="2" />
			</g>
		</>
	),
	'Quận 6': (
		<>
			{/* chợ Bình Tây: mái nhiều tầng, tháp đồng hồ */}
			<g transform="translate(46 2)">
				<path d="M-18 30V12H18V30Z" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="2" strokeLinejoin="round" />
				<path d="M-22 12L0 -4L22 12Z" fill="var(--zz-blue)" stroke="var(--zz-indigo)" strokeWidth="2" strokeLinejoin="round" />
				<rect x="-5" y="-16" width="10" height="14" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="2" />
				<circle cy="-9" r="2.6" fill="var(--zz-yellow)" stroke="var(--zz-indigo)" strokeWidth="1.5" />
			</g>
			{TREE(-52, 18)}
		</>
	),
	'Quận 4': <>{TREE(-30, 12)}</>,
	'Quận 8': <>{TREE(-52, 16)}{TREE(50, 12)}</>,
	'Quận 7': <>{TREE(54, 18)}{TREE(-56, 6)}</>,
	'Nhà Bè': <>{TREE(-64, 8)}{TREE(60, 10)}</>,
};

const LEVEL_MASCOT = { 'Mầm non': mascots.kidBrush, 'Tiểu học': mascots.craft };

const LEVEL_COLOR = { 'Mầm non': 'var(--zz-yellow)', 'Tiểu học': 'var(--zz-green)' };

// Mảnh giấy cắt có mép hơi lượn: các điểm quanh elip được nắn nhẹ rồi nối bằng đường cong mượt
function blob({ x, y, rx, ry, seed }) {
	const n = 10;
	const pts = Array.from({ length: n }, (_, i) => {
		const a = (i / n) * Math.PI * 2;
		const k = 1 + 0.12 * Math.sin(a * 3 + seed) + 0.07 * Math.cos(a * 5 + seed * 2);

		return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k];
	});
	const at = (i) => pts[(i + n) % n];
	let d = `M${at(0)[0].toFixed(1)} ${at(0)[1].toFixed(1)}`;

	for (let i = 0; i < n; i += 1) {
		const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
		const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
		const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];

		d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
	}
	return `${d}Z`;
}

export default function SchoolMap() {
	const [active, setActive] = useState('Quận 1');
	const shapes = useMemo(() => DISTRICTS.map((d) => ({ ...d, path: blob(d), schools: partnerSchools.filter((s) => s.district === d.name) })), []);
	const current = shapes.find((d) => d.name === active);

	return (
		<div className="zz-smap">
			<svg className="zz-smap__svg" viewBox="0 0 640 500" role="group" aria-label="Bản đồ các quận có trường hợp tác với ZikZak">
				<path className="zz-smap__river" d="M565 8C520 90 548 196 502 262S566 384 532 494" />
				<text className="zz-smap__riverlabel" x="590" y="300" transform="rotate(90 590 300)">sông Sài Gòn</text>
				<path className="zz-smap__trail" d={TRAIL} />

				{/* mây trôi, thuyền buồm trên sông, toà nhà Landmark 81 bên kia sông */}
				<g className="zz-smap__cloud"><ellipse cx="90" cy="64" rx="34" ry="13" /><ellipse cx="116" cy="54" rx="22" ry="14" /><ellipse cx="70" cy="58" rx="18" ry="11" /></g>
				<g className="zz-smap__cloud zz-smap__cloud--b"><ellipse cx="470" cy="46" rx="30" ry="11" /><ellipse cx="492" cy="38" rx="18" ry="12" /></g>
				<g className="zz-smap__boat" transform="translate(528 150)"><path d="M-9 0H9L6 6H-6Z" fill="var(--zz-yellow)" stroke="var(--zz-indigo)" strokeWidth="1.6" strokeLinejoin="round" /><path d="M0 -2V-20L9 -4Z" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="1.6" strokeLinejoin="round" /></g>
				<g className="zz-smap__boat zz-smap__boat--b" transform="translate(542 380)"><path d="M-9 0H9L6 6H-6Z" fill="var(--zz-cyan)" stroke="var(--zz-indigo)" strokeWidth="1.6" strokeLinejoin="round" /><path d="M0 -2V-20L9 -4Z" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="1.6" strokeLinejoin="round" /></g>
				<g transform="translate(606 150)">
					<path d="M-8 0V-96L-3 -118L0 -134L3 -118L8 -96V0Z" fill="var(--zz-blue)" stroke="var(--zz-indigo)" strokeWidth="2" strokeLinejoin="round" />
					<path d="M-8 -22H8M-8 -44H8M-8 -66H8M-8 -88H8" stroke="#fff" strokeWidth="1.6" opacity="0.7" />
					<circle cy="-138" r="2.5" fill="var(--zz-yellow)" />
				</g>
				{shapes.map((d) => (
					<g
						key={d.name}
						className={`zz-smap__d${d.name === active ? ' is-active' : ''}`}
						style={{ '--c': d.c }}
						role="button"
						tabIndex={0}
						aria-pressed={d.name === active}
						aria-label={`${d.name}: ${d.schools.length} trường`}
						onClick={() => setActive(d.name)}
						onMouseEnter={() => setActive(d.name)}
						onFocus={() => setActive(d.name)}
						onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(d.name); } }}
					>
						<path className="zz-smap__shape" d={d.path} />
						<g className="zz-smap__doodle" transform={`translate(${d.x} ${d.y})`}>{DOODLES[d.name]}</g>
						<text className="zz-smap__name" x={d.x} y={d.y + (d.ly || 34)} textAnchor="middle">{d.name}</text>
						<g className="zz-smap__pin" transform={`translate(${d.x} ${d.y - 6})`}>
							<path d="M0 0C-16 -16 -20 -26 -20 -34A20 20 0 0 1 20 -34C20 -26 16 -16 0 0Z" fill={LEVEL_COLOR[d.schools[0].level]} />
							<circle cy="-34" r="11" fill="#fff" />
							<text y="-29.5" textAnchor="middle">{d.schools.length}</text>
						</g>
					</g>
				))}

				<g className="zz-smap__plane" aria-hidden="true">
					<path d="M-9 -6L11 0L-9 6L-5 0Z" fill="#fff" stroke="var(--zz-indigo)" strokeWidth="1.8" strokeLinejoin="round" />
					<animateMotion dur="16s" repeatCount="indefinite" rotate="auto" path={TRAIL} />
				</g>
			</svg>

			<div className="zz-smap__panel" aria-live="polite">
				<img className="zz-smap__mascot" key={current.name} src={LEVEL_MASCOT[current.schools[0].level]} alt="" loading="lazy" />
				<small>{current.schools.length} trường hợp tác</small>
				<h3>{current.name}</h3>
				<ul>
					{current.schools.map((s) => (
						<li key={`${s.level}-${s.name}`}>
							<i style={{ '--c': LEVEL_COLOR[s.level] }} />
							<strong>{s.name}</strong>
							<span>{s.level}</span>
						</li>
					))}
				</ul>
				<p>Chọn một quận trên bản đồ để xem trường. ZikZak còn hợp tác với nhiều trường khác.</p>
			</div>
		</div>
	);
}
