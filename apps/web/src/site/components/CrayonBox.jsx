import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import Pen from './Pen.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import { brandColors } from '../data/site.js';
import '../styles/crayon-box.css';

// "Vì sao chọn ZikZak": bốn lợi ích là bốn cây sáp trong một hộp. Tự chuyển vòng quanh mãi mãi: tờ giấy cũ lật sang phải, cây sáp bay ra khỏi hộp, viết lên tờ mới rồi bay về.
// Chữ hiện ra đúng theo nét bút: cả bút và chữ chạy trên cùng một đồng hồ (Web Animations) và cùng một bộ toạ độ từng dòng chữ.
// Bấm một cây thì chuyển ngay tới cây đó (rồi tiếp tục tự chạy).
const img = (file) => `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/brand/crayons/${file}`;
const DWELL = 7500; // ms mỗi lợi ích (gồm cả lúc cây sáp bay và viết)
// thời gian (ms) từng chặng: rút bút khỏi khe → bay tới giấy → viết tiêu đề → sang dòng chữ → viết → bay về → cắm vào khe
const FLY = { out: 350, in: 700, title: 1100, move: 300, text: 1200, back: 900, drop: 400, line: 160 };
// vị trí tâm bốn khe trong hộp (phần trăm bề ngang hộp)
const SLOT_X = [14.5, 38.9, 61.7, 84.6];
const HOVER = 0.45; // cây rút lên khỏi khe bằng ngần này chiều cao cây trước khi bay
const PAD = 30; // chừa mép khi che/hiện chữ để không cắt nét
const LETTER = 17; // bề ngang một chữ (px): bút nhấc lên rồi chạm xuống theo nhịp này
const BOB = 5; // biên độ nhấc bút (px)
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

// các dòng chữ đang hiển thị của một phần tử (toạ độ so với góc trên trái phần tử)
function lineRects(el) {
	const origin = el.getBoundingClientRect();
	const range = document.createRange();
	const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
	const rows = [];

	for (let n = walker.nextNode(); n; n = walker.nextNode()) {
		range.selectNodeContents(n);
		[...range.getClientRects()].filter((r) => r.width > 1).forEach((r) => {
			const row = rows.find((o) => Math.abs(o.top - r.top) < r.height * 0.5);
			if (row) {
				row.left = Math.min(row.left, r.left);
				row.right = Math.max(row.right, r.right);
				row.top = Math.min(row.top, r.top);
				row.bottom = Math.max(row.bottom, r.bottom);
			} else rows.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
		});
	}

	rows.sort((a, b) => a.top - b.top);
	return {
		origin,
		w: origin.width,
		h: origin.height,
		rows: rows.map((r) => ({ left: r.left - origin.left, right: r.right - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top })),
	};
}

// vùng đã "viết" tới điểm x của dòng i: mọi dòng phía trên hiện đủ, dòng i hiện tới x
function wipePoly({ rows, w, h }, i, x) {
	const n = rows.length;
	const top = i === 0 ? -PAD : (rows[i - 1].bottom + rows[i].top) / 2;
	const bot = i === n - 1 ? h + PAD : (rows[i].bottom + rows[i + 1].top) / 2;
	return `polygon(${-PAD}px ${-PAD}px, ${w + PAD}px ${-PAD}px, ${w + PAD}px ${top}px, ${x}px ${top}px, ${x}px ${bot}px, ${-PAD}px ${bot}px)`;
}

const BEND_STRIPS = 9; // tờ giấy lật được cắt thành ngần này dải nối nhau để uốn cong như giấy mềm

