/// <reference path="../pb_data/types.d.ts" />

/*
  news: bài tin tức. Mỗi bài có trang riêng tại /tin-tuc/<slug>.
  Tích "in_ticker" để bài hiện lên dải thông tin ở trang chủ.
  Ai cũng xem được bài đã đăng (published), chỉ quản trị viên được soạn/sửa.
*/

const COLORS = ['#0A5CF5', '#1A00C8', '#00E1FF', '#00E070', '#FFE600', '#B8F03C'];

migrate(
	(app) => {
		const news = new Collection({
			type: 'base',
			name: 'news',
			listRule: 'published = true',
			viewRule: 'published = true',
			createRule: null,
			updateRule: null,
			deleteRule: null,
			fields: [
				{ name: 'title', type: 'text', required: true, max: 200 },
				{ name: 'slug', type: 'text', required: true, max: 120, pattern: '^[a-z0-9]+(-[a-z0-9]+)*$', autogeneratePattern: 'tin-[a-z0-9]{8}' },
				{ name: 'tag', type: 'text', max: 40 },
				{ name: 'summary', type: 'text', max: 400 },
				{
					name: 'cover',
					type: 'file',
					required: true,
					maxSelect: 1,
					maxSize: 15728640,
					mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
					thumbs: ['600x0', '1200x0'],
				},
				{
					name: 'gallery',
					type: 'file',
					maxSelect: 30,
					maxSize: 15728640,
					mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
					thumbs: ['600x0', '1200x0'],
				},
				{ name: 'body', type: 'editor', convertURLs: false },
				{ name: 'color', type: 'select', maxSelect: 1, values: COLORS },
				{ name: 'published', type: 'bool' },
				{ name: 'in_ticker', type: 'bool' },
				{ name: 'published_at', type: 'date' },
				{ name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
				{ name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
			],
			indexes: ['CREATE UNIQUE INDEX idx_news_slug ON news (slug)'],
		});
		app.save(news);
	},
	(app) => {
		try {
			app.delete(app.findCollectionByNameOrId('news'));
		} catch {
			// collection already removed
		}
	},
);
