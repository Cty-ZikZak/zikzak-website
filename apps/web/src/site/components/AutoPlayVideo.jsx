import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/*
  Video trong bài: tự phát khi người xem kéo tới, tự dừng khi kéo đi.
  Âm thanh: trình duyệt chỉ cho tự bật tiếng khi người xem đã chạm/bấm vào trang ít nhất một lần.
  - Đã chạm/bấm trước đó (ví dụ bấm vào bài từ trang danh sách): video tự phát CÓ tiếng.
  - Chưa chạm/bấm lần nào: video tự phát tắt tiếng, và tự bật tiếng ngay lần chạm/bấm đầu tiên vào trang.
  - Người xem bấm "Tắt tiếng" thì không tự bật lại.
  - `src`: tệp video (mp4/webm); `youtube`: mã video YouTube.
  Người bật chế độ "giảm chuyển động" thì video không tự phát.
*/

const reduced = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
const activated = () => Boolean(navigator.userActivation?.hasBeenActive);

export default function AutoPlayVideo({ src, youtube, poster, caption, title = 'Video' }) {
	const boxRef = useRef(null);
	const mediaRef = useRef(null);
	const buttonRef = useRef(null);
	const [muted, setMuted] = useState(true);
	const [started, setStarted] = useState(false);
	const visibleRef = useRef(false);
	const mutedRef = useRef(true);
	const userMutedRef = useRef(false); // người xem tự tắt tiếng: không tự bật lại
	const timersRef = useRef([]);

	const yt = (func, args = []) => {
		mediaRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
	};

	const applyMuted = (next) => {
		mutedRef.current = next;
		setMuted(next);

		if (youtube) yt(next ? 'mute' : 'unMute');
		else if (mediaRef.current) mediaRef.current.muted = next;
	};

	// Trình phát YouTube cần vài giây mới nhận lệnh: gửi lệnh phát nhiều lần (an toàn nếu trùng) khi video đang nằm trong tầm nhìn
	const ytPlay = (withSound) => {
		timersRef.current.forEach(clearTimeout);
		timersRef.current = [0, 700, 1600, 3200].map((ms) => setTimeout(() => {
			if (!visibleRef.current) return;
			if (withSound && !userMutedRef.current) yt('unMute');
			yt('playVideo');
		}, ms));
	};

	const startPlayback = () => {
		const withSound = activated() && !userMutedRef.current;

		if (youtube) {
			mutedRef.current = !withSound;
			setMuted(!withSound);
			ytPlay(withSound);
			return;
		}

		const v = mediaRef.current;

		if (!v) return;

		v.muted = !withSound;
		mutedRef.current = !withSound;
		setMuted(!withSound);

		v.play().catch(() => {
			// trình duyệt không cho phát có tiếng: phát tắt tiếng, chờ người xem chạm vào trang
			v.muted = true;
			mutedRef.current = true;
			setMuted(true);
			v.play().catch(() => {});
		});
	};

	useEffect(() => {
		const box = boxRef.current;

		if (!box || reduced() || typeof IntersectionObserver === 'undefined') return undefined;

		const io = new IntersectionObserver(([entry]) => {
			const on = entry.isIntersecting && entry.intersectionRatio >= 0.5;
			visibleRef.current = on;

			if (on) {
				startPlayback();
				setStarted(true);
			} else if (youtube) {
				timersRef.current.forEach(clearTimeout);
				yt('pauseVideo');
			} else {
				mediaRef.current?.pause();
			}
		}, { threshold: [0, 0.5, 1] });

		io.observe(box);

		// Lần chạm/bấm đầu tiên của người xem: bật tiếng cho video đang xem (trừ khi họ đã tự tắt tiếng)
		const onGesture = (e) => {
			if (!visibleRef.current || !mutedRef.current || userMutedRef.current) return;
			if (buttonRef.current?.contains(e.target)) return;

			applyMuted(false);
			if (youtube) yt('playVideo');
			else mediaRef.current?.play().catch(() => {});
		};

		const events = ['pointerdown', 'keydown', 'touchend'];
		events.forEach((n) => window.addEventListener(n, onGesture, { passive: true }));

		return () => {
			io.disconnect();
			timersRef.current.forEach(clearTimeout);
			events.forEach((n) => window.removeEventListener(n, onGesture));
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [youtube, src]);

	const toggleSound = () => {
		const next = !mutedRef.current;
		userMutedRef.current = next;
		applyMuted(next);
	};

	return (
		<figure className="zz-video" ref={boxRef}>
			<div className="zz-video__frame" style={youtube ? { backgroundImage: `url(https://i.ytimg.com/vi/${youtube}/hqdefault.jpg)` } : undefined}>
				{youtube ? (
					<iframe
						ref={mediaRef}
						title={title}
						src={`https://www.youtube.com/embed/${youtube}?enablejsapi=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${youtube}&origin=${encodeURIComponent(window.location.origin)}`}
						allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
						allowFullScreen
						onLoad={() => { if (visibleRef.current) startPlayback(); }}
						loading="lazy"
						referrerPolicy="strict-origin-when-cross-origin"
					/>
				) : (
					<video ref={mediaRef} src={src} poster={poster} muted loop playsInline controls preload="metadata" aria-label={title} />
				)}

				{started ? (
					<button ref={buttonRef} type="button" className="zz-video__sound" onClick={toggleSound} aria-pressed={!muted}>
						{muted ? <VolumeX /> : <Volume2 />} {muted ? 'Bật tiếng' : 'Tắt tiếng'}
					</button>
				) : null}
			</div>
			{youtube ? (
				<p className="zz-video__alt">
					Không xem được video? <a href={`https://www.youtube.com/watch?v=${youtube}`} target="_blank" rel="noopener noreferrer">Mở trên YouTube</a>
				</p>
			) : null}
			{caption ? <figcaption>{caption}</figcaption> : null}
		</figure>
	);
}
