import { useEffect, useRef } from 'react';

/*
  Cử chỉ "một lần vuốt = một bước" cho một vùng (ref):
  - kéo bằng chuột / ngón tay: kéo sang trái → onStep(+1), sang phải → onStep(-1);
  - Magic Mouse / bàn di chuột (dòng sự kiện nhỏ liên tục + quán tính), chuột có bánh xe nghiêng hoặc nút cuộn ngang
    (mỗi nấc một sự kiện, có thể tính theo "dòng"), Shift + bánh xe dọc: cuộn trái → +1, cuộn phải → -1.
  Một cú vuốt dài (kể cả quán tính) chỉ tính MỘT bước; cú vuốt mới nối ngay đuôi cú trước vẫn được nhận.
*/
export default function useSwipeStep(ref, onStep, enabled = true) {
	const stepRef = useRef(onStep);
	stepRef.current = onStep;

	useEffect(() => {
		const node = ref.current;

		if (!node || !enabled) return undefined;

		/* ----- kéo / vuốt bằng con trỏ ----- */
		let pid = null;
		let x0 = 0;
		let y0 = 0;

		const onDown = (e) => {
			if (e.pointerType === 'mouse' && e.button !== 0) return;
			pid = e.pointerId;
			x0 = e.clientX;
			y0 = e.clientY;
		};

		const onCancel = (e) => {
			if (e.pointerId === pid) pid = null; // hệ thống huỷ (ví dụ trình duyệt bắt đầu kéo ảnh / cuộn dọc): không tính là vuốt
		};

		const onUp = (e) => {
			if (e.pointerId !== pid) return;
			pid = null;
			const dx = e.clientX - x0;
			const dy = e.clientY - y0;

			if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
				stepRef.current(dx < 0 ? 1 : -1);
			}
		};

		/* ----- cuộn ngang ----- */
		let wLast = 0;
		let wAmp = 0;
		let wTrough = Infinity;
		let wAcc = 0;
		let wDir = 0;
		let wUsed = false;
		let wStepAt = 0;

		const onWheel = (e) => {
			let dx = e.deltaX;
			const dy = e.deltaY;

			if (e.shiftKey && !dx) dx = dy;
			if (!dx) return;
			if (!e.shiftKey && Math.abs(dx) < Math.abs(dy) * 0.6) return; // chủ yếu là cuộn dọc: để trang cuộn

			dx *= e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerWidth : 1;
			e.preventDefault(); // chặn cả cử chỉ "vuốt ngang = quay lại trang trước"

			const now = performance.now();
			const dir = dx > 0 ? 1 : -1;
			const gap = now - wLast;
			const notch = Math.abs(dx) >= 80 && gap >= 45;

			wAmp = wAmp * 0.55 + Math.abs(dx) * 0.45;

			if (wUsed) wTrough = Math.min(wTrough, wAmp);

			const rebound = wUsed && now - wStepAt > 250 && wAmp >= 14 && wAmp > wTrough * 1.7 + 8;

			if (gap > 140 || dir !== wDir || notch || rebound) {
				wAcc = 0;
				wUsed = false;
				wTrough = Infinity;
				if (gap > 140 || notch) wAmp = Math.abs(dx);
			}

			wLast = now;
			wDir = dir;

			if (wUsed) return;

			wAcc += dx;

			if (Math.abs(wAcc) >= 36 && now - wStepAt > 90) {
				wStepAt = now;
				wUsed = true;
				wAcc = 0;
				stepRef.current(dir);
			}
		};

		node.addEventListener('pointerdown', onDown);
		window.addEventListener('pointerup', onUp);
		window.addEventListener('pointercancel', onCancel);
		const noDrag = (e) => e.preventDefault(); // không để trình duyệt kéo ảnh/chữ thay cho cú vuốt

		node.addEventListener('dragstart', noDrag);
		node.addEventListener('wheel', onWheel, { passive: false });

		return () => {
			node.removeEventListener('pointerdown', onDown);
			window.removeEventListener('pointerup', onUp);
			window.removeEventListener('pointercancel', onCancel);
			node.removeEventListener('dragstart', noDrag);
			node.removeEventListener('wheel', onWheel);
		};
	}, [ref, enabled]);
}
