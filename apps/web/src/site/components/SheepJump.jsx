import React from 'react';
import { SHEEP } from './sheepArt.js';
import '../styles/sheep-jump.css';

const draw = (list) => list.map(([fill, d], i) => <path key={i} fill={fill} d={d} />);
const SHEEP_COUNT = 4;

/* Đàn cừu nhảy qua hàng rào vô tận: mở mắt dưới đất, nhắm mắt cười trên không, mở lại khi tiếp đất */
export default function SheepJump({ className = '' }) {
	return (
		<svg className={`zz-sheep ${className}`} viewBox="-3000 -300 10920 4300" role="img" aria-label="Những chú cừu lần lượt nhảy qua hàng rào">
			<defs>
				<g id="zz-sheep-open">{draw(SHEEP.ground)}</g>
				<g id="zz-sheep-happy" transform="translate(3900 0) scale(-1 1)">{draw(SHEEP.air)}</g>
			</defs>
			{Array.from({ length: SHEEP_COUNT }, (_, i) => (
				<g className="zz-sheep__run" key={i} style={{ animationDelay: `calc(var(--zz-sheep-cycle) / ${SHEEP_COUNT} * ${-i})` }}>
					<g className="zz-sheep__hop" style={{ animationDelay: `calc(var(--zz-sheep-cycle) / ${SHEEP_COUNT} * ${-i})` }}>
						<use className="zz-sheep__open" href="#zz-sheep-open" style={{ animationDelay: `calc(var(--zz-sheep-cycle) / ${SHEEP_COUNT} * ${-i})` }} />
						<g transform="translate(0 590)">
							<use className="zz-sheep__happy" href="#zz-sheep-happy" style={{ animationDelay: `calc(var(--zz-sheep-cycle) / ${SHEEP_COUNT} * ${-i})` }} />
						</g>
					</g>
				</g>
			))}
			<g className="zz-sheep__fence" aria-hidden="true">{draw(SHEEP.fence)}</g>
		</svg>
	);
}
