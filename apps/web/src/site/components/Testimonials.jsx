import React, { useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/site.js';
import { nb } from '../lib/text.js';
import useSwipeStep from '../lib/useSwipeStep.js';

// Bốn màu nhấn sáng (không dùng xanh dương vì chìm vào nền xanh đậm), lặp lại theo thứ tự học viên.
const COLORS = ['var(--zz-yellow)', 'var(--zz-cyan)', 'var(--zz-green)', 'var(--zz-lime)'];
const colorOf = (i) => COLORS[i % COLORS.length];

// Thời gian giữ lại mỗi học viên: đủ để lướt đọc lời cảm nghĩ (khoảng 2 giây + 25 ms mỗi ký tự, tối thiểu 5 giây).
const dwell = (item) => Math.max(5000, 2000 + item.quote.length * 25);

function Voice({ item, color, phase }) {
	return (
		<div className={`zz-voice zz-voice--${phase}`} style={{ '--vc': color }} aria-hidden={phase === 'leave' || phase === 'off' ? 'true' : undefined}>
			<div className="zz-voice__photo">
				<span className="zz-voice__disc" aria-hidden="true" />
				{['1', '2'].map((k) => (
					<span key={k} className={`zz-voice__orbit zz-voice__orbit--${k}`} aria-hidden="true">
						<span className="zz-voice__sx"><span className="zz-voice__sy"><i /></span></span>
					</span>
				))}
				<span className="zz-voice__person">
					<img src={item.photo} alt={phase === 'leave' || phase === 'off' ? '' : item.name} width="800" height="900" draggable={false} />
				</span>
			</div>
			<figure className="zz-voice__text">
				<span className="zz-voice__mark" aria-hidden="true">“</span>
				<blockquote>{nb(item.quote)}</blockquote>
				<figcaption>
					<strong>{item.name}</strong>
					<span>{item.school}</span>
				</figcaption>
			</figure>
		</div>
	);
}

// Cảm nghĩ học viên: tự trượt sang trái theo vòng lặp vô tận; mỗi bạn dừng đủ lâu để đọc hết.
// Luôn tự chạy (kể cả khi rê chuột); bấm ảnh nhỏ bên dưới để chọn người.
export default function Testimonials() {
	const [index, setIndex] = useState(0);
	const [prev, setPrev] = useState(null);
	const [visible, setVisible] = useState(true);
	const [still] = useState(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));
	const rootRef = useRef(null);
	const n = testimonials.length;
	const active = testimonials[index];

	const [dir, setDir] = useState(1); // hướng chuyển: 1 = tiến (bạn mới vào từ phải), -1 = lùi (vào từ trái)
	const stageRef = useRef(null);
	const pendRef = useRef([]); // hàng đợi lệnh đến giữa lúc đang chuyển cảnh: chạy lần lượt khi xong (không bao giờ chồng nhau)

	const request = (it) => {
		if (prev !== null) {
			if (it.to !== undefined) pendRef.current = [it]; // chọn thẳng một bạn: thay cho các lệnh đang chờ
			else if (pendRef.current.length < 4) pendRef.current.push(it);
			return;
		}

		const to = it.to !== undefined ? it.to : (((index + it.d) % n) + n) % n;

		if (to === index) return;
		setDir(it.d !== undefined ? it.d : to > index ? 1 : -1);
		setPrev(index);
		setIndex(to);
	};

	const go = (next) => request({ to: next, d: next > index ? 1 : -1 });

	// vuốt / kéo / cuộn ngang: sang trái → bạn kế tiếp, sang phải → bạn vừa qua
	useSwipeStep(stageRef, (d) => request({ d }), n > 1);

	useEffect(() => {
		const node = rootRef.current;

		if (!node || typeof IntersectionObserver === 'undefined') return undefined;

		const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
		io.observe(node);

		return () => io.disconnect();
	}, []);

	// Hết giờ giữ → sang bạn kế tiếp
	useEffect(() => {
		if (still || !visible || n < 2) return undefined;

		const timer = setTimeout(() => {
			setDir(1);
			setPrev(index);
			setIndex((index + 1) % n);
		}, dwell(active));

		return () => clearTimeout(timer);
	}, [index, visible, still, n, active]);

	// Gỡ bản cũ sau khi hiệu ứng trượt đi xong
	useEffect(() => {
		if (prev === null) return undefined;

		const t = setTimeout(() => {
			const it = pendRef.current.shift();
			const to = it ? (it.to !== undefined ? it.to : (((index + it.d) % n) + n) % n) : null;

			if (to !== null && to !== index) {
				setDir(it.d !== undefined ? it.d : to > index ? 1 : -1);
				setPrev(index);
				setIndex(to);
			} else {
				setPrev(null);
			}
		}, 2600);

		return () => clearTimeout(t);
	}, [prev, index, n]);

	return (
		<div
			ref={rootRef}
			className="zz-voices"
		>
			{/* Mỗi bạn là một phần tử cố định (không gắn/gỡ lại khi đổi) nên chuyển động của người, ô tròn và vệ tinh không bị khởi động lại → không nháy */}
			<div className="zz-voices__stage" aria-live="polite" ref={stageRef} style={{ '--sx': dir }}>
				{testimonials.map((item, i) => {
					const phase = i === index ? (prev !== null ? 'enter' : 'rest') : i === prev ? 'leave' : 'off';

					return <Voice key={item.name} item={item} color={colorOf(i)} phase={phase} />;
				})}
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
									key={index}
									cx="22"
									cy="22"
									r="20"
									pathLength="100"
									style={{ '--d': `${dwell(active)}ms` }}
								/>
							</svg>
						) : null}
					</button>
				))}
			</div>
		</div>
	);
}
