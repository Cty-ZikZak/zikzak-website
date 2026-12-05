import React, { useState } from 'react';
import Orb from './Orb.jsx';
import { HATS, HAT_SPOTS } from '../data/xmas.js';

/*
  Nhân vật ZikZak đứng trước một bong bóng kính màu thương hiệu.
  Bong bóng là điểm nối của đường zikzak (data-zz-node).
*/
// Nón Giáng sinh đội trên tóc nhân vật: mỗi nhân vật một kiểu cố định, lắc nhẹ theo nhịp riêng.
function MascotHat({ spot }) {
	const hat = HATS[spot.kind];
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
					'--hf': spot.flip ? -1 : 1,
					'--hd': `${4.2 + (spot.kind % 5) * 0.4}s`,
			}}
		>
			<img className="zz-hat__img" src={hat.src} alt="" decoding="async" />
		</span>
	);
}

// Nhân vật nào trông lớn hơn các bạn khác thì thu nhỏ bằng hệ số này (nón đội theo luôn).
const FIG_SCALE = { 'kid-brush.webp': 0.5, 'sketch.webp': 1.38 };

export default function MascotOrb({ src, color, size = 140, className = '', float = false, delay = 0 }) {
	const [hasImage, setHasImage] = useState(Boolean(src));
	const sizeValue = typeof size === 'number' ? `${size}px` : size;
	const k = src ? FIG_SCALE[src.split('/').pop()] : null;
	const spot = src && !(typeof size === 'number' && size < 80) ? HAT_SPOTS[src.split('/').pop()] : null;

	return (
		<span
			className={['zz-mascot', float ? 'zz-mascot--float' : '', className].filter(Boolean).join(' ')}
			style={{ '--size': sizeValue, '--delay': `${delay}s`, ...(k ? { '--k': k } : null) }}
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
