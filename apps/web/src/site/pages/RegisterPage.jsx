import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import LeadForm from '../components/LeadForm.jsx';
import Orb from '../components/Orb.jsx';
import Reveal from '../components/Reveal.jsx';
import { ZaloIcon } from '../components/icons.jsx';
import { contact, interestOptions } from '../data/site.js';

export function ContactBlock({ defaultInterest = '' }) {
	return (
		<div className="zz-contact">
			<div className="zz-contact__info">
				<SectionHead
					align="left"
					eyebrow="Học thử miễn phí 1 buổi"
					title="Bắt đầu hành trình sáng tạo cùng ZikZak"
					lead="Học viên được học thử miễn phí 1 buổi trước khi đăng ký. Để lại thông tin hoặc gọi, nhắn Zalo — ZikZak tư vấn lộ trình và xếp lớp phù hợp với độ tuổi, mục tiêu."
				/>
				<div className="zz-contact__list">
					<a className="zz-contact__row zz-glass" href={`tel:${contact.hotline}`}>
						<Orb color="var(--zz-blue)"><Phone /></Orb>
						<span><small>Hotline</small>{contact.hotlineDisplay}</span>
					</a>
					<a className="zz-contact__row zz-glass" href={contact.zalo} target="_blank" rel="noreferrer">
						<Orb color="var(--zz-cyan)"><ZaloIcon /></Orb>
						<span><small>Zalo</small>Nhắn tin tư vấn nhanh</span>
					</a>
					<a className="zz-contact__row zz-glass" href={`mailto:${contact.email}`}>
						<Orb color="var(--zz-indigo)"><Mail /></Orb>
						<span><small>Email</small>{contact.email}</span>
					</a>
					<a className="zz-contact__row zz-glass" href={contact.mapUrl} target="_blank" rel="noreferrer">
						<Orb color="var(--zz-yellow)"><MapPin /></Orb>
						<span><small>Cơ sở</small>{contact.address}</span>
					</a>
				</div>
			</div>
			<LeadForm defaultInterest={defaultInterest} />
			<Reveal className="zz-map">
				<span className="zz-map__orb zz-map__orb--a" aria-hidden="true" />
				<span className="zz-map__orb zz-map__orb--b" aria-hidden="true" />
				<span className="zz-map__orb zz-map__orb--c" aria-hidden="true" />
				<div className="zz-map__frame">
					<iframe
						title={`Bản đồ ${contact.address}`}
						src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&hl=vi&z=16&output=embed`}
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						allowFullScreen
					/>
					<span className="zz-map__ripple" aria-hidden="true"><i /><i /><i /></span>
					<div className="zz-map__card zz-lg">
						<Orb color="var(--zz-yellow)"><MapPin /></Orb>
						<span>
							<small>ZikZak Art</small>
							<strong>{contact.address}</strong>
						</span>
						<a className="zz-btn zz-btn--primary zz-btn--small" href={contact.mapUrl} target="_blank" rel="noreferrer">Chỉ đường <ArrowRight /></a>
					</div>
				</div>
			</Reveal>
		</div>
	);
}

export default function RegisterPage() {
	const [params] = useSearchParams();
	const requested = params.get('khoa') || '';
	const defaultInterest = interestOptions.includes(requested) ? requested : '';

	return (
		<SiteLayout title="Đăng ký học thử miễn phí" description="Đăng ký học thử miễn phí 1 buổi tại ZikZak — tư vấn lộ trình mỹ thuật cho bé và học viên mọi lứa tuổi.">
			<section className="zz-section zz-section--tight">
				<div className="zz-container">
					<ContactBlock defaultInterest={defaultInterest} />
				</div>
			</section>
		</SiteLayout>
	);
}
