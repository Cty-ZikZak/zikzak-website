#!/usr/bin/env node
/*
  Tạo sẵn một trang HTML cho mỗi bài tin tức (và trang /tin-tuc) sau khi build.
  Zalo / Facebook / Google chỉ đọc phần đầu của trang HTML, không chạy chương trình của website,
  nên cần có sẵn tiêu đề, tóm tắt và ảnh riêng của từng bài để hiện khi chia sẻ link.
  Trang vẫn chạy bình thường như các trang khác (cùng một bộ mã).

  Được vite.config.js gọi tự động sau mỗi lần build; cũng có thể chạy tay: node tools/generate-news-pages.js <thư-mục-build>
*/
import fs from 'node:fs';
import path from 'node:path';
import { newsPosts } from '../src/site/data/newsPosts.js';

const SITE = (process.env.SITE_URL || 'https://www.zikzakart.com').replace(/\/$/, '');
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (url) => (/^https?:/.test(url) ? url : `${SITE}${url.startsWith('/') ? '' : '/'}${url}`);

const page = (template, { title, shareTitle = title, description, image, url, type }) => {
	const head = [
		`<meta name="description" content="${esc(description)}" />`,
		`<link rel="canonical" href="${esc(url)}" />`,
		`<meta property="og:site_name" content="ZikZak Art" />`,
		`<meta property="og:locale" content="vi_VN" />`,
		`<meta property="og:type" content="${type}" />`,
		`<meta property="og:title" content="${esc(shareTitle)}" />`,
		`<meta property="og:description" content="${esc(description)}" />`,
		`<meta property="og:url" content="${esc(url)}" />`,
		image ? `<meta property="og:image" content="${esc(image)}" />` : '',
		`<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
		`<meta name="twitter:title" content="${esc(shareTitle)}" />`,
		`<meta name="twitter:description" content="${esc(description)}" />`,
		image ? `<meta name="twitter:image" content="${esc(image)}" />` : '',
	].filter(Boolean).join('\n\t\t');

	return template
		.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
		.replace('</head>', `\t${head}\n\t</head>`);
};

const write = (outDir, route, html) => {
	const dir = path.join(outDir, route);
	fs.mkdirSync(dir, { recursive: true });
	fs.writeFileSync(path.join(dir, 'index.html'), html);
	console.log(`✓ ${route}/index.html`);
};

export function generateNewsPages(outDirArg) {
	const outDir = path.resolve(outDirArg);
	const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

	write(outDir, 'tin-tuc', page(template, {
		title: 'Tin tức | ZikZak Art',
		description: 'Tin tức, thành tích và hoạt động mới nhất của học viên và giáo viên ZikZak Art.',
		image: newsPosts[0] ? abs(newsPosts[0].cover) : '',
		url: `${SITE}/tin-tuc`,
		type: 'website',
	}));

	newsPosts.forEach((post) => {
		write(outDir, `tin-tuc/${post.slug}`, page(template, {
			title: `${post.title} | ZikZak Art`,
			shareTitle: post.title, // thẻ chia sẻ không cần đuôi tên website (Zalo/Facebook tự hiện tên website)
			description: post.summary,
			image: abs(post.cover),
			url: `${SITE}/tin-tuc/${post.slug}`,
			type: 'article',
		}));
	});
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
	generateNewsPages(process.argv[2] || '../../dist/apps/web');
}