// dựng tờ giấy "mềm" từ bản sao mặt giấy hiện có: các dải nối từ gáy (mép phải) sang trái, mỗi khớp uốn thêm một chút
function buildBend(paper) {
	const face = paper.querySelector('.zz-sheet__face');
	const W = face.offsetWidth;
	const H = face.offsetHeight;
	const w = W / BEND_STRIPS;
	const root = document.createElement('div');
	root.className = 'zz-bend';
	const shadow = document.createElement('div');
	shadow.className = 'zz-bend__shadow';
	root.appendChild(shadow);
	let parent = root;

	for (let k = 0; k < BEND_STRIPS; k += 1) {
		const strip = document.createElement('div');
		strip.className = 'zz-bend__strip';
		strip.style.width = `${w}px`;
		strip.style.height = `${H}px`;
		strip.style.left = k === 0 ? `${W - w}px` : `${-w}px`;
		if (k > 0) strip.classList.add('is-joint');

		const front = document.createElement('div');
		front.className = 'zz-bend__win';
		front.style.width = `${w + 1}px`; // chồng 1px để không hở khe giữa các dải
		const copy = face.cloneNode(true);
		copy.removeAttribute('style');
		copy.style.cssText = `position:absolute;top:0;margin:0;width:${W}px;height:${H}px;left:${-(W - (k + 1) * w)}px`;
		front.appendChild(copy);

		const back = document.createElement('div');
		back.className = 'zz-bend__win is-back';
		back.style.width = `${w + 1}px`;

		strip.append(front, back);
		parent.appendChild(strip);
		parent = strip;
	}

	paper.appendChild(root);
}

function Paper({ b, leaving, onFlipped }) {
	const { Extra } = b;
	const ref = useRef(null);
	const done = onFlipped ? (e) => { if (e.animationName === 'zz-flip') onFlipped(); } : undefined;

	useLayoutEffect(() => {
		if (leaving && ref.current && !ref.current.querySelector('.zz-bend')) buildBend(ref.current);
	}, [leaving]);

	return (
		<div
			ref={ref}
			className={`zz-sheet__paper${leaving ? ' is-leaving' : ''}`}
			style={{ '--c': b.color, '--pen': b.pen }}
			aria-hidden={leaving ? 'true' : undefined}
			onAnimationEnd={leaving ? done : undefined}
		>
			<div className="zz-sheet__face">
				<h3 className="zz-sheet__title">
					<span className="zz-sheet__write"><Pen kind="swoosh" color={b.pen} delay={FLY.out + FLY.in + FLY.title}>{b.title}</Pen></span>
				</h3>
				<p className="zz-sheet__text">{nb(b.text)}</p>
				<Extra />
			</div>
		</div>
	);
}

