import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, X } from 'lucide-react';
import { ZaloIcon } from './icons.jsx';
import { contact } from '../data/site.js';

// Biểu tượng là "viên ngọc" màu đặc nằm giữa vòng kính: luôn nổi rõ trên cả nền sáng lẫn nền tối.
// Zalo: nền xanh Zalo, bong bóng chat trắng có chữ "Zalo" để nhận ra ngay. Gọi: nền xanh lá thương hiệu, ống nghe trắng.
function PhoneGlyph() {
	return (
		<svg viewBox="0 0 48 48" className="zz-quick__icon" aria-hidden="true">
			<defs>
				<linearGradient id="zz-qi-phone" x1="0" y1="0" x2="0.8" y2="1">
					<stop offset="0" stopColor="#3dffa0" />
					<stop offset="1" stopColor="#00b85c" />
				</linearGradient>
			</defs>
			<circle cx="24" cy="24" r="22" fill="url(#zz-qi-phone)" />
			<path
				transform="translate(11.5 11.5) scale(1.05)"
				d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
				fill="#fff"
			/>
		</svg>
	);
}

function ZaloGlyph() {
	return (
		<svg viewBox="0 0 48 48" className="zz-quick__icon" aria-hidden="true">
			<defs>
				<linearGradient id="zz-qi-zalo" x1="0" y1="0" x2="0.8" y2="1">
					<stop offset="0" stopColor="#3fa0ff" />
					<stop offset="1" stopColor="#0068ff" />
				</linearGradient>
			</defs>
			<circle cx="24" cy="24" r="22" fill="url(#zz-qi-zalo)" />
			<path d="M24 10.5c8.3 0 15 5.2 15 11.7S32.300 33.900 24 33.900c-1.500 0-2.900-.2-4.300-.5L12 37.500l1.800-5.900C10.700 29.500 9 26.100 9 22.200 9 15.700 15.700 10.500 24 10.500Z" fill="#fff" />
			<text x="24" y="26.500" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="12.500" letterSpacing="-0.3" fill="#0068ff">Zalo</text>
		</svg>
	);
}

// Nút gọi / Zalo luôn hiển thị: viên kính lỏng trong vắt có biểu tượng nổi khối trên máy tính, thanh dưới cùng trên điện thoại.
export default function QuickContact() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!open) return undefined;
		const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };

		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	return (
		<>
			<div className="zz-quick">
				<a className="zz-quick__btn" href={contact.zalo} target="_blank" rel="noreferrer" aria-label="Nhắn Zalo cho ZikZak">
					<ZaloGlyph />
					<span className="zz-quick__label zz-glass">Nhắn Zalo</span>
				</a>
				<a className="zz-quick__btn" href={`tel:${contact.hotline}`} aria-label={`Gọi ${contact.hotlineDisplay}`}>
					<PhoneGlyph />
					<span className="zz-quick__label zz-glass">{contact.hotlineDisplay}</span>
				</a>
			</div>

			{/* điện thoại: một nút "Liên hệ", bấm thì xổ ra Gọi / Zalo / Học thử */}
			<div className={`zz-mobilebar${open ? ' is-open' : ''}`}>
				{open ? <button type="button" className="zz-mobilebar__scrim" aria-label="Đóng" onClick={() => setOpen(false)} /> : null}
				<div className="zz-mobilebar__menu zz-glass" id="zz-quick-menu" aria-hidden={!open} inert={!open ? '' : undefined}>
					<a href={`tel:${contact.hotline}`} onClick={() => setOpen(false)}><Phone /> Gọi {contact.hotlineDisplay}</a>
					<a href={contact.zalo} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><ZaloIcon /> Nhắn Zalo</a>
					<Link to="/dang-ky" className="zz-btn zz-btn--primary" onClick={() => setOpen(false)}>Học thử miễn phí</Link>
				</div>
				<button
					type="button"
					className="zz-mobilebar__toggle zz-glass"
					aria-expanded={open}
					aria-controls="zz-quick-menu"
					onClick={() => setOpen((v) => !v)}
				>
					{open ? <X /> : <MessageCircle />} {open ? 'Đóng' : 'Liên hệ'}
				</button>
			</div>
		</>
	);
}
