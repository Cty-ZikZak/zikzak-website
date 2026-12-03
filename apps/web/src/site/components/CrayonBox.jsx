import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { WeeksExtra, KidsExtra, MaterialsExtra, LevelsExtra } from './CrayonArt.jsx';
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
const WRITE_TILT = 208; // góc cầm bút: đầu sáp chúc xuống, thân nghiêng sang phải
const BENEFITS = [
	{
		id: 'tuong-tuong',
		img: img('sang-tao.webp'),
		title: 'Đề tài vẽ phong phú, cập nhật mỗi tuần',
		text: 'Mỗi tuần một đề tài mới để bé tha hồ tưởng tượng và kể câu chuyện của riêng mình qua từng bài vẽ.',
		color: brandColors.yellow,
		pen: '#F2B800',
		Extra: WeeksExtra,
	},
	{
		id: 'lop-nho',
		img: img('dong-hanh.webp'),
		title: 'Thầy cô đồng hành cùng từng bạn',
		text: 'Lớp thiếu nhi offline chia theo độ tuổi, mỗi lớp chỉ vài bé. Giáo viên góp ý riêng cho từng bài vẽ của từng bạn.',
		color: brandColors.blue,
		pen: brandColors.blue,
		Extra: KidsExtra,
	},
	{
		id: 'chat-lieu',
		img: img('tu-do.webp'),
		title: 'Tự do thử nhiều chất liệu',
		text: 'Từ sáp màu, màu nước, màu poster đến chì, thủ công và cả iPad: bé thử đủ cách vẽ nên học không bao giờ nhàm chán.',
		color: brandColors.green,
		pen: '#00B85A',
		Extra: MaterialsExtra,
	},
	{
		id: 'tien-bo',
		img: img('tien-bo.webp'),
		title: 'Thấy rõ bé tiến bộ từng bước',
		text: 'Lộ trình Starter, Junior, Master giúp bé lên cấp dần dần. Lớp online có báo cáo tiến độ gửi cho cha mẹ.',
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

// Giật giấy: tờ giấy dán bằng một miếng băng dính ở giữa mép trên. Bị giật thì nửa trái bung ra trước (giấy đu quanh đầu phải của băng dính),
// rồi nửa phải bung nốt, tờ giấy rơi xuống với đà quay còn lại, gió cản nhẹ. Mô phỏng vật lý rồi đưa thành các khung hình (Web Animations).
const RIP = { g: 3600, yankSpin: -0.6, hold: 0.7, total: 1.7, fade: 0.38 };

function simulateRip(W, H) {
	const pv = { x: 48, y: -H / 2 + 8 }; // đầu phải miếng băng dính, so với tâm tờ giấy
	const c0 = { x: -pv.x, y: -pv.y }; // tâm tờ giấy so với điểm treo
	const inertia = (W * W + H * H) / 12 + c0.x * c0.x + c0.y * c0.y; // trên một đơn vị khối lượng
	const rot = (v, a) => ({ x: v.x * Math.cos(a) - v.y * Math.sin(a), y: v.x * Math.sin(a) + v.y * Math.cos(a) });
	const dt = 1 / 120;
	const frames = [];
	let th = 0; // góc quay (độ rad, dương = theo chiều kim đồng hồ)
	let w = RIP.yankSpin; // vận tốc góc ban đầu: cú giật
	let t = 0;
	let free = null;

	for (; t <= RIP.total; t += dt) {
		let x; let y; let rotZ; let rotX = 0; let rotY = 0;
		let curl = 0.03 + Math.min(0.06, Math.abs(w) * 0.12);

		if (t < RIP.hold) {
			// giai đoạn treo: con lắc quanh đầu phải băng dính, có cản
			const r = rot(c0, th);
			w += ((r.x * RIP.g) / inertia - 1.6 * w) * dt;
			th += w * dt;
			const o = rot(pv, th);
			x = pv.x - o.x;
			y = pv.y - o.y;
			rotZ = th;
			// cú giật kéo giấy xuống một chút ngay lúc đầu
			y += 7 * Math.exp(-t * 14) * Math.sin(t * 60);
		} else {
			if (!free) {
				const r = rot(c0, th);
				const o = rot(pv, th);
				free = { x: pv.x - o.x, y: pv.y - o.y, vx: -w * r.y, vy: w * r.x, th, w, t0: t };
			}
			// rơi tự do: trọng lực, gió cản, quay chậm dần, bồng bềnh lắc ngang
			free.vx += (-1.3 * free.vx + 900 * Math.sin(1.9 * (t - free.t0) + 0.6)) * dt; // gió thổi lệch từng đợt
			free.vy += (RIP.g - 1.3 * free.vy) * dt;
			free.w += (-1.4 * free.w) * dt;
			free.x += free.vx * dt;
			free.y += free.vy * dt;
			free.th += free.w * dt;
			const s = t - free.t0;
			x = free.x + 26 * Math.sin(s * 5) * Math.min(1, s * 3);
			y = free.y;
			rotZ = free.th + 0.07 * Math.sin(s * 6);
			rotX = 0.5 * Math.sin(s * 4.6) * Math.min(1, s * 3);
			rotY = 1.9 * Math.sin(s * 3.3) * Math.min(1, s * 2.2); // giấy trở mình trong gió: lộ mặt sau
			curl = 0.05 + 0.06 * Math.sin(s * 8 + 1) * Math.min(1, s * 3); // giấy cong theo nhịp gió
		}

		frames.push({ t, x, y, rotZ, rotX, rotY, curl });
	}

	return frames;
}

// Tờ giấy rơi được dựng lại thành các dải nối khớp nhau (mỗi dải một bản sao nội dung), để uốn cong được; mỗi dải có mặt sau trắng vân giấy.
const STRIPS = 14;

function buildBend(node, face) {
	const W = face.offsetWidth;
	const H = face.offsetHeight;
	const w = W / STRIPS;
	const root = document.createElement('div');
	const strips = [];
	let parent = root;

	root.className = 'zz-bend';
	for (let k = 0; k < STRIPS; k += 1) {
		const strip = document.createElement('div');
		const front = document.createElement('div');
		const back = document.createElement('div');
		const copy = face.cloneNode(true);

		strip.className = 'zz-bend__strip';
		strip.style.cssText = `left:${k === 0 ? 0 : w}px;width:${w}px;height:${H}px`;
		front.className = 'zz-bend__win';
		back.className = 'zz-bend__win is-back';
		copy.classList.add('zz-bend__copy');
		copy.style.cssText = `width:${W}px;height:${H}px;left:${-k * w}px`;
		front.appendChild(copy);
		strip.append(front, back);
		parent.appendChild(strip);
		strips.push(strip);
		parent = strip;
	}
	node.appendChild(root);
	return { root, strips };
}

function Paper({ b, leaving, onFlipped }) {
	const { Extra } = b;
	const ref = useRef(null);

	useLayoutEffect(() => {
		const node = ref.current;

		if (!leaving || !node || typeof node.animate !== 'function') return undefined;
		const face = node.querySelector('.zz-sheet__face');
		const sim = simulateRip(face.offsetWidth, face.offsetHeight);
		const { root, strips } = buildBend(node, face);
		const total = RIP.total * 1000;
		const fadeFrom = (RIP.total - RIP.fade) / RIP.total;
		const pick = sim.filter((_, i) => i % 2 === 0);
		const offs = pick.map((f) => Math.min(1, (f.t * 1000) / total));
		const keys = pick.map((f) => ({
			offset: Math.min(1, (f.t * 1000) / total),
			transform: `translate(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px) rotate(${f.rotZ.toFixed(4)}rad)`,
			opacity: f.t / RIP.total > fadeFrom ? 1 - (f.t / RIP.total - fadeFrom) / (1 - fadeFrom) : 1,
		}));
		// khung cuối phải nằm đúng offset 1 và trong suốt: nếu thiếu, sau khi chạy xong tờ cũ hiện lại nguyên vẹn một nhịp rồi mới bị gỡ (chớp nội dung cũ)
		keys[keys.length - 1].offset = 1;
		keys[keys.length - 1].opacity = 0;
		const opts = { duration: total, easing: 'linear', fill: 'forwards' };
		const anim = node.animate(keys, opts);
		const tilt = root.animate(pick.map((f, i) => ({
			offset: offs[i],
			transform: `perspective(1400px) rotateY(${f.rotY.toFixed(4)}rad) rotateX(${f.rotX.toFixed(4)}rad)`,
		})), opts);
		// mỗi khớp cong trễ nhịp hơn khớp trước một chút, tạo gợn sóng chạy dọc tờ giấy
		const bends = strips.slice(1).map((el, k) => el.animate(pick.map((f, i) => ({
			offset: offs[i],
			transform: `rotateY(${pick[Math.max(0, i - (k + 1) * 2)].curl.toFixed(4)}rad)`,
		})), opts));

		anim.onfinish = () => onFlipped?.();
		return () => { anim.onfinish = null; [anim, tilt, ...bends].forEach((a) => a.cancel()); root.remove(); };
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [leaving]);

	return (
		<div
			ref={ref}
			className={`zz-sheet__paper${leaving ? ' is-leaving' : ''}`}
			style={{ '--c': b.color, '--pen': b.pen }}
			aria-hidden={leaving ? 'true' : undefined}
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
				// bút chạy đều tay dọc dòng (cùng tốc độ với nét chữ hiện ra), cao thấp gấp và gần nhau, không đều nhịp: ba sóng ngắn lệch nhau
				const xa = ox + r.left - 2;
				const span = r.right - r.left + 4;
				const steps = Math.max(2, Math.round(span / 4));

				for (let j = 1; j <= steps; j += 1) {
					const d = (span * j) / steps + i * 37; // lệch pha giữa các dòng
					const drift = 3.4 * Math.sin(d / 6.3 + 0.7) + 2.1 * Math.sin(d / 4.4 + 2.1) + 1.1 * Math.sin(d / 9.7 + 4);
					const tilt = 1.8 * Math.sin(d / 7.1 + 1.4);

					add(dur / steps, xa + (span * j) / steps, y - 6 - drift, WRITE_TILT + tilt, 0.5, 'linear');
				}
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
