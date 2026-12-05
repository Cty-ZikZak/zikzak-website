import React, { useEffect, useRef, useState } from 'react';
import '../styles/pen.css';

// Nét bút "vẽ ra" quanh chữ khi cuộn tới, như có người cầm bút nhấn mạnh.
//   circle  : khoanh tròn (nét liền, vòng lố qua điểm đầu như tay vẽ)
//   swoosh  : hai vệt gạch chân lệch nhau
//   marker  : bút dạ tô nền chữ
//   zigzag  : gạch zikzak (nét ký tên của thương hiệu)
const PATHS = {
	circle: ['M52 4 C22 2 3 14 4 27 C5 42 38 48 68 45 C92 42 99 28 90 14 C82 5 62 3 36 7'],
	swoosh: ['M2 8 C28 2 64 3 98 7', 'M12 19 C40 13 70 14 90 17'],
};
const VIEW_BOX = { circle: '0 0 100 50', swoosh: '0 0 100 24' };
// Bộ lọc chất liệu dùng chung cho mọi nét bút; đặt MỘT lần trong SiteLayout.
//  zz-crayon: mép rung nhẹ + hạt li ti, chỗ thưa như sáp màu / phấn (khoanh tròn, gạch chân, zikzak)
//  zz-marker: vệt bút dạ có thớ ngang và mép lem
export function PenDefs() {
	return (
		<svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
			<defs>
				<filter id="zz-crayon" x="-5%" y="-40%" width="110%" height="180%" colorInterpolationFilters="sRGB">
					<feTurbulence type="fractalNoise" baseFrequency="0.035 0.08" numOctaves="2" seed="3" result="warp" />
					<feDisplacementMap in="SourceGraphic" in2="warp" scale="3" xChannelSelector="R" yChannelSelector="G" result="rough" />
					<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="8" result="grain" />
					<feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -0.3" result="pits" />
					<feComposite in="rough" in2="pits" operator="in" />
				</filter>
				<filter id="zz-marker" x="-4%" y="-30%" width="108%" height="160%" colorInterpolationFilters="sRGB">
					<feTurbulence type="fractalNoise" baseFrequency="0.03 0.12" numOctaves="2" seed="5" result="warp" />
					<feDisplacementMap in="SourceGraphic" in2="warp" scale="7" xChannelSelector="R" yChannelSelector="G" result="rough" />
					<feTurbulence type="fractalNoise" baseFrequency="0.012 0.7" numOctaves="2" seed="2" result="streak" />
					<feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.6 0 0 0 0.25" result="thread" />
					<feComposite in="rough" in2="thread" operator="in" />
				</filter>
			</defs>
		</svg>
	);
}

// bắt đầu vẽ ngay khi chữ sắp lọt vào khung nhìn (dương = sớm hơn một chút), để bút đã chạy khi chữ hiện ra
const DRAW_THRESHOLD_MARGIN = '0px 0px 6% 0px';

export function useDrawnOnView() {
	const ref = useRef(null);
	const [drawn, setDrawn] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node || typeof IntersectionObserver === 'undefined') {
			setDrawn(true);
			return undefined;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
				setDrawn(true);
				observer.disconnect();
			}
		}, { rootMargin: DRAW_THRESHOLD_MARGIN });
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	return [ref, drawn];
}

export default function Pen({ kind = 'swoosh', color, delay = 60, className: extraClass = '', children }) {
	const [ref, drawn] = useDrawnOnView();
	const paths = PATHS[kind];
	const className = ['zz-pen', `zz-pen--${kind}`, kind === 'zigzag' ? 'zz-scribble' : '', drawn ? 'is-drawn' : '', extraClass].filter(Boolean).join(' ');

	return (
		<span ref={ref} className={className} style={{ '--pc': color, '--sc': color, '--pd': `${delay}ms` }}>
			{children}
			{paths ? (
				<svg className="zz-pen__svg" viewBox={VIEW_BOX[kind]} preserveAspectRatio="none" aria-hidden="true">
					{paths.map((d) => <path key={d} d={d} pathLength="1" />)}
				</svg>
			) : null}
		</span>
	);
}
