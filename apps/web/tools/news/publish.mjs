#!/usr/bin/env node
/*
  Đăng (hoặc cập nhật) một bài tin tức lên PocketBase.

  Cách dùng (chạy ở thư mục gốc dự án):
    node apps/web/tools/news/publish.mjs <thư-mục-bài> [--dry-run]

  Thư mục bài gồm:
    article.json   { title, tag, summary, color, in_ticker, published, slug?, body }  (body là HTML)
    cover.jpg|png|webp   ảnh bìa (bắt buộc)
    gallery/*      ảnh cuối bài (không bắt buộc)

  Biến môi trường: PB_URL, PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD
  Nếu bài đã có (cùng slug) thì cập nhật, không tạo trùng.
*/
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';

const COLORS = ['#0A5CF5', '#1A00C8', '#00E1FF', '#00E070', '#FFE600', '#B8F03C'];
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const MAX_BYTES = 15 * 1024 * 1024;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const dir = args.find((a) => !a.startsWith('--'));
const fail = (msg) => { console.error(`✗ ${msg}`); process.exit(1); };

if (!dir) fail('Thiếu thư mục bài. Ví dụ: node apps/web/tools/news/publish.mjs news-drafts/ten-bai');

const root = resolve(dir);
if (!existsSync(join(root, 'article.json'))) fail(`Không thấy ${join(root, 'article.json')}`);

const article = JSON.parse(readFileSync(join(root, 'article.json'), 'utf8'));
const toSlug = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/g, '');

const imageFile = (path) => {
	const ext = extname(path).toLowerCase();
	if (!MIME[ext]) fail(`Ảnh phải là jpg/png/webp: ${basename(path)}`);
	if (statSync(path).size > MAX_BYTES) fail(`Ảnh quá 15 MB: ${basename(path)}`);
	return new File([readFileSync(path)], basename(path), { type: MIME[ext] });
};

if (!article.title) fail('article.json thiếu "title"');
if (!article.body) fail('article.json thiếu "body"');
if (article.summary && article.summary.length > 400) fail('"summary" dài quá 400 ký tự');
if (article.color && !COLORS.includes(article.color)) fail(`"color" phải là một trong: ${COLORS.join(', ')}`);

const coverName = readdirSync(root).find((f) => /^cover\.(jpe?g|png|webp)$/i.test(f));
if (!coverName) fail('Thiếu ảnh bìa: cover.jpg / cover.png / cover.webp');

const galleryDir = join(root, 'gallery');
const gallery = existsSync(galleryDir)
	? readdirSync(galleryDir).filter((f) => MIME[extname(f).toLowerCase()]).sort().map((f) => join(galleryDir, f))
	: [];

const slug = article.slug || toSlug(article.title);
const fields = {
	title: article.title,
	slug,
	tag: article.tag || '',
	summary: article.summary || '',
	body: article.body,
	color: article.color || COLORS[0],
	published: Boolean(article.published),
	in_ticker: Boolean(article.in_ticker),
};

console.log(`Bài: ${fields.title}`);
console.log(`  slug: ${slug} | nhãn: ${fields.tag || '-'} | màu: ${fields.color}`);
console.log(`  đăng: ${fields.published ? 'có' : 'nháp'} | lên dải thông tin: ${fields.in_ticker ? 'có' : 'không'}`);
console.log(`  ảnh bìa: ${coverName} | ảnh gallery: ${gallery.length}`);

if (dryRun) {
	console.log('✓ Kiểm tra xong (--dry-run), chưa gửi gì lên PocketBase.');
	process.exit(0);
}

const { PB_URL, PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD } = process.env;
if (!PB_URL || !PB_ADMIN_EMAIL || !PB_ADMIN_PASSWORD) fail('Thiếu PB_URL, PB_ADMIN_EMAIL hoặc PB_ADMIN_PASSWORD');

const { default: PocketBase } = await import('pocketbase');
const pb = new PocketBase(PB_URL);
pb.autoCancellation(false);
await pb.collection('_superusers').authWithPassword(PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD);

const form = new FormData();
Object.entries(fields).forEach(([k, v]) => form.append(k, String(v)));
form.append('cover', imageFile(join(root, coverName)));
gallery.forEach((p) => form.append('gallery', imageFile(p)));

const existing = await pb.collection('news').getFirstListItem(`slug = "${slug}"`).catch(() => null);

if (existing) {
	await pb.collection('news').update(existing.id, form); // thay ảnh bìa; gallery được thay bằng bộ ảnh mới
	console.log(`✓ Đã cập nhật bài: /tin-tuc/${slug}`);
} else {
	await pb.collection('news').create(form);
	console.log(`✓ Đã tạo bài: /tin-tuc/${slug}`);
}
