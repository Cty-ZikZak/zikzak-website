import React, { useMemo, useState } from 'react';
import { partnerSchools } from '../data/site.js';

// Bản đồ TP.HCM cách điệu (không đúng tỉ lệ địa lý): mỗi quận là một mảnh giấy cắt, ghim cắm ở quận có trường hợp tác.
// Chọn một quận để xem danh sách trường ở bên cạnh.
const DISTRICTS = [
	{ name: 'Quận 6', x: 150, y: 190, rx: 82, ry: 62, seed: 1.2 },
	{ name: 'Quận 1', x: 330, y: 138, rx: 78, ry: 58, seed: 3.1 },
	{ name: 'Quận 4', x: 372, y: 238, rx: 58, ry: 40, seed: 0.4 },
	{ name: 'Quận 8', x: 232, y: 312, rx: 82, ry: 54, seed: 2.2 },
	{ name: 'Quận 7', x: 424, y: 332, rx: 86, ry: 54, seed: 4.4 },
	{ name: 'Nhà Bè', x: 380, y: 432, rx: 100, ry: 44, seed: 5.3 },
];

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
				<text className="zz-smap__riverlabel" x="582" y="250" transform="rotate(90 582 250)">sông Sài Gòn</text>
				{shapes.map((d) => (
					<g
						key={d.name}
						className={`zz-smap__d${d.name === active ? ' is-active' : ''}`}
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
						<text className="zz-smap__name" x={d.x} y={d.y + 34} textAnchor="middle">{d.name}</text>
						<g className="zz-smap__pin" transform={`translate(${d.x} ${d.y - 6})`}>
							<path d="M0 0C-16 -16 -20 -26 -20 -34A20 20 0 0 1 20 -34C20 -26 16 -16 0 0Z" fill={LEVEL_COLOR[d.schools[0].level]} />
							<circle cy="-34" r="11" fill="#fff" />
							<text y="-29.5" textAnchor="middle">{d.schools.length}</text>
						</g>
					</g>
				))}
			</svg>

			<div className="zz-smap__panel" aria-live="polite">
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
