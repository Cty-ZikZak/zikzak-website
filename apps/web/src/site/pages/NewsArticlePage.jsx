import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Link2 } from 'lucide-react';
import SiteLayout from '../components/SiteLayout.jsx';
import Reveal from '../components/Reveal.jsx';
import { NewsCard } from './NewsListPage.jsx';
import { formatDate, useNews } from '../lib/news.js';
import { sanitizeHtml } from '../lib/sanitize.js';
import '../styles/news.css';

function ShareBar({ title }) {
	const [copied, setCopied] = useState(false);
	const url = typeof window === 'undefined' ? '' : window.location.href;

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			window.prompt('Sao chép liên kết:', url);
		}
	};

	return (
		<div className="zz-share" role="group" aria-label="Chia sẻ bài viết">
			<span>Chia sẻ</span>
			<a className="zz-share__btn zz-glass" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
			<a className="zz-share__btn zz-glass" href={`https://zalo.me/share?u=${encodeURIComponent(url)}&t=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer">Zalo</a>
			<button type="button" className="zz-share__btn zz-glass" onClick={copy}>
				{copied ? <Check /> : <Link2 />} {copied ? 'Đã chép' : 'Chép liên kết'}
			</button>
		</div>
	);
}

export default function NewsArticlePage() {
	const { slug } = useParams();
	const { items, ok } = useNews();
	const article = items.find((a) => a.slug === slug);
	const html = useMemo(() => sanitizeHtml(article?.body), [article]);
	const related = items.filter((a) => a.slug !== slug).slice(0, 3);
	const [zoom, setZoom] = useState(null);

	if (!article) {
		return (
			<SiteLayout title="Tin tức">
				<section className="zz-section zz-section--tight">
					<div className="zz-container zz-center">
						<p className="zz-lead">{ok === null ? 'Đang tải bài viết…' : 'Không tìm thấy bài viết này.'}</p>
						{ok !== null ? <Link to="/tin-tuc" className="zz-btn zz-btn--primary zz-mt">Xem tất cả tin tức</Link> : null}
					</div>
				</section>
			</SiteLayout>
		);
	}

	return (
		<SiteLayout title={article.title} description={article.summary}>
			<Helmet>
				<meta property="og:type" content="article" />
				<meta property="og:image" content={article.cover} />
				<meta name="twitter:card" content="summary_large_image" />
			</Helmet>

			<article className="zz-article" style={{ '--c': article.color }}>
				<div className="zz-container zz-article__wrap">
					<Link to="/tin-tuc" className="zz-article__back"><ArrowLeft /> Tất cả tin tức</Link>

					<header className="zz-article__head">
						<span className="zz-ntag">{article.tag}</span>
						<h1 className="zz-article__title">{article.title}</h1>
						{article.summary ? <p className="zz-article__lead">{article.summary}</p> : null}
						<div className="zz-article__meta">
							<span><CalendarDays /> {article.dateLabel || formatDate(article.date)}</span>
							<span><Clock /> {article.minutes} phút đọc</span>
						</div>
					</header>

					<figure className="zz-article__cover">
						<img src={article.cover} alt={article.title} decoding="async" />
					</figure>

					{html ? <div className="zz-prose" dangerouslySetInnerHTML={{ __html: html }} /> : null}

					{article.gallery.length && article.showGallery !== false ? (
						<section className="zz-article__gallery" aria-label="Hình ảnh">
							{article.gallery.map((g, i) => (
								<button key={g.src} type="button" onClick={() => setZoom(g.src)} aria-label={`Xem ảnh ${i + 1}`}>
									<img src={g.thumb} alt="" loading="lazy" decoding="async" />
								</button>
							))}
						</section>
					) : null}

					<ShareBar title={article.title} />

					<aside className="zz-article__cta zz-glass zz-glass--tint">
						<strong>Cho bé học thử miễn phí 1 buổi tại ZikZak</strong>
						<Link to="/dang-ky" className="zz-btn zz-btn--primary">Đăng ký ngay <ArrowRight /></Link>
					</aside>
				</div>

				{related.length ? (
					<div className="zz-container zz-article__related">
						<h2 className="zz-title">Tin khác</h2>
						<div className="zz-ngrid">
							{related.map((a) => (
								<Reveal key={a.id}><NewsCard article={a} /></Reveal>
							))}
						</div>
					</div>
				) : null}
			</article>

			{zoom ? (
				<div className="zz-lightbox" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
					<img src={zoom} alt="" />
				</div>
			) : null}
		</SiteLayout>
	);
}
