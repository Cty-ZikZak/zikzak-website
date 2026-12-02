import React from 'react';
import Orb from './Orb.jsx';

/*
  Dải màu của một phần trang, mép trên/dưới cắt răng cưa zikzak.
  color: màu thương hiệu; dark: nền xanh tím đậm như banner ZikZak.
*/
// Răng cưa zikzak vẽ bằng thẻ SVG thật (một đường gấp khúc dài 100 răng, co theo chiều cao --edge) — hiện đúng trên mọi trình duyệt, kể cả Safari/iPhone.
const TEETH = `M0 18${Array.from({ length: 100 }, (_, i) => ` L${i * 36 + 18} 0 L${i * 36 + 36} 18`).join('')} Z`;

function Teeth({ position }) {
	return (
		<svg className={`zz-band__teeth zz-band__teeth--${position}`} viewBox="0 0 3600 18" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
			<path d={TEETH} />
		</svg>
	);
}

export default function Band({ color = 'var(--zz-yellow)', dark = false, decor = false, id, className = '', style, children, ...rest }) {
	return (
		<section
			id={id}
			className={['zz-band', dark ? 'zz-band--dark' : '', className].filter(Boolean).join(' ')}
			style={{ '--band': color, ...style }}
			{...rest}
		>
			<Teeth position="top" />
			<Teeth position="bottom" />
			{decor ? (
				<span className="zz-band__decor" aria-hidden="true">
					<Orb size="clamp(160px, 26vw, 360px)" color="var(--zz-yellow)" style={{ position: 'absolute', left: '-6%', top: '-18%' }} />
					<Orb size="clamp(110px, 16vw, 220px)" color="var(--zz-cyan)" style={{ position: 'absolute', right: '8%', top: '-10%' }} />
					<Orb size="clamp(140px, 20vw, 280px)" color="var(--zz-green)" style={{ position: 'absolute', right: '-5%', bottom: '-14%' }} />
				</span>
			) : null}
			<div className="zz-band__inner">{children}</div>
		</section>
	);
}
