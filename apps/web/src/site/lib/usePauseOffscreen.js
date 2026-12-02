import { useEffect } from 'react';

const PAUSED_ATTR = 'data-offscreen';
const ROOT_MARGIN = '120px 0px';

// Tạm dừng mọi animation lặp vô hạn của khu vực đã cuộn khỏi màn hình (CSS: [data-offscreen] ...).
// Trang chủ có hàng chục animation chạy mãi; chỉ những cái đang nhìn thấy mới cần chạy.
export default function usePauseOffscreen(rootRef) {
	useEffect(() => {
		const root = rootRef.current;
		if (!root || typeof IntersectionObserver === 'undefined') return undefined;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach(({ target, isIntersecting }) => {
					if (isIntersecting) target.removeAttribute(PAUSED_ATTR);
					else target.setAttribute(PAUSED_ATTR, '');
				});
			},
			{ rootMargin: ROOT_MARGIN },
		);

		const targets = root.querySelectorAll('main > section');
		targets.forEach((section) => observer.observe(section));
		return () => {
			observer.disconnect();
			targets.forEach((section) => section.removeAttribute(PAUSED_ATTR));
		};
	}, [rootRef]);
}
