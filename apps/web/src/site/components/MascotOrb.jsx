import React, { useState } from 'react';
import Orb from './Orb.jsx';
import { HATS, HAT_SPOTS, useHatCycle } from '../data/xmas.js';

/*
  Nhân vật ZikZak đứng trước một bong bóng kính màu thương hiệu.
  Bong bóng là điểm nối của đường zikzak (data-zz-node).
*/
// Nón Giáng sinh đội trên đầu nhân vật; cứ vài giây lại nhảy xuống một kiểu nón khác.
function MascotHat({ spot }) {
	const idx = useHatCycle();
	const hat = HATS[idx];
	return (
		<span
			className="zz-hat"
			style={{
				'--hx': spot.x,
				'--hy': spot.y,
				'--hw': spot.w / hat.band,
				'--ax': hat.ax,
				'--ay': hat.ay,
				'--hr': `${spot.r}deg`,
			}}
		>
			<img key={idx} className="zz-hat__img" src={hat.src} alt="" decoding="async" />
		</span>
	);
}

export default function MascotOrb({ src, color, size = 140, className = '', float = false, delay = 0 }) {
	const [hasImage, setHasImage] = useState(Boolean(src));
	const sizeValue = typeof size === 'number' ? `${size}px` : size;
	const spot = src && !(typeof size === 'number' && size < 80) ? HAT_SPOTS[src.split('/').pop()] : null;

	return (
		<span
			className={['zz-mascot', float ? 'zz-mascot--float' : '', className].filter(Boolean).join(' ')}
			style={{ '--size': sizeValue, '--delay': `${delay}s` }}
		>
			<Orb color={color} data-zz-node="" />
			{hasImage ? (
				<span className="zz-mascot__fig">
					<img
						className="zz-mascot__img"
						src={src}
						alt=""
						loading="lazy"
						decoding="async"
						onError={() => setHasImage(false)}
					/>
					{spot ? <MascotHat spot={spot} /> : null}
				</span>
			) : null}
		</span>
	);
}
