import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import InfoTicker from '../components/InfoTicker.jsx';
import AnimatedLogo from '../components/AnimatedLogo.jsx';
import Orb from '../components/Orb.jsx';
import MascotOrb from '../components/MascotOrb.jsx';
import Reveal from '../components/Reveal.jsx';
import Pen from '../components/Pen.jsx';
import Band from '../components/Band.jsx';
import ProgramChain from '../components/ProgramChain.jsx';
import CrayonBox from '../components/CrayonBox.jsx';
import SchoolPartners from '../components/SchoolPartners.jsx';
import AgeSection from '../components/AgeSection.jsx';
import ArtWall from '../components/ArtWall.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Faq from '../components/Faq.jsx';
import { ContactBlock } from './RegisterPage.jsx';
import { useTickerItems } from '../lib/news.js';
import { nb } from '../lib/text.js';
import { achievements, brandColors, contact, faqs, mascots, programs } from '../data/site.js';

function Hero() {
	return (
		<section className="zz-hero2">
			<div className="zz-container zz-hero2__grid">
				<Reveal className="zz-hero2__copy">
					<h1 className="zz-h1">
						<span className="zz-h1__big">Ươm mầm</span>{' '}
						<span className="zz-h1__hand">
							<span className="zz-h1__hand-in">
								<span className="zz-h1__hand-text" data-text="sáng tạo">sáng tạo</span>
							</span>
						</span>{' '}
						<span className="zz-h1__sub">cho mọi lứa tuổi</span>
					</h1>
					<p className="zz-lead zz-hero2__lead">
						{nb('ZikZak là nơi ươm mầm và phát triển khả năng mỹ thuật cho học viên ở mọi lứa tuổi — nơi mọi giới hạn được khai phá và sự sáng tạo luôn được tôn vinh.')}
					</p>
					<div className="zz-actions">
						<Link to="/dang-ky" className="zz-btn zz-btn--primary">
							Học thử miễn phí 1 buổi <ArrowRight />
						</Link>
					</div>
				</Reveal>

				<div className="zz-hero2__logo">
					<AnimatedLogo />
				</div>
			</div>
		</section>
	);
}

export default function HomePage() {
	const tickerItems = useTickerItems();

	return (
		<SiteLayout description="ZikZak — trường mỹ thuật các lứa tuổi tại Quận 7, TP.HCM: mỹ thuật thiếu nhi, chuyên sâu, luyện thi đại học, thiết kế đồ hoạ, vẽ kỹ thuật số và workshop.">
			<Hero />
			<InfoTicker items={tickerItems} />

			<AgeSection />

			<section className="zz-section">
				<div className="zz-container">
					<SectionHead
						eyebrow="Chương trình học"
						title={<>Sáu con đường, một hành trình <Pen kind="swoosh" color="var(--zz-green)" className="zz-signature">ZikZak</Pen></>}
						lead="Mỗi chương trình có một người bạn đồng hành — chọn điểm bắt đầu phù hợp với độ tuổi và mục tiêu."
					/>
					<ProgramChain items={programs} />
				</div>
			</section>

			<Band dark className="zz-school-band" style={{ '--band-bg': 'var(--zz-indigo)' }}>
				<div className="zz-container">
					<SectionHead
						eyebrow="Dành cho nhà trường"
						title={<>Hợp đồng giảng dạy ngoại khoá <Pen kind="swoosh" color="var(--zz-cyan)">tại các trường</Pen></>}
						lead="ZikZak đồng hành cùng trường xây dựng chương trình, tổ chức lớp ngoại khoá và hoạt động nghệ thuật cho học sinh tại TP.HCM."
					/>
					<SchoolPartners />
				</div>
			</Band>

			<section className="zz-section">
				<div className="zz-container">
					<SectionHead eyebrow="Vì sao chọn ZikZak" title={<>Giáo dục <Pen kind="circle" color="var(--zz-yellow)">sáng tạo</Pen>, kiến thức <Pen kind="swoosh" color="var(--zz-green)">thực chất</Pen></>} />
					<CrayonBox />
				</div>
			</section>

			<ArtWall />

			<Band dark>
				<div className="zz-container">
					<SectionHead
						eyebrow="Học viên nói gì"
						title={<>Cùng <Pen kind="swoosh" color="var(--zz-yellow)">ZikZak</Pen> chinh phục giảng đường <Pen kind="circle" color="var(--zz-cyan)">Đại Học</Pen></>}
						lead="Những học viên của ZikZak đã đỗ vào các trường đại học danh tiếng."
					/>
					<Testimonials />
				</div>
			</Band>

			<section className="zz-section">
				<div className="zz-container zz-faq-wrap">
					<div>
						<SectionHead align="left" eyebrow="Phụ huynh hay hỏi" title="Câu hỏi thường gặp" lead="Chưa thấy câu trả lời? Gọi hoặc nhắn Zalo cho ZikZak nhé." />
						<MascotOrb src={mascots.craft} color={brandColors.yellow} size={180} float />
					</div>
					<Faq items={faqs} />
				</div>
			</section>

			<section className="zz-section" id="dang-ky">
				<div className="zz-container">
					<ContactBlock />
				</div>
			</section>
		</SiteLayout>
	);
}
