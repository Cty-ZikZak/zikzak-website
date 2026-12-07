import React, { useEffect, useRef } from 'react';
import { SHEEP } from './sheepArt.js';
import '../styles/sheep-jump.css';

const draw = (list) => list.map(([fill, d], i) => <path key={i} fill={fill} d={d} />);

/*
  Đàn cừu nhảy qua hàng rào — chuyển động tính theo vật lý (đơn vị: toạ độ SVG, giây).
  Mỗi chú: đi bộ thong thả (4 chân bước lần lượt) → lấy đà (chuyển sang phi, sải dài) → nhún rồi bật
  → bay theo parabol (trọng lực không đổi, vận tốc ngang không đổi) → tiếp đất nhún xuống → hãm → đi tiếp.
  Dưới đất mở mắt, trên không nhắm mắt cười.
*/
const G = 24000; // trọng lực ≈ 9,8 m/s² (cừu cao ~1 m ≈ 2600 đơn vị)
const FEET_Y = 3314; // mặt đất (đáy móng chân phía gần)
const CX = 1886; // tâm ngang của cừu
const AIR_CY = 1557; // tâm hình cừu nhảy
const AIR_DROP = FEET_Y - 2393; // móng của hình cừu nhảy (đáy 2393) chạm đất khi độ cao = 0
const LIFT = 2400; // độ cao đỉnh
/* Móng hình cừu nhảy nằm trong khoảng x 726–2611, hàng rào 1465–3455, đầu cọc y 1902:
   khi móng còn ở trên hàng rào thì độ cao phải > 1409 (+40 dư). Parabol đối xứng quanh tâm vùng đó. */
const OVER_FROM = 1465 - 2611;
const OVER_TO = 3455 - 726;
const CLEAR = 1409 + 40;
const HALF = (OVER_TO - OVER_FROM) / 2 / Math.sqrt(1 - CLEAR / LIFT);
const TAKEOFF = (OVER_FROM + OVER_TO) / 2 - HALF; // điểm bật nhảy
const LAND = (OVER_FROM + OVER_TO) / 2 + HALF; // điểm tiếp đất
const FLIGHT = Math.sqrt((8 * LIFT) / G); // thời gian bay
const VJ = (LAND - TAKEOFF) / FLIGHT; // vận tốc ngang khi bay (không đổi)
const VY0 = (4 * LIFT) / FLIGHT; // vận tốc bật lên
const VW = 1400; // tốc độ đi bộ (~0,55 m/s)
const ACCEL = 10000; // gia tốc lấy đà (~4 m/s²)
const DECEL = 9000; // gia tốc hãm sau khi tiếp đất
const RUNUP = (VJ - VW) / ACCEL;
const BRAKE = (VJ - VW) / DECEL;
const START = -11200;
const END = 7000;
const CROUCH = 0.12; // nhún trước khi bật
const IMPACT = 0.18; // nhún khi tiếp đất

const RUN_FROM = TAKEOFF - ((VW + VJ) / 2) * RUNUP;
const T1 = (RUN_FROM - START) / VW; // hết đoạn đi bộ
const T2 = T1 + RUNUP; // bật nhảy
const T3 = T2 + FLIGHT; // tiếp đất
const BRAKE_TO = LAND + ((VJ + VW) / 2) * BRAKE;
const T4 = T3 + BRAKE;
const TOTAL = T4 + Math.max(0, END - BRAKE_TO) / VW;
const SLOTS = 4;

/* Dáng đi: mỗi chân xoay quanh hông. Lúc chạm đất (stance) móng lùi về sau đúng bằng quãng thân tiến lên
   nên không trượt: quãng một chu kỳ = 2·L·sin(biên độ) / tỉ lệ chạm đất ≈ 650. Lúc nhấc chân (swing) chân co lại
   rồi vung về trước. Đi bộ: thứ tự sau-gần → trước-gần → sau-xa → trước-xa (lệch 1/4 chu kỳ).
   Phi: hai chân sau gần cùng nhịp, hai chân trước gần cùng nhịp, lệch nửa chu kỳ. */
const CYCLE = 650;
const LEGS = {
	nearHind: { x: 890, y: 2680, walk: 0, run: 0 },
	nearFore: { x: 1715, y: 2690, walk: 0.25, run: 0.5 },
	farHind: { x: 1235, y: 2615, walk: 0.5, run: 0.08 },
	farFore: { x: 2110, y: 2630, walk: 0.75, run: 0.58 },
};
const NECK = { x: 2050, y: 2150 };

// số chu kỳ bước đã đi: tích phân v / sải(v), sải = CYCLE·(v/VW)^0,7 → chạy nhanh thì sải dài và nhịp nhanh vừa phải
const K = VW ** 0.7 / CYCLE;
const cyclesAccel = (v0, v1, a) => (K * Math.abs(v1 ** 1.3 - v0 ** 1.3)) / (1.3 * a);
const C1 = (T1 * VW) / CYCLE;
const C2 = C1 + cyclesAccel(VW, VJ, ACCEL);
const C3 = C2 + cyclesAccel(VJ, VW, DECEL);

