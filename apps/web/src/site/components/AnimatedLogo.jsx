import React, { useEffect, useId, useRef } from 'react';
import { LOGO } from './zikzakLogoPaths.js';
import { HATS } from '../data/xmas.js';
import '../styles/animated-logo.css';

/*
  Logo ZikZak chuyển động — SVG vector dựng từ file Illustrator (ZikZak_Logo.eps).
  Chuyển động bằng mô phỏng lò xo (có quán tính, nảy, co giãn).

  Thứ tự vẽ (dưới → trên) để các mảng không bao giờ "xé" khi chuyển động:
    1. 3 hình tròn — chỉ phóng to / thu nhỏ có nảy.
    2. Nền xanh tím nguyên khối của cả logo (đứng yên theo khối chữ).
    3. Viền xanh tím của TỪNG chữ / mắt / miệng (đi theo từng phần).
    4. Phần màu (viền xanh dương + ruột) của từng phần: miệng → các chữ → mắt.
    5. Khẩu hiệu.

  Tương tác:
    - Mắt luôn nhìn theo hướng con trỏ chuột / ngón tay ở bất kỳ đâu trên trang (dịch chuyển + nghiêng).
    - Rê chuột lên logo: các chữ nghiêng về phía con trỏ, miệng hơi hé cười.
    - Con trỏ đi vào một hình tròn: hình tròn đó nảy lên (bẹp – bật – dãn – chạm đất đàn hồi).
    - Bấm chuột / chạm vào logo: nảy lên rồi cười ~1,5 giây, mỗi lần một trong 3 kiểu (cười to,
      khúc khích, cười phá); bấm tiếp khi đang cười thì đổi sang kiểu khác ngay.
  Người dùng bật "giảm chuyển động": logo đứng yên.
  Dữ liệu nét vẽ: zikzakLogoPaths.js (tạo bằng tools/logo-anim/extract-eps.py).
*/

const C = {
	indigo: '#1900C8',
	rim: '#0067FF',
	green: '#00FF6D',
	cyan: '#00FFFF',
	yellow: '#FEF100',
	white: '#FFFFFF',
	bigCircle: '#53E2FF',
};

const FILL = { z1: C.green, i: C.yellow, k1: C.cyan, z2: C.green, a: C.yellow, k2: C.cyan, mouth: C.white, eye1: C.white, eye2: C.white };
const LETTERS = ['z1', 'i', 'k1', 'z2', 'a', 'k2'];
const EYE_OF = { i: 'eye1', a: 'eye2' };
const EYES = ['eye1', 'eye2'];
const PARTS = [...LETTERS, 'eye1', 'eye2', 'mouth'];
// Màu: miệng dưới cùng (khi cười to, mép miệng khuất sau K và Z), rồi chữ, rồi mắt
const COLOR_ORDER = ['mouth', ...LETTERS, 'eye1', 'eye2'];
const OUTLINE_W = 3.4;

const [VX, VY, VW, VH] = LOGO.viewBox;
const PIECE = LOGO.pieces;
const box = (id) => PIECE[id].bbox; // [x0, y0, x1, y1]
const cx = (id) => (box(id)[0] + box(id)[2]) / 2;
const cy = (id) => (box(id)[1] + box(id)[3]) / 2;
const w = (id) => box(id)[2] - box(id)[0];
const h = (id) => box(id)[3] - box(id)[1];

// Điểm tựa: chân chữ, chân mắt, hai khoé miệng
const PIVOT = {};
LETTERS.forEach((id) => { PIVOT[id] = [cx(id), box(id)[1] + h(id) * 0.92]; });
EYES.forEach((id) => { PIVOT[id] = [cx(id), box(id)[3] - h(id) * 0.1]; });
PIVOT.mouth = [cx('mouth'), box('mouth')[1] + h('mouth') * 0.22];
const WORD = LOGO.wordmarkBox;
PIVOT.word = [(WORD[0] + WORD[2]) / 2, LOGO.taglineBox[3]];
const WORD_CX = (WORD[0] + WORD[2]) / 2;
const WORD_CY = (WORD[1] + WORD[3]) / 2;

