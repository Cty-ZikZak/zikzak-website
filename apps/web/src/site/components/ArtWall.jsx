import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Band from './Band.jsx';
import Reveal from './Reveal.jsx';
import { useArtworks } from '../lib/artworks.js';
import { srcSetOf } from '../lib/srcset.js';
import '../styles/art-wall.css';

// "Tường tranh xưởng vẽ": tranh học viên ghim lệch nhau như trên tường xưởng.
// Cứ vài giây một bức bị lột ra và bay đi, một bức mới bay vào rồi được dán lại bằng băng dính.
const PIN_COUNT = 6;
const SWAP_MS = 3400;
const PRELOAD_TIMEOUT_MS = 2500;
// thứ tự đổi các vị trí: xen kẽ trái - phải, trên - dưới để không dồn vào một góc
const SWAP_ORDER = [2, 5, 0, 3, 1, 4];

// cỡ hiển thị của tranh (để trình duyệt chọn bản ảnh vừa đủ nét); tải trước cũng theo đúng cỡ này để dùng lại được
const SIZES = '(max-width: 760px) 50vw, (max-width: 1100px) 40vw, 600px';

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function preload(src) {
	return new Promise((resolve) => {
		const img = new Image();
		const done = () => resolve();

		img.onload = done;
		img.onerror = done;
		img.sizes = SIZES;
		img.srcset = srcSetOf(src) || '';
		img.src = src;
		setTimeout(done, PRELOAD_TIMEOUT_MS);
	});
}

// Trả về [gắn vào phần tử, đang nằm trong màn hình hay không]. Dùng "ref dạng hàm" vì khối tường chỉ có mặt sau khi tranh nạp xong.
function useInView() {
	const [node, setNode] = useState(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		if (!node || typeof IntersectionObserver === 'undefined') return undefined;
		const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));

		observer.observe(node);
		return () => observer.disconnect();
	}, [node]);

	return [setNode, inView];
}

// Mỗi vị trí giữ danh sách "lớp" tranh: lớp cũ đang bay đi (leaving) và lớp mới đang bay vào (fresh).
const withSlot = (slots, index, update) => slots.map((slot, i) => (i === index ? update(slot) : slot));
const swapIn = (slots, index, layer) => withSlot(slots, index, (slot) => ({ layers: [...slot.layers.map((l) => ({ ...l, leaving: true })), layer] }));
const removeLayer = (slots, index, key) => withSlot(slots, index, (slot) => ({ layers: slot.layers.filter((l) => l.key !== key) }));

export default function ArtWall() {
	const { items } = useArtworks();
	const pool = useMemo(() => [...items].sort((a, b) => Number(b.featured) - Number(a.featured)), [items]);
	const [slots, setSlots] = useState([]);
	const layerSeq = useRef(0);
	const cursor = useRef(PIN_COUNT);
	const tick = useRef(0);
	const [wallRef, inView] = useInView();

	const makeLayer = useCallback((art, fresh) => {
		layerSeq.current += 1;
		return { key: `${art.id}-${layerSeq.current}`, art, fresh, leaving: false };
	}, []);

	useEffect(() => {
		cursor.current = PIN_COUNT;
		setSlots(pool.slice(0, PIN_COUNT).map((art) => ({ layers: [makeLayer(art, false)] })));
	}, [pool, makeLayer]);

	useEffect(() => {
		if (!inView || pool.length <= PIN_COUNT || prefersReducedMotion()) return undefined;
		let cancelled = false;

		const timer = setInterval(() => {
			const next = pool[cursor.current % pool.length];
			const slotIndex = SWAP_ORDER[tick.current % SWAP_ORDER.length];

			cursor.current += 1;
			tick.current += 1;
			preload(next.thumb || next.src).then(() => {
				if (!cancelled) setSlots((current) => swapIn(current, slotIndex, makeLayer(next, true)));
			});
		}, SWAP_MS);

		return () => {
			cancelled = true;
			clearInterval(timer);
		};
	}, [inView, pool, makeLayer]);

	if (slots.length === 0) return null;

	return (
		<Band color="var(--zz-yellow)" className="zz-band--solid zz-wall">
			<div ref={wallRef} className="zz-wall__inner">
				<h2 className="zz-wall__title">
					<span>Góc trưng bày</span>
					<small>của học viên ZikZak</small>
				</h2>

				<ul className="zz-wall__grid">
					{slots.map((slot, slotIndex) => (
						<Reveal as="li" key={slotIndex} delay={slotIndex * 70} className="zz-wall__cell" style={{ '--dir': slotIndex % 2 ? -1 : 1 }}>
							{slot.layers.map((layer) => (
								<Link
									key={layer.key}
									to="/trien-lam"
									className={['zz-pin', layer.fresh ? 'is-entering' : '', layer.leaving ? 'is-leaving' : ''].filter(Boolean).join(' ')}
									aria-label="Xem tranh học viên"
									aria-hidden={layer.leaving ? 'true' : undefined}
									tabIndex={layer.leaving ? -1 : undefined}
									onAnimationEnd={layer.leaving ? (e) => {
										if (e.animationName === 'zz-pin-peel') setSlots((current) => removeLayer(current, slotIndex, layer.key));
									} : undefined}
								>
									<img sizes={SIZES} srcSet={srcSetOf(layer.art.thumb || layer.art.src)} src={layer.art.thumb || layer.art.src} alt="Tranh của học viên ZikZak" loading="lazy" decoding="async" />
								</Link>
							))}
						</Reveal>
					))}
				</ul>

				<div className="zz-wall__cta">
					<Link to="/trien-lam" className="zz-btn zz-btn--primary">
						Xem tất cả tranh <ArrowRight />
					</Link>
				</div>
			</div>
		</Band>
	);
}