function stateAt(t) {
	if (t < T1) return { x: START + VW * t, phase: 'walk', speed: VW, cycles: (t * VW) / CYCLE };
	if (t < T2) {
		const u = t - T1;
		const v = VW + ACCEL * u;
		return { x: RUN_FROM + VW * u + (ACCEL * u * u) / 2, phase: 'run', speed: v, left: T2 - t, cycles: C1 + cyclesAccel(VW, v, ACCEL) };
	}
	if (t < T3) {
		const u = t - T2;
		return { x: TAKEOFF + VJ * u, phase: 'air', y: VY0 * u - (G * u * u) / 2, vy: VY0 - G * u, since: u };
	}
	if (t < T4) {
		const u = t - T3;
		const v = VJ - DECEL * u;
		return { x: LAND + VJ * u - (DECEL * u * u) / 2, phase: 'brake', speed: v, since: u, cycles: C2 + cyclesAccel(VJ, v, DECEL) };
	}
	return { x: BRAKE_TO + VW * (t - T4), phase: 'walk', speed: VW, cycles: C3 + ((t - T4) * VW) / CYCLE };
}

const frac = (v) => v - Math.floor(v);
const smooth = (s) => s * s * (3 - 2 * s);
// lò xo tắt dần cho cú nhún khi tiếp đất
const settle = (u) => Math.exp(-u * 14) * Math.cos(u * 30);
// khoảng cách xuất phát giữa hai chú: ngẫu nhiên vừa phải nhưng luôn đủ xa để không đụng nhau
const gap = (k) => 2.8 + 0.8 * frac(Math.sin(k * 12.9898) * 43758.5453);

// góc (độ, âm = vung về trước) và độ co của một chân ở pha p của chu kỳ
function leg(p, run) {
	const duty = 0.62 - 0.24 * run; // tỉ lệ thời gian móng chạm đất
	const amp = 18 + 16 * run;
	if (p < duty) return { a: amp * ((2 * p) / duty - 1), s: 1 };
	const s = (p - duty) / (1 - duty);
	return { a: amp * (1 - 2 * smooth(s)), s: 1 - (0.2 + 0.08 * run) * Math.sin(Math.PI * s) };
}

function pose(t) {
	const s = stateAt(t);
	if (s.phase === 'air') {
		// thân ngửa lên khi bay lên, chúi xuống khi rơi — theo hướng vận tốc nhưng dịu lại
		const angle = ((-Math.atan2(s.vy, VJ) * 180) / Math.PI) * 0.35;
		const stretch = s.since < 0.12 ? 1 + 0.07 * Math.sin((s.since / 0.12) * Math.PI) : 1;
		return { x: s.x, air: true, y: s.y, angle, sy: stretch, sx: 1 / stretch, shadow: 1 - s.y / (LIFT * 1.6) };
	}
	const run = Math.min(1, Math.max(0, (s.speed - VW) / (VJ - VW))) ** 0.6;
	const c = s.cycles;
	const legs = {};
	Object.entries(LEGS).forEach(([name, l]) => {
		legs[name] = leg(frac(c + l.walk + (l.run - l.walk) * run), run);
	});
	// đi bộ: thân nhấp nhô nhẹ hai lần mỗi chu kỳ; phi: bật lên một lần mỗi chu kỳ
	let y = (1 - run) * 12 * (1 + Math.cos(4 * Math.PI * c)) + run * 110 * Math.max(0, Math.sin(2 * Math.PI * c));
	let angle = (1 - run) * 1.2 * Math.sin(2 * Math.PI * c) + run * (3.5 * Math.sin(2 * Math.PI * c) + 2.5);
	let sy = 1;
	if (s.phase === 'run' && s.left < CROUCH) {
		const k = 1 - s.left / CROUCH; // ép thấp người lấy lực, ngóc đầu rồi bật
		sy = 1 - 0.12 * Math.sin(k * Math.PI * 0.5);
		y *= 1 - k;
		angle = angle * (1 - k) - 4 * k;
		legs.nearHind = { a: 24 * k + legs.nearHind.a * (1 - k), s: 1 };
		legs.farHind = { a: 24 * k + legs.farHind.a * (1 - k), s: 1 };
	}
	if (s.phase === 'brake') {
		if (s.since < IMPACT * 3) sy = 1 - 0.13 * settle(s.since);
		angle += 4 * run * Math.exp(-s.since * 6); // quán tính dồn về trước khi hãm
	}
	const nod = (1 - run) * 1.5 * Math.sin(2 * Math.PI * c + 1) - run * 3 * Math.sin(2 * Math.PI * c);
	return { x: s.x, air: false, y, angle, sy, sx: 1 / Math.sqrt(sy), shadow: 1, legs, nod };
}

