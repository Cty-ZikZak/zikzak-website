import React, { useEffect, useRef } from 'react';
import { SHEEP } from './sheepArt.js';
import '../styles/sheep-jump.css';

const draw = (list) => list.map(([fill, d], i) => <path key={i} fill={fill} d={d} />);

/*
  Đàn cừu nhảy qua hàng rào — chuyển động tính theo vật lý (đơn vị: toạ độ SVG, giây).
  Mỗi chú: đi bộ → lấy đà (tăng tốc, nhún thấp) → bật nhảy theo đường parabol (trọng lực không đổi,
  vận tốc ngang không đổi trên không) → tiếp đất nhún xuống → giảm tốc → đi bộ tiếp.
  Dưới đất mở mắt, trên không nhắm mắt cười. Nhịp nhún khi đi gắn với quãng đường nên chân không "trượt".
*/
const G = 24000; // trọng lực ≈ 9,8 m/s² (cừu cao ~1 m ≈ 2600 đơn vị)
const FEET_Y = 3311; // mặt đất (đáy móng của hình cừu đứng)
const CX = 1886; // tâm ngang của hình cừu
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
const VW = 1500; // tốc độ đi bộ (~0,6 m/s)
const ACCEL = 10000; // gia tốc lấy đà (~4 m/s²)
const DECEL = 8000; // gia tốc hãm sau khi tiếp đất
const RUNUP = (VJ - VW) / ACCEL;
const BRAKE = (VJ - VW) / DECEL;
const START = -6400;
const END = 7500;
const STRIDE = 760; // một bước khi đi bộ; chạy thì sải dài hơn (tỉ lệ tốc độ^0,7)
const CROUCH = 0.14; // nhún trước khi bật
const IMPACT = 0.18; // nhún khi tiếp đất

const RUN_FROM = TAKEOFF - ((VW + VJ) / 2) * RUNUP;
const T1 = (RUN_FROM - START) / VW; // hết đoạn đi bộ đầu
const T2 = T1 + RUNUP; // bật nhảy
const T3 = T2 + FLIGHT; // tiếp đất
const BRAKE_TO = LAND + ((VJ + VW) / 2) * BRAKE;
const T4 = T3 + BRAKE;
const TOTAL = T4 + (END - BRAKE_TO) / VW;
const SLOTS = 4;

// số bước chân đã đi: tích phân v / sải(v), sải = STRIDE·(v/VW)^0,7 → nhịp chân nhanh dần nhưng không giật
const K = VW ** 0.7 / STRIDE;
const stepsAccel = (v0, v1, a) => (K * Math.abs(v1 ** 1.3 - v0 ** 1.3)) / (1.3 * a);
const S1 = (T1 * VW) / STRIDE;
const S2 = S1 + stepsAccel(VW, VJ, ACCEL);
const S3 = S2 + stepsAccel(VJ, VW, DECEL);

// vị trí ngang theo thời gian (chuyển động biến đổi đều khi lấy đà và khi hãm)
function stateAt(t) {
	if (t < T1) return { x: START + VW * t, phase: 'walk', speed: VW, steps: (t * VW) / STRIDE };
	if (t < T2) {
		const u = t - T1;
		const v = VW + ACCEL * u;
		return { x: RUN_FROM + VW * u + (ACCEL * u * u) / 2, phase: 'run', speed: v, left: T2 - t, steps: S1 + stepsAccel(VW, v, ACCEL) };
	}
	if (t < T3) {
		const u = t - T2;
		return { x: TAKEOFF + VJ * u, phase: 'air', y: VY0 * u - (G * u * u) / 2, vy: VY0 - G * u, since: u, steps: S2 };
	}
	if (t < T4) {
		const u = t - T3;
		const v = VJ - DECEL * u;
		return { x: LAND + VJ * u - (DECEL * u * u) / 2, phase: 'brake', speed: v, since: u, steps: S2 + stepsAccel(VJ, v, DECEL) };
	}
	return { x: BRAKE_TO + VW * (t - T4), phase: 'walk', speed: VW, steps: S3 + ((t - T4) * VW) / STRIDE };
}

// lò xo tắt dần cho cú nhún khi tiếp đất
const settle = (u) => Math.exp(-u * 14) * Math.cos(u * 30);

// chú cừu thứ k xuất phát lúc nào: cách nhau ngẫu nhiên vừa phải (cố định theo k để vòng lặp ổn định)
const frac = (v) => v - Math.floor(v);
const gap = (k) => 2.1 + 0.7 * frac(Math.sin(k * 12.9898) * 43758.5453);

