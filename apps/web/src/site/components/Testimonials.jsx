import React, { useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/site.js';
import { nb } from '../lib/text.js';

// Bốn màu nhấn sáng (không dùng xanh dương vì chìm vào nền xanh đậm), lặp lại theo thứ tự học viên.
const COLORS = ['var(--zz-yellow)', 'var(--zz-cyan)', 'var(--zz-green)', 'var(--zz-lime)'];
const colorOf = (i) => COLORS[i % COLORS.length];

// Thời gian giữ lại mỗi học viên: đủ để lướt đọc lời cảm nghĩ (khoảng 2 giây + 25 ms mỗi ký tự, tối thiểu 5 giây).
const dwell = (item) => Math.max(5000, 2000 + item.quote.length * 25);

function Voice({ item, color, phase }) {
	return (
		<div className={`zz-voice zz-voice--${phase}`} style={{ '--vc': color }} aria-hidden={phase === 'leave' ? 'true' : undefined}>
			<div className="zz-voice__photo">
				<span className="zz-voice__disc" aria-hidden="true" />
				{['a', 'b', 'c', 'd', 'e', 'f'].map((k) => <span key={k} className={`zz-voice__dot zz-voice__dot--${k}`} aria-hidden="true" />)}
				{['1', '2', '3'].map((k) => (
					<span key={k} className={`zz-voice__orbit zz-voice__orbit--${k}`} aria-hidden="true">
						<span className="zz-voice__sx"><span className="zz-voice__sy"><i /></span></span>
					</span>
				))}
				<span className="zz-voice__person">
					<img src={item.photo} alt={phase === 'leave' ? '' : item.name} width="800" height="900" />
				</span>
			</div>
			<figure className="zz-voice__text">
				<span className="zz-voice__mark" aria-hidden="true">“</span>
				<blockquote>{nb(item.quote)}</blockquote>
				<figcaption>
					<strong>{item.name}</strong>
					<span>Đỗ {item.school}</span>
				</figcaption>
			</figure>
		</div>
	);
}

// Cảm nghĩ học viên: tự trượt sang trái theo vòng lặp vô tận; mỗi bạn dừng đủ lâu để đọc hết.
// Rê chuột / chạm vào thì tạm dừng; bấm ảnh nhỏ bên dưới để chọn người.
export default function Testimonials() {
	const [index, setIndex] = useState(0);
	const [prev, setPrev] = useState(null);
	const [paused, setPaused] = useState(false);
	const [visible, setVisible] = useState(true);
	const [still] = useState(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));
	const rootRef = useRef(null);
	const n = testimonials.length;
	const active = testimonials[index];

	const go = (next) => {
		if (next === index) return;
		setPrev(index);
		setIndex(next);
	};

	useEffect(() => {
		const node = rootRef.current;

		if (!node || typeof IntersectionObserver === 'undefined') return undefined;

		const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
		io.observe(node);

		return () => io.disconnect();
	}, []);

	// Hết giờ giữ → sang bạn kế tiếp
	useEffect(() => {
		if (still || paused || !visible || n < 2) return undefined;

		const timer = setTimeout(() => {
			setPrev(index);
			setIndex((index + 1) % n);
		}, dwell(active));

		return () => clearTimeout(timer);
	}, [index, paused, visible, still, n, active]);

	// Gỡ bản cũ sau khi hiệu ứng trượt đi xong
	useEffect(() => {
		if (prev === null) return undefined;

		const t = setTimeout(() => setPrev(null), 1300);

		return () => clearTimeout(t);
	}, [prev, index]);

	return (
		<div
			ref={rootRef}
			className="zz-voices"
			onPointerEnter={(e) => { if (e.pointerType === 'mouse') setPaused(true); }}
			onPointerLeave={() => setPaused(false)}
			onFocusCapture={() => setPaused(true)}
			onBlurCapture={() => setPaused(false)}
		>
			<div className="zz-voices__stage" aria-live="polite">
				{prev !== null ? <Voice key={`leave-${prev}-${index}`} item={testimonials[prev]} color={colorOf(prev)} phase="leave" /> : null}
				<Voice key={`enter-${index}`} item={active} color={colorOf(index)} phase={prev !== null ? 'enter' : 'rest'} />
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
						style={{ '--vc': colorOf(i) }}
						onClick={() => go(i)}
					>
						<img src={item.photo} alt="" loading="lazy" width="72" height="72" />
						{i === index && !still ? (
							<svg className="zz-voices__ring" viewBox="0 0 44 44" aria-hidden="true">
								<circle
									key={`${index}-${paused}`}
									cx="22"
									cy="22"
									r="20"
									pathLength="100"
									style={{ '--d': `${dwell(active)}ms`, animationPlayState: paused ? 'paused' : 'running' }}
								/>
							</svg>
						) : null}
					</button>
				))}
			</div>
		</div>
	);
}
