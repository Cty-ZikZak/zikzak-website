import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { programById } from '../data/site.js';
import { ratioOf, srcSetOf } from '../lib/srcset.js';

const describe = (art) => {
	const parts = [];

	if (art.student) {
		parts.push(art.age ? `${art.student}, ${art.age} tuổi` : art.student);
	} else if (art.age) {
		parts.push(`${art.age} tuổi`);
	}

	if (art.title) {
		parts.unshift(`“${art.title}”`);
	}

	return parts.join(' · ');
};

export function Lightbox({ items, index, onClose, onMove }) {
	const art = items[index];

	useEffect(() => {
		const onKey = (event) => {
			if (event.key === 'Escape') onClose();
			if (event.key === 'ArrowRight') onMove(1);
			if (event.key === 'ArrowLeft') onMove(-1);
		};
		const { overflow } = document.body.style;

		document.body.style.overflow = 'hidden';
		window.addEventListener('keydown', onKey);

		return () => {
			document.body.style.overflow = overflow;
			window.removeEventListener('keydown', onKey);
		};
	}, [onClose, onMove]);

	if (!art) {
		return null;
	}

	const program = programById[art.program];
	const caption = [describe(art), program?.name].filter(Boolean).join(' — ');

	return (
		<div className="zz-lightbox" role="dialog" aria-modal="true" aria-label="Xem tranh" onClick={onClose}>
			<button type="button" className="zz-lightbox__btn zz-lightbox__prev zz-glass" aria-label="Tranh trước" onClick={(e) => { e.stopPropagation(); onMove(-1); }}>
				<ChevronLeft />
			</button>
			<div className="zz-lightbox__stage" onClick={(e) => e.stopPropagation()}>
				<img className="zz-lightbox__img" src={art.src} alt={caption || 'Tranh của học viên ZikZak'} />
				<p className="zz-lightbox__caption zz-glass">
					{caption || 'Tranh của học viên ZikZak'} · {index + 1}/{items.length}
				</p>
			</div>
			<button type="button" className="zz-lightbox__btn zz-lightbox__next zz-glass" aria-label="Tranh tiếp theo" onClick={(e) => { e.stopPropagation(); onMove(1); }}>
				<ChevronRight />
			</button>
			<button type="button" className="zz-lightbox__btn zz-lightbox__close zz-glass" aria-label="Đóng" onClick={onClose}>
				<X />
			</button>
		</div>
	);
}

export default function ArtworkGrid({ items }) {
	const [openIndex, setOpenIndex] = useState(-1);
	const close = useCallback(() => setOpenIndex(-1), []);
	const move = useCallback((step) => {
		setOpenIndex((i) => (i + step + items.length) % items.length);
	}, [items.length]);
	const gridRef = useRef(null);
	const [cols, setCols] = useState(4);
	const [ratios, setRatios] = useState(() => Object.fromEntries(items.map((art) => [art.id, ratioOf(art.thumb)]).filter(([, r]) => r)));

	// số cột theo bề ngang khung (2 cột trên điện thoại, tối đa 4 cột, mỗi cột tối thiểu 220px)
	useEffect(() => {
		const el = gridRef.current;
		const measure = () => {
			const w = el.clientWidth;
			setCols(w < 640 ? 2 : Math.max(2, Math.min(4, Math.floor((w + 16) / 236))));
		};
		const ro = new ResizeObserver(measure);

		measure();
		ro.observe(el);

		return () => ro.disconnect();
	}, []);

	// đo tỉ lệ thật của từng ảnh để xếp mỗi tranh vào cột đang thấp nhất → các cột luôn cân, không bị rỗng ở giữa
	useEffect(() => {
		let alive = true;

		items.forEach((art) => {
			if (ratioOf(art.thumb)) return; // ảnh trong website: tỉ lệ đã biết sẵn
			const img = new Image();

			img.onload = () => alive && setRatios((r) => (r[art.id] ? r : { ...r, [art.id]: img.naturalHeight / img.naturalWidth }));
			img.src = art.thumb;
		});

		return () => { alive = false; };
	}, [items]);

	const columns = Array.from({ length: cols }, () => []);
	const heights = Array(cols).fill(0);

	items.forEach((art, i) => {
		const c = heights.indexOf(Math.min(...heights));

		columns[c].push({ art, i });
		heights[c] += (ratios[art.id] || 0.75) + 0.3;
	});

	return (
		<>
			<div className="zz-masonry" ref={gridRef} style={{ '--cols': cols }}>
				{columns.map((col, k) => (
					<div className="zz-masonry__col" key={k}>
						{col.map(({ art, i }) => {
							const program = programById[art.program];
							const text = describe(art);

							return (
								<button
									key={art.id}
									type="button"
									className="zz-art zz-glass"
									style={{ '--c': program?.color || 'var(--zz-cyan)' }}
									onClick={() => setOpenIndex(i)}
									aria-label={`Phóng to tranh${text ? ` ${text}` : ''}`}
								>
									<img
										className="zz-art__img"
										sizes="(max-width: 760px) 50vw, 280px"
										srcSet={srcSetOf(art.thumb)}
										src={art.thumb}
										alt={text || 'Tranh của học viên ZikZak'}
										loading="lazy"
										decoding="async"
										style={{ aspectRatio: ratios[art.id] ? `1 / ${ratios[art.id]}` : '4 / 3' }}
									/>
									{text || program ? (
										<span className="zz-art__meta">
											<i aria-hidden="true" />
											<span>{text ? <strong>{text}</strong> : null}{text && program ? ' · ' : ''}{program?.short}</span>
										</span>
									) : null}
								</button>
							);
						})}
					</div>
				))}
			</div>
			{openIndex >= 0 ? <Lightbox items={items} index={openIndex} onClose={close} onMove={move} /> : null}
		</>
	);
}
