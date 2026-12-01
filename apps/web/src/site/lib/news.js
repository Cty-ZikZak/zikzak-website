import { useEffect, useState } from 'react';
import pocketbaseClient from '@/lib/pocketbaseClient';
import { announcements, brandColors } from '../data/site.js';
import { newsPosts } from '../data/newsPosts.js';
import { textOf } from './sanitize.js';

/*
  Tin tức do quản trị viên soạn trong PocketBase (bảng "news").
  - Trang tin: /tin-tuc và /tin-tuc/<slug>
  - Bài được tích "in_ticker" tự hiện lên dải thông tin ở trang chủ, đứng trước các thông tin cố định.
  Nếu chưa kết nối được PocketBase, dải thông tin dùng danh sách cố định trong data/site.js.
*/

const COLLECTION = 'news';
const MAX_IN_TICKER = 8;
let cache = null;

const toArticle = (record) => {
	const gallery = (Array.isArray(record.gallery) ? record.gallery : [record.gallery]).filter(Boolean);
	const bodyText = textOf(record.body);

	return {
		id: record.id,
		slug: record.slug,
		title: record.title,
		tag: record.tag || 'Tin tức',
		summary: record.summary || bodyText.slice(0, 180),
		cover: pocketbaseClient.files.getURL(record, record.cover, { thumb: '1200x0' }),
		coverThumb: pocketbaseClient.files.getURL(record, record.cover, { thumb: '600x0' }),
		gallery: gallery.map((file) => ({
			src: pocketbaseClient.files.getURL(record, file, { thumb: '1200x0' }),
			thumb: pocketbaseClient.files.getURL(record, file, { thumb: '600x0' }),
		})),
		body: record.body || '',
		color: record.color || brandColors.blue,
		inTicker: Boolean(record.in_ticker),
		date: record.published_at || record.created,
		minutes: Math.max(1, Math.round(bodyText.split(/\s+/).filter(Boolean).length / 200)),
	};
};

// Bài lưu trong website (data/newsPosts.js): luôn có, không cần PocketBase.
const staticArticles = newsPosts.map((post) => ({
	...post,
	coverThumb: post.cover,
	gallery: post.gallery.map((src) => ({ src, thumb: src })),
	minutes: Math.max(1, Math.round(textOf(post.body).split(/\s+/).filter(Boolean).length / 200)),
}));

const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date));

// Gộp bài trong website với bài từ PocketBase (trùng slug thì ưu tiên bài PocketBase), mới nhất trước.
const merge = (live) => {
	const slugs = new Set(live.map((a) => a.slug));
	return [...live, ...staticArticles.filter((a) => !slugs.has(a.slug))].sort(byDateDesc);
};

export async function loadNews() {
	if (cache) {
		return cache;
	}

	try {
		const records = await pocketbaseClient.collection(COLLECTION).getFullList({
			sort: '-published_at,-created',
			requestKey: null,
			signal: AbortSignal.timeout ? AbortSignal.timeout(6000) : undefined,
		});

		cache = { items: merge(records.map(toArticle)), ok: true };
	} catch {
		cache = { items: merge([]), ok: true };
	}

	return cache;
}

export function useNews() {
	const [state, setState] = useState(() => cache || { items: merge([]), ok: null });

	useEffect(() => {
		let isActive = true;

		loadNews().then((result) => {
			if (isActive) {
				setState(result);
			}
		});

		return () => {
			isActive = false;
		};
	}, []);

	return state;
}

// Một bài → một ô trên dải thông tin (3 ảnh xếp chồng: ảnh bìa ở giữa, hai bên là ảnh trong bài nếu có).
const toTickerItem = (article) => {
	const side = article.gallery.map((g) => g.thumb);
	const left = side[0] || article.coverThumb;
	const right = side[1] || side[0] || article.coverThumb;

	return {
		id: `news-${article.id}`,
		tag: article.tag,
		title: article.title,
		text: article.summary,
		summary: article.summary,
		href: `/tin-tuc/${article.slug}`,
		image: article.cover,
		images: [left, article.coverThumb, right],
		color: article.color,
	};
};

// Danh sách cho dải thông tin: bài tin mới trước, thông tin cố định sau.
export function useTickerItems() {
	const { items } = useNews();
	const live = items.filter((a) => a.inTicker).slice(0, MAX_IN_TICKER);
	const [merged, setMerged] = useState(announcements);

	const key = live.map((a) => a.id).join('|');

	useEffect(() => {
		setMerged(live.length ? [...live.map(toTickerItem), ...announcements] : announcements);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [key]);

	return merged;
}

export const formatDate = (value) => {
	if (!value) return '';
	const date = new Date(String(value).replace(' ', 'T'));
	return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};
