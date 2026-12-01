/// <reference path="../pb_data/types.d.ts" />

/*
  Bài tin tức: tự tạo đường dẫn (slug) không dấu từ tiêu đề khi để trống,
  và tự điền ngày đăng khi bài được tích "published" mà chưa có ngày.
*/

const toSlug = (text) =>
	String(text || '')
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/đ/g, 'd')
		.replace(/Đ/g, 'D')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 80)
		.replace(/-+$/g, '');

const prepare = (e) => {
	try {
		if (!e.record.get('slug')) {
			const slug = toSlug(e.record.get('title'));
			if (slug) e.record.set('slug', slug);
		}

		if (e.record.get('published') && !e.record.get('published_at')) {
			e.record.set('published_at', new Date().toISOString().replace('T', ' '));
		}
	} catch (err) {
		// nếu lỗi, PocketBase tự sinh slug ngẫu nhiên
	}

	return e.next();
};

onRecordCreateRequest(prepare, 'news');
onRecordUpdateRequest(prepare, 'news');