function pose(t) {
	const s = stateAt(t);
	const step = s.steps * Math.PI;
	if (s.phase === 'air') {
		// thân ngửa lên khi bay lên, chúi xuống khi rơi — theo hướng vận tốc nhưng dịu lại
		const angle = (-Math.atan2(s.vy, VJ) * 180) / Math.PI * 0.35;
		const stretch = s.since < 0.12 ? 1 + 0.07 * Math.sin((s.since / 0.12) * Math.PI) : 1;
		return { x: s.x, air: true, y: s.y, angle, sy: stretch, sx: 1 / stretch, shadow: 1 - s.y / (LIFT * 1.6) };
	}
	let bob = Math.abs(Math.sin(step));
	let amp = 55;
	let rock = Math.sin(step) * 1.6;
	let sy = 1;
	if (s.phase === 'run') {
		const k = (s.speed - VW) / (VJ - VW);
		amp = 55 + 95 * k; // phi nhanh thì nảy cao hơn
		rock = Math.sin(step) * (1.6 + 2 * k) + 3 * k; // chúi về trước khi lấy đà
		if (s.left < CROUCH) {
			const c = 1 - s.left / CROUCH; // ép thấp người lấy lực rồi bật
			sy = 1 - 0.12 * Math.sin(c * Math.PI * 0.5);
			bob *= 1 - c;
			rock = rock * (1 - c) - 4 * c; // ngóc đầu chuẩn bị bật
		}
	}
	if (s.phase === 'brake') {
		const k = (s.speed - VW) / (VJ - VW);
		amp = 55 + 95 * k;
		if (s.since < IMPACT * 3) sy = 1 - 0.13 * settle(s.since);
		rock = Math.sin(step) * 1.6 + 4 * k * Math.exp(-s.since * 6); // quán tính dồn về trước khi hãm
	}
	return { x: s.x, air: false, y: bob * amp * sy, angle: rock, sy, sx: 1 / Math.sqrt(sy), shadow: 1 };
}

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
			el.shadow.setAttribute('transform', `translate(${CX} ${FEET_Y - 20}) scale(${(0.55 + 0.45 * p.shadow).toFixed(3)})`);
			el.shadow.setAttribute('opacity', (0.35 + 0.65 * p.shadow).toFixed(3));
			el.ground.setAttribute('display', p.air ? 'none' : 'inline');
			el.air.setAttribute('display', p.air ? 'inline' : 'none');
			if (p.air) {
				el.air.setAttribute('transform', `translate(0 ${(AIR_DROP - p.y).toFixed(1)}) rotate(${p.angle.toFixed(2)} ${CX} ${AIR_CY}) translate(${CX} ${AIR_CY}) scale(${p.sx.toFixed(3)} ${p.sy.toFixed(3)}) translate(${-CX} ${-AIR_CY})`);
			} else {
				el.ground.setAttribute('transform', `translate(0 ${(-p.y).toFixed(1)}) rotate(${p.angle.toFixed(2)} ${CX} ${FEET_Y}) translate(${CX} ${FEET_Y}) scale(${p.sx.toFixed(3)} ${p.sy.toFixed(3)}) translate(${-CX} ${-FEET_Y})`);
			}
		};
		if (reduced) {
			paint(els[0], { x: -2600, air: false, y: 0, angle: 0, sx: 1, sy: 1, shadow: 1 });
			els.slice(1).forEach((el) => paint(el, null));
			return undefined;
		}

		// lịch xuất phát: chú k bắt đầu lúc starts[k]
		const starts = [0];
		let clock = TOTAL * 0.55; // mở trang là đã có cừu đang chạy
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
				const k = first + i;
				const t = clock - starts[k];
				paint(el, t >= 0 && t <= TOTAL ? pose(t) : null);
			});
		};
		const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; });
		io.observe(svg);
		raf = requestAnimationFrame(frame);
		return () => { cancelAnimationFrame(raf); io.disconnect(); };
	}, []);

	return (
		<svg ref={svgRef} className={`zz-sheep ${className}`} viewBox="-3000 -1250 10920 5250" role="img" aria-label="Những chú cừu lần lượt nhảy qua hàng rào">
			<defs>
				<g id="zz-sheep-open">{draw(SHEEP.ground)}</g>
				<g id="zz-sheep-happy" transform="translate(3900 0) scale(-1 1)">{draw(SHEEP.air)}</g>
			</defs>
			{Array.from({ length: SLOTS }, (_, i) => (
				<g key={i} visibility="hidden" ref={(root) => {
					if (!root) return;
					slots.current[i] = { root, shadow: root.children[0], ground: root.children[1], air: root.children[2] };
				}}>
					<ellipse className="zz-sheep__shadow" rx="1050" ry="95" />
					<g><use href="#zz-sheep-open" /></g>
					<g display="none"><use href="#zz-sheep-happy" /></g>
				</g>
			))}
			<g aria-hidden="true">{draw(SHEEP.fence)}</g>
		</svg>
	);
}