export default function CrayonBox() {
	const [activeId, setActiveId] = useState(BENEFITS[0].id);
	const [inView, setInView] = useState(false);
	const [started, setStarted] = useState(false);
	const [flyingId, setFlyingId] = useState(null);
	const [papers, setPapers] = useState([]); // tờ giấy đang hiện; tờ cũ (leaving) lật sang phải rồi bị bỏ
	const rootRef = useRef(null);
	const ghostRefs = useRef({});
	const crayonRefs = useRef({});
	const paperKey = useRef(0);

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

	// lần đầu hiện: đặt tờ giấy đầu tiên
	useEffect(() => {
		if (started) setPapers((p) => (p.length ? p : [{ k: ++paperKey.current, id: activeId }]));
	}, [started, activeId]);

	// đổi sang lợi ích khác: tờ hiện tại lật đi, tờ mới nằm bên dưới
	const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	const go = (id) => {
		setActiveId(id);
		setPapers((p) => {
			const cur = p.find((x) => !x.leaving);
			if (!cur || cur.id === id) return p;
			return reduced()
				? [{ k: ++paperKey.current, id }]
				: [...p.filter((x) => !x.leaving).map((x) => ({ ...x, leaving: true })), { k: ++paperKey.current, id }];
		});
	};

	// tự chuyển sang lợi ích kế tiếp, vòng lại mãi mãi; bấm chọn thì đồng hồ tính lại
	useEffect(() => {
		if (!inView) return undefined;
		const t = setTimeout(() => {
			const i = BENEFITS.findIndex((b) => b.id === activeId);
			go(BENEFITS[(i + 1) % BENEFITS.length].id);
		}, DWELL);
		return () => clearTimeout(t);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeId, inView]);

	// cây sáp rút khỏi khe → bay tới giấy → viết (chữ hiện theo nét bút) → bay về → cắm lại đúng khe
	const liveKey = papers.find((x) => !x.leaving)?.k;

	useLayoutEffect(() => {
		const ghost = ghostRefs.current[activeId];
		const box = rootRef.current;
		const crayon = crayonRefs.current[activeId];
		const paper = box?.querySelector('.zz-sheet__paper:not(.is-leaving)');

		if (!liveKey || !ghost || !paper || !crayon || typeof ghost.animate !== 'function' || reduced()) return undefined;

		const title = paper.querySelector('.zz-sheet__write');
		const text = paper.querySelector('.zz-sheet__text');
		const extra = paper.querySelector('.zz-sheet__face').lastElementChild;
		const stage = box.getBoundingClientRect();
		const slot = crayon.getBoundingClientRect();
		const length = crayon.offsetHeight;
		const width = crayon.offsetWidth;
		const cx = slot.left - stage.left + slot.width / 2;
		const homeY = slot.top - stage.top;

		ghost.style.setProperty('--gw', `${width}px`);
		ghost.style.setProperty('--gl', `${length}px`);

		const pose = (x, y, r, sc) => `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc})`;
		const keys = []; // chuyển động của bút: { at (ms), transform, easing }
		const anims = [];
		let at = 0;
		const add = (ms, x, y, r, sc, easing = 'ease-in-out') => {
			at += ms;
			keys.push({ at, transform: pose(x, y, r, sc), easing });
		};

		keys.push({ at: 0, transform: pose(cx, homeY, 0, 1), easing: 'linear' });
		add(FLY.out, cx, homeY - length * HOVER, 0, 1, 'linear');
		const hover = { x: cx, y: homeY - length * HOVER };
		const outEnd = at;

		// viết một phần tử: bút chạy dọc từng dòng, chữ hiện theo đúng toạ độ ấy
		const write = (el, total, lead) => {
			const L = lineRects(el);
			const ox = L.origin.left - stage.left;
			const oy = L.origin.top - stage.top;
			const sum = L.rows.reduce((a, r) => a + r.right - r.left, 0);
			const wipe = [];

			L.rows.forEach((r, i) => {
				const dur = (total * (r.right - r.left)) / sum;
				const y = oy + r.bottom - 6;
				const gap = i === 0 ? lead : FLY.line;

				add(gap, ox + r.left - 2, y, WRITE_TILT, 0.5, 'ease-in-out');
				wipe.push({ at, css: wipePoly(L, i, r.left - 2) });
				// bút chạy đều dọc dòng (cùng tốc độ với nét chữ hiện ra) nhưng nhấp nhẹ lên xuống theo từng chữ và hơi lắc cổ tay
				const xa = ox + r.left - 2;
				const span = r.right - r.left + 4;
				const steps = Math.max(2, Math.round(span / 6));

				for (let j = 1; j <= steps; j += 1) {
					const phase = (span * j) / steps / LETTER;
					const lift = (BOB + 1.6 * Math.sin(phase * 0.9)) * (0.5 - 0.5 * Math.cos(2 * Math.PI * phase));

					add(dur / steps, xa + (span * j) / steps, y - lift, WRITE_TILT + 2.4 * Math.sin(2 * Math.PI * phase + 1), 0.5, 'linear');
				}
				wipe.push({ at, css: wipePoly(L, i, i === L.rows.length - 1 ? L.w + PAD : r.right + 2) });
				if (i < L.rows.length - 1) wipe.push({ at, css: wipePoly(L, i + 1, L.rows[i + 1].left - 2) });
			});

			const begin = wipe[0].at;
			const dur = at - begin;
			anims.push(el.animate(
				wipe.map((k) => ({ offset: (k.at - begin) / dur, clipPath: k.css })),
				{ delay: begin, duration: dur, easing: 'linear', fill: 'both' },
			));
		};

		write(title, FLY.title, FLY.in);
		write(text, FLY.text, FLY.move);
		const written = at;

		// bay lên trên khe của mình (cây dựng đứng, đầu sáp hướng lên), rồi hạ thẳng xuống cắm vào
		add(FLY.back, hover.x, hover.y, 0, 1, 'cubic-bezier(0.45, 0, 0.55, 1)');
		const dropStart = at;
		add(FLY.drop, cx, homeY, 0, 1, 'linear');
		const total = at;

		// easing của một khung áp cho đoạn đi tới khung kế tiếp
		const flight = ghost.animate(
			keys.map((k, i) => ({ offset: k.at / total, transform: k.transform, easing: keys[i + 1]?.easing ?? 'linear' })),
			{ duration: total, fill: 'both' },
		);
		anims.push(flight);

		// phần chân bút nằm khuất trong hộp: bị che đúng như cây thật (che dần lúc rút ra và lúc cắm vào)
		// bút nằm sau thành trước của hộp khi rút lên / cắm xuống; lúc bay đi viết thì nổi lên trên mọi thứ
		const e = 0.0001;
		anims.push(ghost.animate([
			{ offset: 0, zIndex: 6 },
			{ offset: outEnd / total, zIndex: 6 },
			{ offset: outEnd / total + e, zIndex: 8 },
			{ offset: dropStart / total - e, zIndex: 8 },
			{ offset: dropStart / total, zIndex: 6 },
			{ offset: 1, zIndex: 6 },
		], { duration: total, easing: 'linear', fill: 'both' }));

		// phần hình minh hoạ hiện ra khi bút viết xong
		if (extra && extra !== text) {
			anims.push(extra.animate(
				[{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }],
				{ delay: written, duration: 500, easing: 'ease-out', fill: 'both' },
			));
		}

		ghost.style.visibility = 'visible';

		// ảnh thật chỉ ẩn/hiện khi ảnh bay đã phủ đúng chỗ → hai ảnh luôn chồng khít, không có khung hình trống
		let r1 = requestAnimationFrame(() => setFlyingId(activeId));
		let r2 = 0;
		const done = () => {
			setFlyingId(null);
			r1 = requestAnimationFrame(() => {
				r2 = requestAnimationFrame(() => { ghost.style.visibility = 'hidden'; });
			});
		};

		flight.onfinish = done;

		return () => {
			flight.onfinish = null;
			cancelAnimationFrame(r1);
			cancelAnimationFrame(r2);
			anims.forEach((a) => a.cancel());
			ghost.style.visibility = 'hidden';
			setFlyingId(null);
		};
	}, [liveKey, activeId]);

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
									onClick={() => go(b.id)}
								>
									<img src={b.img} alt="" draggable={false} />
								</button>
							</span>
						))}
					</div>
					{/* thành trước của hộp phủ lên bút: bút chui xuống sau mép này */}
					<img className="zz-crayonbox__front" src={img('tray.webp')} alt="" aria-hidden="true" draggable={false} />
				</div>

				<div className="zz-sheet" aria-live="polite">
					{/* bản vô hình của cả bốn tờ: ô lưới luôn cao bằng tờ cao nhất, nên mọi tờ giấy cùng kích thước */}
					{BENEFITS.map(({ id, title, text, Extra: X }) => (
						<div key={id} className="zz-sheet__sizer" aria-hidden="true">
							<div className="zz-sheet__face">
								<h3 className="zz-sheet__title"><span className="zz-sheet__write"><Pen kind="swoosh" color="transparent">{title}</Pen></span></h3>
								<p className="zz-sheet__text">{nb(text)}</p>
								<X />
							</div>
						</div>
					))}
					{papers.map((p) => (
						<Paper
							key={p.k}
							b={BENEFITS.find((b) => b.id === p.id)}
							leaving={p.leaving}
							onFlipped={() => setPapers((all) => all.filter((x) => x.k !== p.k))}
						/>
					))}
				</div>

				{/* cây sáp đang bay: đầu sáp ở gốc toạ độ để dễ đặt đúng chỗ viết */}
				{BENEFITS.map((b) => (
					<img key={b.id} ref={(el) => { ghostRefs.current[b.id] = el; }} className="zz-flycrayon" src={b.img} alt="" aria-hidden="true" draggable={false} />
				))}
			</div>
		</Reveal>
	);
}
