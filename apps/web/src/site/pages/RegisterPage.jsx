import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import LeadForm from '../components/LeadForm.jsx';
import Reveal from '../components/Reveal.jsx';
import { ZaloIcon } from '../components/icons.jsx';
import ProgramBlock from '../components/ProgramBlocks.jsx';
import '../styles/program.css';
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
					<a className="zz-contact__row" href={`tel:${contact.hotline}`}>
						<i className="zz-chip" style={{ '--c': 'var(--zz-blue)' }}><Phone /></i>
						<span><small>Hotline</small>{contact.hotlineDisplay}</span>
					</a>
					<a className="zz-contact__row" href={contact.zalo} target="_blank" rel="noreferrer">
						<i className="zz-chip" style={{ '--c': 'var(--zz-cyan)' }}><ZaloIcon /></i>
						<span><small>Zalo</small>Nhắn tin tư vấn nhanh</span>
					</a>
					<a className="zz-contact__row" href={`mailto:${contact.email}`}>
						<i className="zz-chip" style={{ '--c': 'var(--zz-indigo)' }}><Mail /></i>
						<span><small>Email</small>{contact.email}</span>
					</a>
					<a className="zz-contact__row" href={contact.mapUrl} target="_blank" rel="noreferrer">
						<i className="zz-chip" style={{ '--c': 'var(--zz-yellow)' }}><MapPin /></i>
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
						src={contact.mapEmbed}
						loading="lazy"
						referrerPolicy="no-referrer-when-downgrade"
						allowFullScreen
					/>
					<span className="zz-map__ripple" aria-hidden="true"><i /><i /><i /></span>
					<div className="zz-map__card">
						<i className="zz-chip" style={{ '--c': 'var(--zz-yellow)' }}><MapPin /></i>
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

const steps = {
	type: 'process',
	eyebrow: 'Dễ thôi',
	title: 'Từ lúc để lại thông tin đến lớp học',
	items: [
		{ title: 'Để lại thông tin', text: 'Điền form hoặc nhắn Zalo cho ZikZak.' },
		{ title: 'ZikZak tư vấn', text: 'Gọi lại tư vấn lộ trình phù hợp độ tuổi và mục tiêu.' },
		{ title: 'Học thử miễn phí', text: 'Học thử 1 buổi trước khi quyết định.' },
		{ title: 'Chọn lớp', text: 'Xếp lớp và bắt đầu hành trình sáng tạo.' },
	],
};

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
			<ProgramBlock block={steps} />
		</SiteLayout>
	);
}
