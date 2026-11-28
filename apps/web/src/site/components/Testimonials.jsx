import React, { useState } from 'react';
import { testimonials } from '../data/site.js';
import { nb } from '../lib/text.js';

const COLORS = ['var(--zz-yellow)', 'var(--zz-cyan)', 'var(--zz-green)', 'var(--zz-lime)', 'var(--zz-blue)'];

// Cảm nghĩ học viên: ảnh chân dung lớn, tràn khỏi khung, chữ nằm thẳng trên nền (không đóng khung);
// bấm ảnh nhỏ bên dưới để đổi người.
export default function Testimonials() {
	const [index, setIndex] = useState(0);
	const active = testimonials[index];
	const color = COLORS[index % COLORS.length];

	return (
		<div className="zz-voices">
			<div className="zz-voice" key={active.name} style={{ '--vc': color }}>
				<div className="zz-voice__photo">
					<span className="zz-voice__blob" aria-hidden="true" />
					<img src={active.photo} alt={active.name} width="360" height="360" />
				</div>
				<figure className="zz-voice__text">
					<span className="zz-voice__mark" aria-hidden="true">“</span>
					<blockquote>{nb(active.quote)}</blockquote>
					<figcaption>
						<strong>{active.name}</strong>
						<span>Đỗ {active.school}</span>
					</figcaption>
				</figure>
			</div>

			<div className="zz-voices__pick" role="tablist" aria-label="Chọn học viên">
				{testimonials.map((item, i) => (
					<button
						key={item.name}
						type="button"
						role="tab"
						aria-selected={i === index}
						aria-label={item.name}
						className={i === index ? 'is-on' : ''}
						style={{ '--vc': COLORS[i % COLORS.length] }}
						onClick={() => setIndex(i)}
					>
						<img src={item.photo} alt="" loading="lazy" width="72" height="72" />
					</button>
				))}
			</div>
		</div>
	);
}
