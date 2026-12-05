import { useEffect, useRef, useState } from 'react';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
const VOLUME = 0.3;
const KEY = 'zz-music-off';

const readOff = () => {
	try {
		return window.localStorage.getItem(KEY) === '1';
	} catch {
		return false;
	}
};

// Nhạc nền Giáng sinh ở trang chủ, âm lượng 30%. Trình duyệt chặn tự phát tiếng khi khách chưa chạm vào trang,
// nên nếu bị chặn thì nhạc sẽ vang lên ở lần chạm/bấm phím đầu tiên. Nút nhỏ góc trái dưới để tắt/bật.
export default function ChristmasMusic() {
	const audioRef = useRef(null);
	const [off, setOff] = useState(readOff);
	const offRef = useRef(off);
	offRef.current = off;

	useEffect(() => {
		const audio = new Audio(`${BASE}/brand/xmas/music.mp3`);
		audio.loop = true;
		audio.volume = VOLUME;
		audio.preload = 'auto';
		audioRef.current = audio;

		const events = ['pointerdown', 'keydown', 'touchend'];
		const unlock = (ev) => {
			if (offRef.current || ev.target.closest?.('.zz-music')) return;
			audio.play().then(() => events.forEach((e) => window.removeEventListener(e, unlock))).catch(() => {});
		};
		const onVisible = () => {
			if (document.hidden) audio.pause();
			else if (!offRef.current && audio.currentTime > 0) audio.play().catch(() => {});
		};

		if (!offRef.current) audio.play().catch(() => {});
		events.forEach((e) => window.addEventListener(e, unlock));
		document.addEventListener('visibilitychange', onVisible);
		return () => {
			events.forEach((e) => window.removeEventListener(e, unlock));
			document.removeEventListener('visibilitychange', onVisible);
			audio.pause();
			audioRef.current = null;
		};
	}, []);

	const toggle = () => {
		const audio = audioRef.current;
		const next = !off;
		setOff(next);
		try {
			window.localStorage.setItem(KEY, next ? '1' : '0');
		} catch {
			/* không lưu được thì thôi */
		}
		if (!audio) return;
		if (next) audio.pause();
		else audio.play().catch(() => {});
	};

	return (
		<button
			type="button"
			className="zz-music"
			onClick={toggle}
			aria-pressed={!off}
			aria-label={off ? 'Bật nhạc nền' : 'Tắt nhạc nền'}
			title={off ? 'Bật nhạc nền' : 'Tắt nhạc nền'}
		>
			<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none" />
				{off ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
			</svg>
		</button>
	);
}