const f = (n) => Math.round(n * 1000) / 1000;
// translate(t) · pivot · rotate · scale · pivot⁻¹  (đọc từ phải sang trái khi áp dụng)
const tf = (pivot, tx, ty, rot, sx, sy) => `translate(${f(tx + pivot[0])} ${f(ty + pivot[1])}) rotate(${f(rot)}) scale(${f(sx)} ${f(sy)}) translate(${f(-pivot[0])} ${f(-pivot[1])})`;

/* ---------- Lò xo ---------- */
const spring = (value, k, c) => ({ x: value, v: 0, t: value, k, c });
const step = (s, dt) => {
	s.v += (s.k * (s.t - s.x) - s.c * s.v) * dt;
	s.x += s.v * dt;
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Biểu cảm của miệng (mắt luôn mở hẳn, chỉ chớp dứt khoát)
const FACES = {
	neutral: { sx: 1, sy: 1, r: 0 },
	smile: { sx: 1.04, sy: 1.22, r: 0 },
	grin: { sx: 1.06, sy: 1.38, r: 0 },
	smirkR: { sx: 1.04, sy: 1.16, r: -7 },
	smirkL: { sx: 1.04, sy: 1.16, r: 7 },
	oh: { sx: 0.8, sy: 0.84, r: 0 },
};

// Mọi chu kỳ là ước số của 13 giây → logo lặp lại liền mạch mỗi 13 giây
const LOOP = 13;
const TIMELINE = [
	[0.5, 'blink'],
	[1.2, 'face', 'smile'],
	[2.0, 'blink2'],
	[2.9, 'face', 'grin'],
	[2.95, 'giggle'],
	[4.3, 'face', 'smile'],
	[4.9, 'squeeze'],
	[4.9, 'face', 'smirkR'],
	[5.9, 'face', 'smile'],
	[6.6, 'blink'],
	[7.4, 'face', 'oh'],
	[7.45, 'flutter'],
	[8.5, 'face', 'grin'],
	[8.55, 'giggle'],
	[9.8, 'squeeze'],
	[9.8, 'face', 'smirkL'],
	[10.8, 'face', 'smile'],
	[11.4, 'blink2'],
	[12.3, 'face', 'neutral'],
	[12.6, 'blink'],
];

const HOP_LOOP = 6.5;
const HOPS = [
	...LETTERS.map((id, j) => [0.3 + j * 0.11, id, 1, 1]),
	...LETTERS.map((id, j) => [2.9 + (LETTERS.length - 1 - j) * 0.09, id, 0.6, -1]),
];

const PULSE_LOOP = 6.5;
const PULSES = [
	[0.2, 0, 1.07], [1.2, 0, 0.95],
	[1.0, 1, 1.05], [2.4, 1, 0.96],
	[1.8, 2, 1.12], [2.7, 2, 0.92],
	[3.6, 0, 1], [3.9, 1, 1], [4.2, 2, 1],
];
const CIRCLES = [
	{ id: 'yellow', d: LOGO.circles.yellow, fill: C.yellow, box: LOGO.circleBox.yellow },
	{ id: 'cyan', d: LOGO.circles.cyan, fill: C.bigCircle, box: LOGO.circleBox.cyan },
	{ id: 'blue', d: LOGO.circles.blue, fill: C.rim, box: LOGO.circleBox.blue },
];

// Tâm và bán kính từng hình tròn (đơn vị SVG) — dùng để phát hiện con trỏ rê vào
const CIRCLE_GEO = CIRCLES.map(({ box: b }) => ({ cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, r: (b[2] - b[0]) / 2 }));
/*
  3 kiểu cười, mỗi lần bấm chuyển sang một kiểu khác (không lặp lại liên tiếp):
    - cười to "ha ha ha": nhịp vừa, miệng há rộng, khối chữ lắc lư, các chữ nhún theo làn sóng
    - khúc khích "hí hí": nhịp rất nhanh, miệng hé nhỏ lệch một bên, người rung bần bật, mắt híp rồi liếc
    - cười phá "hô hô": ít nhịp nhưng rất nặng, miệng há hết cỡ, ngả hẳn ra sau, nảy cao, hình tròn nảy theo
*/
const LAUGH_STYLES = [
	{ name: 'to', dur: 1.5, hz: 5.4, base: 1.3, amp: 0.62, sx: 1.08, sxAmp: 0.08, tilt: 0, wobble: 2.5, kick: 16, hop: 0.55, impulse: 2.4, circles: 0.16, shakeHz: 2.7, shakeDeg: 1.6, jiggle: 0.3, peek: 0 },
	{ name: 'khúc khích', dur: 1.4, hz: 9, base: 1.12, amp: 0.3, sx: 1.03, sxAmp: 0.03, tilt: -6, wobble: 1, kick: 6, hop: 0.3, impulse: 1.2, circles: 0.06, shakeHz: 8.5, shakeDeg: 0.9, jiggle: 0.55, peek: 3 },
	{ name: 'phá', dur: 1.7, hz: 2.8, base: 1.55, amp: 0.75, sx: 1.14, sxAmp: 0.06, tilt: 0, wobble: 1.5, kick: 30, hop: 1, impulse: 3.4, circles: 0.4, shakeHz: 1.4, shakeDeg: 3.4, jiggle: 0.2, peek: 0 },
];

// Nón Giáng sinh đội trên hình tròn xanh đậm phía trên bên phải; đi theo hình tròn khi nó nảy.
const HAT = { bx: 478, by: 14.5, band: 22, rot: 10, kind: 11 };

function LogoHat({ bx, by, band, rot, kind }) {
	const hat = HATS[kind];
	const w = band / hat.band;
	const hgt = w * hat.ratio;
	return (
		<g transform={`translate(${bx} ${by}) rotate(${rot})`}>
			<image
				className="zzl-hat"
				href={hat.src}
				x={-hat.ax * w}
				y={-hat.ay * hgt}
				width={w}
				height={hgt}
				style={{ '--ax': hat.ax, '--ay': hat.ay }}
			/>
		</g>
	);
}

export default function AnimatedLogo({ className = '', label = 'ZikZak — Shine Your Way, Slay Your Mind', interactive = true, sleeping = false }) {
	const svgRef = useRef(null);
	const els = useRef({});
	const pokeRef = useRef(null);
	const uid = useId().replace(/:/g, '');

	const reg = (key) => (el) => {
		if (!els.current[key]) els.current[key] = new Set();
		if (el) els.current[key].add(el);
	};

	useEffect(() => {
		const svg = svgRef.current;

		if (!svg || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
			return undefined;
		}

		const letters = Object.fromEntries(LETTERS.map((id) => [id, {
			y: spring(0, 170, 13), r: spring(0, 170, 12), sq: spring(0, 360, 18), wasUp: false,
			lean: spring(0, 90, 11), sh: spring(0, 90, 11), gr: spring(0, 90, 11),
		}]));
		const eyes = EYES.map(() => ({
			lid: { x: 0, t: 0 }, blinkUntil: 0,
			ex: spring(0, 160, 16), ey: spring(0, 160, 16), er: spring(0, 130, 13),
		}));
		if (sleeping) eyes.forEach((e) => { e.lid.x = 1; e.lid.t = 1; }); // ngủ: mắt nhắm suốt
		const mouth = {
			sx: spring(1, 300, 16), sy: spring(1, 300, 15), r: spring(0, 220, 16),
			mx: spring(0, 120, 14), my: spring(0, 120, 14),
		};
		const circles = CIRCLES.map(() => spring(1, 70, 5.5));
		const bounce = { y: spring(0, 120, 8.5), sq: spring(0, 260, 13), wasUp: false };
		// mỗi hình tròn có lò xo nảy riêng (nảy lên khi con trỏ rê vào), đàn hồi nhiều lần
		const circleBounce = CIRCLES.map(() => ({ y: spring(0, 95, 4.8), sq: spring(0, 220, 11), wasUp: false, inside: false, cool: -10 }));
		// cười nắc nẻ khi bấm / chạm
		const laugh = { start: -10, until: -10, beat: -1, was: false, amp: spring(0, 60, 11), style: LAUGH_STYLES[0], last: -1 };
		// con trỏ (toạ độ SVG), làm mượt bằng lò xo để mắt không "giật" theo từng sự kiện chuột
		const ptr = { x: spring(WORD_CX, 70, 14), y: spring(WORD_CY, 70, 14), inside: false, valid: false, hov: spring(0, 40, 9), near: spring(0, 24, 8) };
		let face = 'neutral';
		let clock = 0;
		let last = 0;
		let raf = 0;

		const timers = new Set();
		const later = (fn, ms) => {
			const t = setTimeout(() => { timers.delete(t); fn(); }, ms);
			timers.add(t);
		};

		const setFace = (name) => {
			face = name;
			const fc = FACES[name];
			mouth.sx.t = fc.sx;
			mouth.sy.t = fc.sy;
			mouth.r.t = fc.r;
		};
		const close = (e, duration) => {
			e.blinkUntil = clock + duration;
			e.lid.t = 1;
		};
		const blinkAll = (ms = 0) => later(() => eyes.forEach((e) => close(e, 0.06)), ms);
		const hop = (id, power = 1, dir = 1) => {
			letters[id].y.v -= 13 * power;
			letters[id].r.v += 16 * power * dir;
		};
		const giggle = () => {
			[0, 220, 440].forEach((ms, n) => later(() => {
				mouth.sy.v += 2.2 - n * 0.4;
				LETTERS.forEach((id) => { letters[id].y.v -= 4.4; });
			}, ms));
		};

		const run = ([, type, arg]) => {
			if (type === 'face') setFace(arg);
			if (type === 'blink') blinkAll(0);
			if (type === 'blink2') { blinkAll(0); blinkAll(190); }
			if (type === 'flutter') { blinkAll(0); blinkAll(150); blinkAll(300); }
			if (type === 'squeeze') eyes.forEach((e) => close(e, 0.34)); // cả 2 mắt luôn nhắm cùng lúc
			if (type === 'giggle') giggle();
		};

		const bounceCircle = (i, power = 1) => {
			const cb = circleBounce[i];

			if (clock - cb.cool < 0.45) {
				return;
			}

			cb.cool = clock;
			cb.y.v = -(52 + CIRCLE_GEO[i].r * 0.7) * power; // hình to nảy cao hơn một chút
			cb.sq.x = 0.05; // bẹp xuống rồi bật lên
			circles[i].v += 0.5 * power; // đồng thời phồng lên một nhịp
		};

		// mỗi tiếng cười: cả logo nảy, các chữ nhún theo làn sóng, miệng phập phồng, hình tròn nhịp theo (mức độ tuỳ kiểu cười)
		const onLaughBeat = (beat) => {
			const L = laugh.style;
			bounce.y.v -= L.kick;
			mouth.sy.v += L.impulse;
			LETTERS.forEach((id, j) => later(() => hop(id, L.hop, (beat + j) % 2 ? 1 : -1), j * (L.hz > 6 ? 14 : 28)));
			circles.forEach((c) => { c.v += L.circles; });
		};

		// Bấm / chạm: nảy lên rồi cười (~1,5 giây). Mỗi lần một kiểu khác; bấm khi đang cười thì đổi sang kiểu khác ngay
		let lastPoke = -10;
		pokeRef.current = () => {
			if (clock - lastPoke < 0.3) {
				return;
			}

			lastPoke = clock;
			bounce.y.v = -52;
			bounce.sq.x = 0.05; // bẹp xuống trước khi bật lên
			// chọn kiểu cười: luôn khác kiểu vừa rồi
			const next = laugh.last < 0
				? Math.floor(Math.random() * LAUGH_STYLES.length)
				: (laugh.last + 1 + Math.floor(Math.random() * (LAUGH_STYLES.length - 1))) % LAUGH_STYLES.length;
			laugh.last = next;
			laugh.style = LAUGH_STYLES[next];
			laugh.start = clock;
			laugh.beat = -1;
			laugh.until = clock + laugh.style.dur;
			svg.dataset.laugh = laugh.style.name;
			setFace('grin');
			circles.forEach((c, i) => later(() => { c.v += 0.9; }, i * 110));
		};

		/* ----- Con trỏ ----- */
		const pt = svg.createSVGPoint();
		const track = (e) => {
			const ctm = svg.getScreenCTM();

			if (!ctm) {
				return;
			}

			pt.x = e.clientX;
			pt.y = e.clientY;
			const p = pt.matrixTransform(ctm.inverse());
			const r = svg.getBoundingClientRect();
			const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
			ptr.valid = true;
			ptr.inside = inside;
			ptr.x.t = p.x;
			ptr.y.t = p.y;
			// mắt nhìn theo con trỏ ở bất kỳ đâu trên trang; thân chữ chỉ nghiêng khi con trỏ ở trên logo
			ptr.near.t = 1;
			ptr.hov.t = inside ? 1 : 0;

			// con trỏ đi vào hình tròn nào thì hình tròn đó nảy lên
			CIRCLE_GEO.forEach((g, i) => {
				const inCircle = Math.hypot(p.x - g.cx, p.y - g.cy) <= g.r;

				if (inCircle && !circleBounce[i].inside) {
					bounceCircle(i);
				}

				circleBounce[i].inside = inCircle;
			});
		};
		const release = () => {
			circleBounce.forEach((cb) => { cb.inside = false; });
			ptr.inside = false;
			ptr.hov.t = 0;
			ptr.near.t = 0;
			ptr.x.t = WORD_CX;
			ptr.y.t = WORD_CY;
		};
		const onUp = (e) => { if (e.pointerType === 'touch') later(release, 500); };

		const fire = (list, period, from, to, handler) => {
			const a = from % period;
			const b = to % period;
			list.forEach((ev) => {
				if (a <= b ? ev[0] > a && ev[0] <= b : ev[0] > a || ev[0] <= b) handler(ev);
			});
		};

		const setT = (key, value) => {
			els.current[key]?.forEach((el) => el.setAttribute('transform', value));
		};

		/* ----- Mô phỏng ----- */
		const simulate = (dt) => {
			step(ptr.x, dt);
			step(ptr.y, dt);
			step(ptr.hov, dt);
			step(ptr.near, dt);
			const hov = clamp(ptr.hov.x, 0, 1);
			const near = clamp(ptr.near.x, 0, 1);

			// cười nắc nẻ: miệng há ra khép lại theo nhịp, mắt híp lại
			const laughing = clock < laugh.until;
			laugh.amp.t = laughing ? 1 : 0;
			step(laugh.amp, dt);

			if (laughing) {
				const L = laugh.style;
				const phase = (clock - laugh.start) * L.hz;
				const beat = Math.floor(phase);

				if (beat !== laugh.beat) {
					laugh.beat = beat;
					onLaughBeat(beat);
				}

				const pulse = 0.5 + 0.5 * Math.sin(phase * Math.PI * 2 - Math.PI / 2);
				mouth.sy.t = L.base + L.amp * pulse;
				mouth.sx.t = L.sx + L.sxAmp * pulse;
				mouth.r.t = L.tilt + Math.sin(phase * Math.PI) * L.wobble;
			} else if (laugh.was) {
				setFace('smile');
				later(() => setFace('neutral'), 700);
			}

			laugh.was = laughing;
			const px = ptr.x.x;
			const py = ptr.y.x;
			const nx = clamp((px - WORD_CX) / (VW * 0.5), -1.2, 1.2);
			const ny = clamp((py - WORD_CY) / (VH * 0.5), -1.2, 1.2);

			// các chữ nghiêng về phía con trỏ (mỗi chữ theo vị trí riêng), hơi dịch và dãn theo hướng nhìn
			LETTERS.forEach((id) => {
				const L = letters[id];
				L.lean.t = clamp(((px - cx(id)) / (VW * 0.34)) * 2.6, -3.2, 3.2) * hov;
				L.sh.t = nx * 0.55 * hov;
				L.gr.t = clamp(-ny * 0.03, -0.03, 0.03) * hov;
				['y', 'r', 'sq', 'lean', 'sh', 'gr'].forEach((k) => step(L[k], dt));
				const isUp = L.y.x < -0.1;
				if (L.wasUp && !isUp && L.y.v > 0) L.sq.v += L.y.v * 0.027;
				L.wasUp = isUp;
			});

			// mắt nhìn theo hướng con trỏ (dịch chuyển + nghiêng), chớp dứt khoát; khi cười thì híp lại
			eyes.forEach((e, i) => {
				const id = EYES[i];
				const dx = px - cx(id);
				const dy = py - cy(id);
				const dist = Math.hypot(dx, dy) || 1;
				const k = clamp(dist / (VW * 0.2), 0, 1);
				const ease = k * k * (3 - 2 * k); // con trỏ càng xa tâm mắt, mắt càng nhìn lệch hẳn về hướng đó
				e.ex.t = (dx / dist) * ease * 2.1 * near;
				e.ey.t = (dy / dist) * ease * 1.5 * near;
				e.er.t = clamp(dx / (VW * 0.3), -1, 1) * 17 * near;

				if (e.blinkUntil && clock >= e.blinkUntil) {
					e.blinkUntil = 0;
					e.lid.t = 0;
				}

				if (laughing) {
					// mở mắt một thoáng lúc bật lên, híp chặt suốt tràng cười, mở lại ngay trước khi dứt
					e.blinkUntil = 0;
					// kiểu khúc khích: cứ vài nhịp lại liếc mở mắt một thoáng
					const peek = laugh.style.peek > 0 && Math.floor((clock - laugh.start) * laugh.style.hz) % laugh.style.peek === laugh.style.peek - 1;
					e.lid.t = clock - laugh.start < 0.1 || clock > laugh.until - 0.22 || peek ? 0 : 1;
				}

				e.lid.x += (e.lid.t - e.lid.x) * (1 - Math.exp(-dt * (e.lid.t > e.lid.x ? 110 : 55)));
				['ex', 'ey', 'er'].forEach((k) => step(e[k], dt));
			});

			// miệng: dịch theo con trỏ, hé cười khi con trỏ ở trên logo
			mouth.mx.t = clamp(((px - cx('mouth')) / (VW * 0.4)) * 1.0, -1.1, 1.1) * hov;
			mouth.my.t = clamp(((py - cy('mouth')) / (VH * 0.4)) * 0.6, -0.5, 0.7) * hov;
			['sx', 'sy', 'r', 'mx', 'my'].forEach((k) => step(mouth[k], dt));

			circles.forEach((c) => step(c, dt));
			circleBounce.forEach((cb) => {
				step(cb.y, dt);
				step(cb.sq, dt);
				const up = cb.y.x < -0.1;

				if (cb.wasUp && !up && cb.y.v > 0) {
					cb.sq.v += cb.y.v * 0.03; // chạm đất thì bẹp
				}

				cb.wasUp = up;
			});

			step(bounce.y, dt);
			step(bounce.sq, dt);
			const up = bounce.y.x < -0.1;
			if (bounce.wasUp && !up && bounce.y.v > 0) bounce.sq.v += bounce.y.v * 0.02;
			bounce.wasUp = up;
		};

		const render = () => {
			const hov = clamp(ptr.hov.x, 0, 1);

			// cả khối chữ: nảy lên khi bấm / chạm
			const stretch = clamp(-bounce.y.v * 0.0016, -0.03, 0.06);
			const bsy = 1 + stretch - bounce.sq.x;
			const bsx = 1 - stretch * 0.5 + bounce.sq.x * 0.6;
			// khi cười: ngả người ra sau lắc lư
			const shake = Math.sin(clock * Math.PI * 2 * laugh.style.shakeHz) * laugh.style.shakeDeg * laugh.amp.x;
			const breathe = sleeping ? 0.5 - 0.5 * Math.cos((clock * Math.PI * 2) / 4) : 0; // thở: cả khối phồng lên xẹp xuống
			setT('word', tf(PIVOT.word, 0, bounce.y.x + breathe * 0.8, shake, bsx * (1 - breathe * 0.012), bsy * (1 + breathe * 0.03)));

			const own = {};
			LETTERS.forEach((id) => {
				const L = letters[id];
				const s = clamp(-L.y.v * 0.0018, -0.025, 0.035);
				const sy = 1 + s - L.sq.x + L.gr.x;
				const sx = 1 - s * 0.5 + L.sq.x * 0.6 - L.gr.x * 0.5;
				own[id] = tf(PIVOT[id], L.sh.x, L.y.x, L.r.x + L.lean.x, sx, sy);
				setT(id, own[id]);
			});

			EYES.forEach((id, i) => {
				const e = eyes[i];
				const parent = id === 'eye1' ? 'i' : 'a';
				// mắt đi liền khối với chữ chứa nó, rồi nhìn theo con trỏ quanh chân mắt
				setT(id, `${own[parent]} ${tf(PIVOT[id], e.ex.x, e.ey.x, e.er.x, 1, 1)}`);
				const lid = clamp(e.lid.x, 0, 1);
				const [, y0, , y1] = box(id);
				const total = (y1 - y0) + 1.6;
				const lidH = lid * total;
				const lidEl = els.current[`${id}-lid`];
				const lipEl = els.current[`${id}-lip`];
				lidEl?.forEach((el) => { el.setAttribute('height', f(lidH)); el.setAttribute('visibility', lid > 0.02 ? 'visible' : 'hidden'); });
				lipEl?.forEach((el) => { el.setAttribute('y', f(y0 - 0.8 + lidH - 0.9)); el.setAttribute('visibility', lid > 0.04 && lid < 0.98 ? 'visible' : 'hidden'); });
			});

			const follow = (letters.k1.y.x + letters.z2.y.x) / 2;
			const smileHover = 1 + 0.05 * hov;
			setT('mouth', tf(PIVOT.mouth, mouth.mx.x, follow + mouth.my.x, mouth.r.x, mouth.sx.x * smileHover, mouth.sy.x * (1 + 0.08 * hov)));

			circles.forEach((c, i) => {
				const cb = circleBounce[i];
				const g = CIRCLE_GEO[i];
				const st = clamp(-cb.y.v * 0.0016, -0.05, 0.12);
				const sy = 1 + st - cb.sq.x;
				const sx = 1 - st * 0.6 + cb.sq.x * 0.6;
				// nảy lên → bẹp / dãn quanh đáy → phồng xẹp quanh tâm (nhịp tự có của hình tròn)
				setT(`c${i}`, `translate(0 ${f(cb.y.x)}) ${tf([g.cx, g.cy + g.r], 0, 0, 0, sx, sy)} ${tf([g.cx, g.cy], 0, 0, 0, c.x, c.x)}`);
			});

			const jiggle = Math.sin(clock * 45) * laugh.style.jiggle * laugh.amp.x;
			setT('tagline', `translate(0 ${f(Math.sin((clock * Math.PI * 2 * 5) / LOOP) * 0.35 + jiggle)})`);
		};

		const frame = (now) => {
			if (!last) last = now;
			let remaining = Math.min(0.3, (now - last) / 1000);
			last = now;

			while (remaining > 0.0001) {
				const hStep = Math.min(remaining, 1 / 60);
				const prev = clock;
				clock += hStep;
				if (sleeping) {
					// ngáy nhè nhẹ: miệng hé ra khép lại theo nhịp thở ~4 giây
					const breath = 0.5 - 0.5 * Math.cos((clock * Math.PI * 2) / 4);
					mouth.sy.t = 0.85 + 0.35 * breath;
					mouth.sx.t = 0.9 + 0.08 * breath;
				} else {
					fire(TIMELINE, LOOP, prev, clock, run);
					fire(HOPS, HOP_LOOP, prev, clock, ([, id, power, dir]) => hop(id, power, dir));
				}
				fire(PULSES, PULSE_LOOP, prev, clock, ([, i, scale]) => { circles[i].t = scale; });
				simulate(hStep);
				remaining -= hStep;
			}

			render();
			raf = onScreen && !document.hidden ? requestAnimationFrame(frame) : 0;
		};

		let onScreen = true;
		const start = () => {
			if (!raf) {
				last = 0;
				raf = requestAnimationFrame(frame);
			}
		};
		const sync = () => (onScreen && !document.hidden ? start() : (cancelAnimationFrame(raf), raf = 0));
		const io = typeof IntersectionObserver !== 'undefined'
			? new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); })
			: null;
		io?.observe(svg);
		document.addEventListener('visibilitychange', sync);

		if (interactive) {
			window.addEventListener('pointermove', track, { passive: true });
			window.addEventListener('pointerdown', track, { passive: true });
			window.addEventListener('pointerup', onUp, { passive: true });
			document.documentElement.addEventListener('pointerleave', release);
		}

		start();

		return () => {
			cancelAnimationFrame(raf);
			raf = 0;
			io?.disconnect();
			document.removeEventListener('visibilitychange', sync);
			window.removeEventListener('pointermove', track);
			window.removeEventListener('pointerdown', track);
			window.removeEventListener('pointerup', onUp);
			document.documentElement.removeEventListener('pointerleave', release);
			timers.forEach(clearTimeout);
			pokeRef.current = null;
		};
	}, [interactive, sleeping]);

	const poke = () => pokeRef.current?.();

	const piece = (id, pass) => {
		const p = PIECE[id];

		if (pass === 'outline') {
			return (
				<g key={`${id}-o`} ref={reg(id)}>
					{p.rim.map((d, n) => <path key={n} d={d} fill={C.indigo} stroke={C.indigo} strokeWidth={OUTLINE_W} strokeLinejoin="round" />)}
				</g>
			);
		}

		const [x0, y0, x1, y1] = p.bbox;

		return (
			<g key={`${id}-c`} ref={reg(id)}>
				{p.rim.map((d, n) => <path key={`r${n}`} d={d} fill={C.rim} />)}
				{p.fill.map((d, n) => <path key={`f${n}`} d={d} fill={FILL[id]} />)}
				{EYES.includes(id) ? (
					// mí mắt: khối xanh tím cắt đúng theo hình phần trắng của mắt, trượt từ trên xuống
					<g clipPath={`url(#${uid}-${id})`}>
						<rect ref={reg(`${id}-lid`)} x={x0 - 1} y={y0 - 0.8} width={x1 - x0 + 2} height="0" fill={C.indigo} visibility="hidden" />
						<rect ref={reg(`${id}-lip`)} x={x0 - 1} y={y0 - 0.8} width={x1 - x0 + 2} height="0.9" fill={C.rim} visibility="hidden" />
					</g>
				) : null}
			</g>
		);
	};

	return (
		<svg
			ref={svgRef}
			className={`zzl ${className}`}
			viewBox={`${VX} ${VY} ${VW} ${VH}`}
			role="img"
			aria-label={label}
			onPointerDown={interactive ? poke : undefined}
		>
			<defs>
				{EYES.map((id) => (
					<clipPath key={id} id={`${uid}-${id}`}>
						<path d={PIECE[id].fill[0]} />
					</clipPath>
				))}
			</defs>

			{CIRCLES.map((c, i) => (
				<g key={c.id} ref={reg(`c${i}`)}>
					<path d={c.d} fill={c.fill} />
					{c.id === 'blue' ? <LogoHat {...HAT} /> : null}
				</g>
			))}

			<g ref={reg('word')}>
				<path d={LOGO.backdrop} fill={C.indigo} />
				{PARTS.map((id) => piece(id, 'outline'))}
				{COLOR_ORDER.map((id) => piece(id, 'color'))}
				<g ref={reg('tagline')}>
					<path d={LOGO.tagline.back} fill={C.indigo} />
					<path d={LOGO.tagline.white} fill={C.white} />
				</g>
			</g>
		</svg>
	);
}
