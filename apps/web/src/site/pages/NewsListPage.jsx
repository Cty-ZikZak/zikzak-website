import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Pen from '../components/Pen.jsx';
import Reveal from '../components/Reveal.jsx';
import { formatDate, useNews } from '../lib/news.js';
import { srcSetOf } from '../lib/srcset.js';
import '../styles/news.css';

export function NewsCard({ article, featured = false }) {
	return (
		<Link to={`/tin-tuc/${article.slug}`} className={`zz-ncard zz-glass${featured ? ' zz-ncard--featured' : ''}`} style={{ '--c': article.color }}>
			<span className="zz-ncard__img">
				<img sizes={featured ? '(max-width: 760px) 100vw, 640px' : '(max-width: 760px) 110vw, (max-width: 1100px) 54vw, 460px'} srcSet={srcSetOf(featured ? article.cover : article.coverThumb)} src={featured ? article.cover : article.coverThumb} alt="" loading="lazy" decoding="async" />
			</span>
			<span className="zz-ncard__body">
				<span className="zz-ncard__meta">
					<span className="zz-ntag">{article.tag}</span>
					<time>{article.dateLabel || formatDate(article.date)}</time>
				</span>
				<strong className="zz-ncard__title">{article.title}</strong>
				{article.summary ? <span className="zz-ncard__text">{article.summary}</span> : null}
				<span className="zz-ncard__cta">Đọc tiếp <ArrowRight /></span>
			</span>
		</Link>
	);
}

export default function NewsListPage() {
	const { items, ok } = useNews();
	const [first, ...rest] = items;

	return (
		<SiteLayout plain title="Tin tức" description="Tin tức, thành tích và hoạt động mới nhất của học viên và giáo viên ZikZak Art.">
			<section className="zz-section zz-section--tight">
				<div className="zz-container">
					<SectionHead
						as="h1"
						eyebrow="Tin tức"
						title={<>Có gì mới ở <Pen kind="circle" color="var(--zz-yellow)">ZikZak</Pen></>}
						lead="Thành tích học viên, hoạt động lớp học và thông báo mới nhất từ ZikZak Art."
					/>

					{ok === null ? <p className="zz-center zz-lead">Đang tải tin…</p> : null}
					{ok !== null && !items.length ? (
						<p className="zz-center zz-lead">Chưa có bài viết nào. Mời bạn quay lại sau nhé!</p>
					) : null}

					{first ? (
						<Reveal>
							<NewsCard article={first} featured />
						</Reveal>
					) : null}

					{rest.length ? (
						<div className="zz-ngrid">
							{rest.map((article, i) => (
								<Reveal key={article.id} delay={(i % 3) * 80}>
									<NewsCard article={article} />
								</Reveal>
							))}
						</div>
					) : null}
				</div>
			</section>
		</SiteLayout>
	);
}