const STILL = {
	x: -2900, air: false, y: 0, angle: 0, sx: 1, sy: 1, shadow: 1, nod: 0,
	legs: { nearHind: { a: 0, s: 1 }, nearFore: { a: 0, s: 1 }, farHind: { a: 0, s: 1 }, farFore: { a: 0, s: 1 } },
};

const PARTS = ['farHind', 'farFore', 'body', 'nearHind', 'nearFore', 'head'];

export default function SheepJump({ className = '' }) {
	const svgRef = useRef(null);
	const slots = useRef([]);

	useEffect(() => {
		const svg = svgRef.current;
		const els = slots.current;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const paint = (el, p) => {
			if (!p) {
				el.root.setAttribute('visibility', 'hidden');
				return;
			}
			el.root.setAttribute('visibility', 'visible');
			el.root.setAttribute('transform', `translate(${p.x.toFixed(1)} 0)`);
			el.shadow.setAttribute('transform', `translate(${CX} ${FEET_Y - 30}) scale(${(0.55 + 0.45 * p.shadow).toFixed(3)})`);
			el.shadow.setAttribute('opacity', (0.35 + 0.65 * p.shadow).toFixed(3));
			el.ground.setAttribute('display', p.air ? 'none' : 'inline');
			el.air.setAttribute('display', p.air ? 'inline' : 'none');
			if (p.air) {
				el.air.setAttribute('transform', `translate(0 ${(AIR_DROP - p.y).toFixed(1)}) rotate(${p.angle.toFixed(2)} ${CX} ${AIR_CY}) translate(${CX} ${AIR_CY}) scale(${p.sx.toFixed(3)} ${p.sy.toFixed(3)}) translate(${-CX} ${-AIR_CY})`);
				return;
			}
			el.ground.setAttribute('transform', `translate(0 ${(-p.y).toFixed(1)}) rotate(${p.angle.toFixed(2)} ${CX} ${FEET_Y}) translate(${CX} ${FEET_Y}) scale(${p.sx.toFixed(3)} ${p.sy.toFixed(3)}) translate(${-CX} ${-FEET_Y})`);
			Object.entries(LEGS).forEach(([name, l]) => {
				const { a, s } = p.legs[name];
				el[name].setAttribute('transform', `rotate(${a.toFixed(2)} ${l.x} ${l.y}) translate(0 ${l.y}) scale(1 ${s.toFixed(3)}) translate(0 ${-l.y})`);
			});
			el.head.setAttribute('transform', `rotate(${p.nod.toFixed(2)} ${NECK.x} ${NECK.y})`);
		};
		if (reduced) {
			paint(els[0], STILL);
			els.slice(1).forEach((el) => paint(el, null));
			return undefined;
		}

		// lịch xuất phát: chú k bắt đầu lúc starts[k]
		const starts = [0];
		let clock = T1 * 0.45; // mở trang là đã có cừu đang đi
		let first = 0;
		let raf = 0;
		let last = 0;
		let visible = true;
		const frame = (now) => {
			raf = requestAnimationFrame(frame);
			const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
			last = now;
			if (!visible || document.hidden) return;
			clock += dt;
			while (starts[starts.length - 1] <= clock) starts.push(starts[starts.length - 1] + gap(starts.length));
			while (clock - starts[first] > TOTAL) first += 1;
			els.forEach((el, i) => {
				const t = clock - starts[first + i];
				paint(el, t >= 0 && t <= TOTAL ? pose(t) : null);
			});
		};
		const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; });
		io.observe(svg);
		raf = requestAnimationFrame(frame);
		return () => { cancelAnimationFrame(raf); io.disconnect(); };
	}, []);

	return (
		<svg ref={svgRef} className={`zz-sheep ${className}`} viewBox="-7500 -1250 14420 5250" role="img" aria-label="Những chú cừu lần lượt đi tới rồi nhảy qua hàng rào">
			<defs>
				{PARTS.map((part) => <g key={part} id={`zz-sheep-${part}`}>{draw(SHEEP.walk[part])}</g>)}
				<g id="zz-sheep-happy" transform="translate(3900 0) scale(-1 1)">{draw(SHEEP.air)}</g>
			</defs>
			{Array.from({ length: SLOTS }, (_, i) => (
				<g key={i} visibility="hidden" ref={(root) => {
					if (!root) return;
					const ground = root.children[1];
					const el = { root, shadow: root.children[0], ground, air: root.children[2] };
					PARTS.forEach((part, j) => { el[part] = ground.children[j]; });
					slots.current[i] = el;
				}}>
					<ellipse className="zz-sheep__shadow" rx="1000" ry="90" />
					<g>{PARTS.map((part) => <g key={part}><use href={`#zz-sheep-${part}`} /></g>)}</g>
					<g display="none"><use href="#zz-sheep-happy" /></g>
				</g>
			))}
			<g aria-hidden="true">{draw(SHEEP.fence)}</g>
		</svg>
	);
}
