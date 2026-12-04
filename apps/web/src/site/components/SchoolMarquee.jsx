import React from 'react';
import { partnerSchools } from '../data/site.js';

// Màu thương hiệu (vàng, xanh ngọc, xanh lá), đọc rõ trên nền chàm; tô tuần tự nên hai trường cạnh nhau luôn khác màu
const FILLS = ['var(--zz-yellow)', 'var(--zz-cyan)', 'var(--zz-green)'];
const SPARKS = ['var(--zz-yellow)', 'var(--zz-cyan)', 'var(--zz-green)', '#fff'];

const items = partnerSchools.map((s) => ({ level: s.level.toLocaleUpperCase('vi'), name: s.name.toLocaleUpperCase('vi'), district: s.district.toLocaleUpperCase('vi') }));

const Spark = ({ color }) => (
	<svg className="zz-marquee__spark" viewBox="0 0 24 24" aria-hidden="true">
		<path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill={color} />
	</svg>
);

// Hai dải tên trường chạy ngược chiều: "MẦM NON" chữ viền, tên trường chữ đặc nhiều màu; ngăn cách bằng ngôi sao lấp lánh.
// Tô tuần tự; mục cuối tránh trùng mục đầu vì dải nối vòng
function pickColors(count, shift) {
	const c = Array.from({ length: count }, (_, i) => (i + shift) % FILLS.length);
	const last = count - 1;
	if (c[last] === c[0]) c[last] = FILLS.findIndex((_, k) => k !== c[0] && k !== c[last - 1]);

	return c;
}

function Row({ list, reverse, shift = 0 }) {
	const colors = pickColors(list.length, shift);

	return (
		<div className={`zz-marquee__row${reverse ? ' is-reverse' : ''}`} aria-hidden="true">
			<div className="zz-marquee__track">
				{[0, 1].map((copy) => (
					<div className="zz-marquee__set" key={copy}>
						{list.map((item, i) => (
							<React.Fragment key={`${item.level}-${item.name}-${i}`}>
								<span className="zz-marquee__item">
									<span className="zz-marquee__level">{item.level}</span>
									<span className="zz-marquee__word" style={{ color: FILLS[colors[i]] }}>{item.name}</span>
									<span className="zz-marquee__level">{item.district}</span>
								</span>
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
	const half = Math.ceil(items.length / 2);
	const rotated = [...items.slice(half), ...items.slice(0, half)];

	return (
		<>
			<div className="zz-marquee" role="img" aria-label={`Các trường hợp tác: ${partnerSchools.map((s) => s.name).join(', ')}`}>
				<Row list={items} />
				<Row list={rotated} reverse shift={2} />
			</div>
			<ul className="zz-schoollist">
				{partnerSchools.map((s) => (
					<li key={`${s.level}-${s.name}`}>
						<b>{s.level} {s.name}</b>
						<span>{s.district}</span>
					</li>
				))}
			</ul>
		</>
	);
}
