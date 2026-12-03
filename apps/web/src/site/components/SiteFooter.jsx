import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, TikTokIcon, ZaloIcon } from './icons.jsx';
import AnimatedLogo from './AnimatedLogo.jsx';
import { contact, programs } from '../data/site.js';

export default function SiteFooter() {
	return (
		<footer className="zz-footer">
			<div className="zz-container">
				<div className="zz-footer__panel zz-glass">
					<div className="zz-footer__brand">
						<div className="zz-footer__logo-anim">
							<AnimatedLogo />
						</div>
						<div className="zz-socials">
							<a className="zz-chip" href={contact.facebook} target="_blank" rel="noreferrer" style={{ '--c': 'var(--zz-blue)' }} aria-label="Facebook ZikZak">
								<FacebookIcon />
							</a>
							<a className="zz-chip" href={contact.tiktok} target="_blank" rel="noreferrer" style={{ '--c': 'var(--zz-indigo)' }} aria-label="TikTok ZikZak">
								<TikTokIcon />
							</a>
							<a className="zz-chip" href={contact.zalo} target="_blank" rel="noreferrer" style={{ '--c': 'var(--zz-cyan)' }} aria-label="Zalo ZikZak">
								<ZaloIcon />
							</a>
						</div>
					</div>

					<div>
						<h4>Chương trình</h4>
						<ul>
							{programs.map((program) => (
								<li key={program.id}><Link to={program.href}>{program.name}</Link></li>
							))}
							<li><Link to="/trien-lam">Tranh học viên</Link></li>
							<li><Link to="/tin-tuc">Tin tức</Link></li>
						</ul>
					</div>

					<div>
						<h4>Liên hệ</h4>
						<ul>
							<li><a href={`tel:${contact.hotline}`}>Hotline: <strong>{contact.hotlineDisplay}</strong></a></li>
							<li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
							<li><a href={contact.mapUrl} target="_blank" rel="noreferrer">{contact.address}</a></li>
							<li><Link to="/hop-dong-lien-ket-giang-day">Liên kết giảng dạy cho trường học</Link></li>
						</ul>
					</div>
				</div>

				<div className="zz-footer__bottom">
					<span>© {contact.company}</span>
					<span>Shine your way · Slay your mind</span>
				</div>
			</div>
		</footer>
	);
}
