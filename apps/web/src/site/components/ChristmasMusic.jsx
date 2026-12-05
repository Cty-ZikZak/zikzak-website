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

// Nhạc nền Giáng sinh ở trang chủ, âm lượng 30%. Chrome/Safari chặn tự phát tiếng khi khách chưa tương tác với trang:
// khi bị chặn, nút loa hiện trạng thái "đang tắt" kèm lời mời bấm, và nhạc tự vang lên ở lần bấm/chạm/gõ phím đầu tiên.
export default function ChristmasMusic() {
	const audioRef = useRef(null);
	const [off, setOff] = useState(readOff);
	const [blocked, setBlocked] = useState(false);
	const offRef = useRef(off);
	offRef.current = off;

	useEffect(() => {
		const audio = new Audio(`${BASE}/brand/xmas/music.mp3`);
		audio.loop = true;
		audio.volume = VOLUME;
		audio.preload = 'auto';
		audioRef.current = audio;

		const tryPlay = () => audio.play().catch(() => setBlocked(true));
		const events = ['pointerdown', 'mousedown', 'click', 'keydown', 'touchend'];
		const unlock = (ev) => {
			if (offRef.current || ev.target.closest?.('.zz-music')) return;
			tryPlay();
		};
		const onPlaying = () => {
			setBlocked(false);
			events.forEach((e) => window.removeEventListener(e, unlock));
		};
		const onVisible = () => {
			if (document.hidden) audio.pause();
			else if (!offRef.current && audio.currentTime > 0) tryPlay();
		};

		audio.addEventListener('playing', onPlaying);
		if (!offRef.current) tryPlay();
		events.forEach((e) => window.addEventListener(e, unlock));
		document.addEventListener('visibilitychange', onVisible);
		return () => {
			events.forEach((e) => window.removeEventListener(e, unlock));
			document.removeEventListener('visibilitychange', onVisible);
			audio.removeEventListener('playing', onPlaying);
			audio.pause();
			audioRef.current = null;
		};
	}, []);

	const silent = off || blocked;

	// Đang im (do khách tắt hoặc do trình duyệt chặn) thì bấm = bật; đang phát thì bấm = tắt.
	const toggle = () => {
		const audio = audioRef.current;
		const next = !silent;
		setOff(next);
		try {
			window.localStorage.setItem(KEY, next ? '1' : '0');
		} catch {
			/* không lưu được thì thôi */
		}
		if (!audio) return;
		if (next) audio.pause();
		else audio.play().catch(() => setBlocked(true));
	};

	const label = silent ? 'Bật nhạc nền' : 'Tắt nhạc nền';

	return (
		<button
			type="button"
			className={`zz-music${blocked && !off ? ' zz-music--nudge' : ''}`}
			onClick={toggle}
			aria-pressed={!silent}
			aria-label={label}
			title={label}
		>
			<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none" />
				{silent ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
			</svg>
			{blocked && !off ? <span className="zz-music__hint">Bấm để bật nhạc Giáng sinh</span> : null}
		</button>
	);
}
