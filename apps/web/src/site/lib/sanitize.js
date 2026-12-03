/*
  Làm sạch nội dung bài viết (HTML từ trình soạn thảo PocketBase) trước khi hiển thị:
  chỉ giữ các thẻ định dạng thông thường, bỏ script/sự kiện/liên kết nguy hiểm.
*/

const TAGS = new Set([
	'P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'SPAN', 'DIV', 'SUB', 'SUP',
	'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'HR', 'A', 'IMG', 'FIGURE', 'FIGCAPTION',
	'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'IFRAME',
]);
const DROP = new Set(['SCRIPT', 'STYLE', 'OBJECT', 'EMBED', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA', 'SELECT', 'LINK', 'META', 'NOSCRIPT', 'SVG', 'MATH']);
const EMBED_HOSTS = ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'];
const ATTRS = {
	A: ['href', 'title'],
	IMG: ['src', 'alt', 'title', 'width', 'height'],
	IFRAME: ['src', 'title', 'width', 'height'],
	TD: ['colspan', 'rowspan'],
	TH: ['colspan', 'rowspan'],
};

const safeUrl = (value, { mail = false } = {}) => {
	const url = String(value || '').trim();

	if (!url) return '';
	if (url.startsWith('/') || url.startsWith('#')) return url;

	try {
		const parsed = new URL(url);
		const ok = ['http:', 'https:', ...(mail ? ['mailto:', 'tel:'] : [])];
		return ok.includes(parsed.protocol) ? url : '';
	} catch {
		return '';
	}
};

export function sanitizeHtml(html) {
	if (!html || typeof DOMParser === 'undefined') return '';

	const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
	const fresh = new DOMParser().parseFromString('<body></body>', 'text/html');

	const copy = (from, to) => {
		from.childNodes.forEach((child) => {
			if (child.nodeType === 3) {
				to.appendChild(fresh.createTextNode(child.textContent));
				return;
			}

			if (child.nodeType !== 1) return;

			const tag = child.tagName.toUpperCase();

			if (DROP.has(tag)) return;

			if (!TAGS.has(tag)) {
				copy(child, to);
				return;
			}

			const out = fresh.createElement(tag.toLowerCase());
			const align = /text-align:\s*(left|center|right|justify)/i.exec(child.getAttribute('style') || '')?.[1];

			if (align) out.setAttribute('data-align', align.toLowerCase());

			// hàng ảnh nằm cạnh nhau (zz-figrow) — chỉ cho phép đúng tên lớp này
			if (tag === 'DIV' && /\bzz-figrow\b/.test(child.getAttribute('class') || '')) out.setAttribute('class', 'zz-figrow');

			(ATTRS[tag] || []).forEach((name) => {
				const value = child.getAttribute(name);

				if (value === null) return;

				if (name === 'href') {
					const href = safeUrl(value, { mail: true });
					if (href) out.setAttribute('href', href);
				} else if (name === 'src') {
					const src = safeUrl(value);
					if (!src) return;

					if (tag === 'IFRAME') {
						try {
							if (!EMBED_HOSTS.includes(new URL(src).hostname)) return;
						} catch {
							return;
						}
					}

					out.setAttribute('src', src);
				} else {
					out.setAttribute(name, value);
				}
			});

			if (tag === 'IFRAME' && !out.getAttribute('src')) return;

			if (tag === 'A') {
				out.setAttribute('rel', 'noopener noreferrer');
				if (/^https?:/i.test(out.getAttribute('href') || '')) out.setAttribute('target', '_blank');
			}

			if (tag === 'IMG') {
				if (!out.getAttribute('src')) return;
				out.setAttribute('loading', 'lazy');
				out.setAttribute('decoding', 'async');
			}

			if (tag === 'IFRAME') {
				out.setAttribute('allowfullscreen', '');
				out.setAttribute('loading', 'lazy');
				out.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
			}

			copy(child, out);
			to.appendChild(out);
		});
	};

	copy(doc.body, fresh.body);

	return fresh.body.innerHTML;
}

export const textOf = (html) => {
	if (!html || typeof DOMParser === 'undefined') return '';
	return (new DOMParser().parseFromString(html, 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim();
};
