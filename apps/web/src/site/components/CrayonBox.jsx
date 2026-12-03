import React, { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import Pen from './Pen.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import { brandColors } from '../data/site.js';
import '../styles/crayon-box.css';

// "Vì sao chọn ZikZak": bốn lợi ích là bốn cây sáp trong một hộp. Tự chuyển vòng quanh mãi mãi: cây sáp bay ra khỏi hộp, viết nội dung lên giấy rồi bay về.
// Bấm một cây thì chuyển ngay tới cây đó (rồi tiếp tục tự chạy).
const img = (file) => `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/brand/crayons/${file}`;
const DWELL = 7500; // ms mỗi lợi ích (gồm cả lúc cây sáp bay và viết)
const FLY = { in: 900, title: 1100, move: 300, text: 900, back: 1000 };
const FLY_TOTAL = Object.values(FLY).reduce((a, b) => a + b, 0);
// vị trí tâm bốn khe trong hộp (phần trăm bề ngang hộp)
const SLOT_X = [14.5, 38.9, 61.7, 84.6];
const LIFT = 0.22; // cây đang chọn nhô lên bằng ngần này chiều cao cây
const WRITE_TILT = 208; // góc cầm bút: đầu sáp chúc xuống, thân nghiêng sang phải
const MATERIALS = ['Sáp màu', 'Màu nước', 'Màu poster', 'Chì', 'Thủ công', 'iPad'];
const LEVELS = ['Starter', 'Junior', 'Master'];
const WEEK_COUNT = 4;
const MAX_KIDS = 10;
const MIN_KIDS = 6;

function WeeksExtra() {
	return (
		<div className="zz-sheet__weeks">
			<span className="zz-sheet__big">1</span>
			<span className="zz-sheet__caption">chủ đề mới mỗi tuần</span>
			<ol aria-label="Bốn tuần, mỗi tuần một chủ đề mới">
				{Array.from({ length: WEEK_COUNT }, (_, i) => <li key={i}>Tuần {i + 1}</li>)}
			</ol>
		</div>
	);
}

function KidsExtra() {
	return (
		<div className="zz-sheet__kids">
			<p><b>{MIN_KIDS}</b> đến <b>{MAX_KIDS}</b> bé mỗi lớp</p>
			<div aria-hidden="true">
				{Array.from({ length: MAX_KIDS }, (_, i) => <i key={i} className={i < MIN_KIDS ? 'is-filled' : undefined} style={{ '--i': i }} />)}
			</div>
		</div>
	);
}

function MaterialsExtra() {
	return (
		<ul className="zz-sheet__chips">
			{MATERIALS.map((name, i) => <li key={name} style={{ '--k': i }}>{name}</li>)}
		</ul>
	);
}

function LevelsExtra() {
	return (
		<ol className="zz-sheet__stairs" aria-label="Lộ trình Starter, Junior, Master">
			{LEVELS.map((name, i) => (
				<li key={name} style={{ '--k': i }}>
					{i === LEVELS.length - 1 ? <Star aria-hidden="true" /> : null}
					<span>{name}</span>
				</li>
			))}
		</ol>
	);
}

const BENEFITS = [
	{
		id: 'tuong-tuong',
		img: img('sang-tao.webp'),
		title: 'Kích thích tưởng tượng',
		text: 'Học viên được tự do kể câu chuyện của riêng mình qua từng bài vẽ.',
		color: brandColors.yellow,
		pen: '#F2B800',
		Extra: WeeksExtra,
	},
	{
		id: 'lop-nho',
		img: img('dong-hanh.webp'),
		title: 'Đồng hành từng bạn',
		text: 'Lớp thiếu nhi offline chia theo độ tuổi. Giáo viên góp ý cho từng bạn.',
		color: brandColors.blue,
		pen: brandColors.blue,
		Extra: KidsExtra,
	},
	{
		id: 'chat-lieu',
		img: img('tu-do.webp'),
		title: 'Nhiều chất liệu',
		text: 'Học không bao giờ nhàm chán.',
		color: brandColors.green,
		pen: '#00B85A',
		Extra: MaterialsExtra,
	},
	{
		id: 'tien-bo',
		img: img('tien-bo.webp'),
		title: 'Thấy rõ tiến bộ',
		text: 'Lớp online gửi báo cáo tiến độ cho cha mẹ.',
		color: brandColors.cyan,
		pen: '#00B7D4',
		Extra: LevelsExtra,
	},
];

export default function CrayonBox() {
	const [activeId, setActiveId] = useState(BENEFITS[0].id);
	const [inView, setInView] = useState(false);
	const [started, setStarted] = useState(false);
	const [flyingId, setFlyingId] = useState(null);
	const rootRef = useRef(null);
	const ghostRef = useRef(null);
	const crayonRefs = useRef({});
	const active = BENEFITS.find((b) => b.id === activeId);
	const { Extra } = active;

	// chỉ chạy khi khu vực đang hiện trên màn hình
	useEffect(() => {
		const node = rootRef.current;

		if (!node || typeof IntersectionObserver === 'undefined') {
			setInView(true);
			setStarted(true);

			return undefined;
		}

		const observer = new IntersectionObserver(([entry]) => {
			setInView(entry.isIntersecting);
			if (entry.isIntersecting) setStarted(true);
		}, { threshold: 0.2 });

		observer.observe(node);

		return () => observer.disconnect();
	}, []);

	// tự chuyển sang lợi ích kế tiếp, vòng lại mãi mãi; bấm chọn thì đồng hồ tính lại
	useEffect(() => {
		if (!inView) return undefined;

		const t = setTimeout(() => {
			const i = BENEFITS.findIndex((b) => b.id === activeId);

			setActiveId(BENEFITS[(i + 1) % BENEFITS.length].id);
		}, DWELL);

		return () => clearTimeout(t);
	}, [activeId, inView]);

	// cây sáp bay ra khỏi hộp → viết tiêu đề và dòng chữ → bay về hộp
	useEffect(() => {
		const ghost = ghostRef.current;
		const box = rootRef.current;
		const crayon = crayonRefs.current[activeId];

		if (!started || !ghost || !box || !crayon || typeof ghost.animate !== 'function') return undefined;
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

		const page = box.querySelector('.zz-sheet__page');
		const title = box.querySelector('.zz-sheet__write');
		const text = box.querySelector('.zz-sheet__text');

		if (!page || !title || !text) return undefined;

		const base = box.getBoundingClientRect();
		const rel = (r) => ({ left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, bottom: r.bottom - base.top });
		const t = rel(title.getBoundingClientRect());
		const x = rel(text.getBoundingClientRect());
		// đầu cây khi cây đã nhô lên khỏi hộp (vị trí cây không bị dịch chuyển để đo đúng)
		const slotRect = rel(crayon.parentElement.getBoundingClientRect());
		const width = crayon.offsetWidth;
		const length = crayon.offsetHeight;
		const home = { x: (slotRect.left + slotRect.right) / 2, y: slotRect.top - length * LIFT, r: 0, s: 1 };

		ghost.style.setProperty('--gw', `${width}px`);
		ghost.style.setProperty('--gl', `${length}px`);

		const pose = (x0, y0, r, s) => `translate(${x0}px, ${y0}px) rotate(${r}deg) scale(${s})`;
		const baseY = t.bottom - 8;
		const frames = [];
		let at = 0;
		const add = (ms, p, easing) => {
			at += ms;
			frames.push({ offset: at / FLY_TOTAL, transform: pose(p.x, p.y, p.r, p.s), easing: easing || 'ease-in-out' });
		};

		frames.push({ offset: 0, transform: pose(home.x, home.y, home.r, home.s), easing: 'cubic-bezier(0.3, 0.9, 0.4, 1)' });
		add(FLY.in, { x: t.left - 2, y: baseY, r: WRITE_TILT, s: 0.5 });
		add(FLY.title, { x: t.right, y: baseY - 2, r: WRITE_TILT, s: 0.5 }, 'linear');
		add(FLY.move, { x: x.left, y: x.top + 14, r: WRITE_TILT, s: 0.5 });
		add(FLY.text, { x: x.left + Math.min(x.right - x.left, 360) * 0.92, y: x.top + 14, r: WRITE_TILT, s: 0.5 }, 'linear');
		add(FLY.back, home, 'cubic-bezier(0.5, 0, 0.7, 0.4)');

		const anim = ghost.animate(frames, { duration: FLY_TOTAL, fill: 'both' });
		ghost.style.visibility = 'visible';

		// ảnh thật chỉ ẩn/hiện sau khi ảnh bay đã phủ đúng chỗ → hai ảnh luôn chồng khít, không có khung hình trống
		let r1 = requestAnimationFrame(() => setFlyingId(activeId));
		let r2 = 0;
		const done = () => {
			setFlyingId(null);
			r1 = requestAnimationFrame(() => {
				r2 = requestAnimationFrame(() => { ghost.style.visibility = 'hidden'; });
			});
		};

		anim.onfinish = done;

		return () => {
			anim.onfinish = null;
			cancelAnimationFrame(r1);
			cancelAnimationFrame(r2);
			anim.cancel();
			ghost.style.visibility = 'hidden';
			setFlyingId(null);
		};
	}, [activeId, started]);

	return (
		<Reveal className="zz-crayons">
			<div ref={rootRef} className="zz-crayons__stage">
				<div className="zz-crayonbox">
					<img className="zz-crayonbox__tray" src={img('tray.webp')} alt="" draggable={false} />
					<div className="zz-crayonbox__pencils" role="group" aria-label="Bốn lợi ích khi học ở ZikZak">
						{BENEFITS.map((b, i) => (
							<span key={b.id} ref={(el) => { crayonRefs.current[b.id] = el; }} className="zz-crayon-slot" style={{ '--cx': `${SLOT_X[i]}%` }}>
								<button
									type="button"
									className={`zz-crayon${flyingId === b.id ? ' is-flying' : ''}`}
									aria-pressed={b.id === activeId}
									aria-label={b.title}
									onClick={() => setActiveId(b.id)}
								>
									<img src={b.img} alt="" draggable={false} />
								</button>
							</span>
						))}
					</div>
				</div>

				<div className="zz-sheet" aria-live="polite" style={{ '--c': active.color, '--pen': active.pen }}>
					{started ? (
						<div key={active.id} className="zz-sheet__page">
							<h3 className="zz-sheet__title">
								<span className="zz-sheet__write"><Pen kind="swoosh" color={active.pen} delay={FLY.in + FLY.title}>{active.title}</Pen></span>
							</h3>
							<p className="zz-sheet__text">{nb(active.text)}</p>
							<Extra />
						</div>
					) : null}
				</div>

				{/* cây sáp đang bay: đầu sáp ở gốc toạ độ để dễ đặt đúng chỗ viết */}
				<img ref={ghostRef} className="zz-flycrayon" src={active.img} alt="" aria-hidden="true" draggable={false} />
			</div>
		</Reveal>
	);
}
