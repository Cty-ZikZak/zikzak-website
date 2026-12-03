import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { ZaloIcon } from './icons.jsx';
import { contact } from '../data/site.js';

// Nút gọi / Zalo luôn hiển thị: bong bóng nổi trên máy tính, thanh dưới cùng trên điện thoại.
// Biểu tượng nổi khối: tô gradient màu thương hiệu, viền đậm, ánh sáng mép trên và bóng đổ (bộ lọc .zz-quick__icon trong CSS)
function PhoneGlyph() {
	return (
		<svg viewBox="0 0 24 24" className="zz-quick__icon" aria-hidden="true">
			<defs>
				<linearGradient id="zz-qi-phone" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#4d8dff" />
					<stop offset="1" stopColor="#1a00c8" />
				</linearGradient>
			</defs>
			<path
				d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
				fill="url(#zz-qi-phone)"
				stroke="#1a00c8"
				strokeWidth="1.2"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

function ZaloGlyph() {
	return (
		<svg viewBox="0 0 24 24" className="zz-quick__icon" aria-hidden="true">
			<defs>
				<linearGradient id="zz-qi-zalo" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor="#7df3ff" />
					<stop offset="1" stopColor="#0a5cf5" />
				</linearGradient>
			</defs>
			<path
				d="M12 3c5 0 9 3.4 9 7.6s-4 7.6-9 7.6c-.9 0-1.8-.1-2.6-.3L5 20l1-3.6C4.2 15 3 12.9 3 10.6 3 6.4 7 3 12 3Z"
				fill="url(#zz-qi-zalo)"
				stroke="#0a5cf5"
				strokeWidth="1.2"
				strokeLinejoin="round"
			/>
			<path d="M8.5 8.5h4l-4 5h4M15 8.5v5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

// Nút gọi / Zalo luôn hiển thị: viên kính lỏng trong vắt có biểu tượng nổi khối trên máy tính, thanh dưới cùng trên điện thoại.
export default function QuickContact() {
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

			<div className="zz-mobilebar zz-glass">
				<a href={`tel:${contact.hotline}`}><Phone /> Gọi</a>
				<a href={contact.zalo} target="_blank" rel="noreferrer"><ZaloIcon /> Zalo</a>
				<Link to="/dang-ky" className="zz-btn zz-btn--primary">Học thử</Link>
			</div>
		</>
	);
}
