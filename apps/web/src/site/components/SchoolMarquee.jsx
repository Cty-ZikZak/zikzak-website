import React from 'react';
import { partnerSchools } from '../data/site.js';

const LEVEL_SHORT = { 'Mầm non': 'MN', 'Tiểu học': 'TH' };
const FILLS = ['#fff', 'var(--zz-yellow)', '#fff', 'var(--zz-cyan)', '#fff', 'var(--zz-green)'];
const SPARKS = ['#ff5bd6', 'var(--zz-yellow)', 'var(--zz-cyan)', 'var(--zz-green)'];

const names = partnerSchools.map((s) => `${LEVEL_SHORT[s.level] || ''} ${s.name}`.trim().toLocaleUpperCase('vi'));

const Spark = ({ color }) => (
	<svg className="zz-marquee__spark" viewBox="0 0 24 24" aria-hidden="true">
		<path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill={color} />
	</svg>
);

// Hai dải tên trường chạy ngược chiều: dải trên chữ đặc nhiều màu, dải dưới chữ viền; ngăn cách bằng ngôi sao lấp lánh.
function Row({ list, outline, reverse }) {
	const items = [...list, ...list];

	return (
		<div className={`zz-marquee__row${reverse ? ' is-reverse' : ''}${outline ? ' is-outline' : ''}`} aria-hidden="true">
			<div className="zz-marquee__track">
				{[0, 1].map((copy) => (
					<div className="zz-marquee__set" key={copy}>
						{items.map((name, i) => (
							<React.Fragment key={`${name}-${i}`}>
								<span className="zz-marquee__word" style={outline ? undefined : { color: FILLS[i % FILLS.length] }}>{name}</span>
								<Spark color={SPARKS[i % SPARKS.length]} />
							</React.Fragment>
						))}
					</div>
				))}
			</div>
		</div>
	);
}

export default function SchoolMarquee() {
	const rotated = [...names.slice(Math.ceil(names.length / 2)), ...names.slice(0, Math.ceil(names.length / 2))];

	return (
		<div className="zz-marquee" role="img" aria-label={`Các trường hợp tác: ${partnerSchools.map((s) => s.name).join(', ')}`}>
			<Row list={names} />
			<Row list={rotated} outline reverse />
		</div>
	);
}
