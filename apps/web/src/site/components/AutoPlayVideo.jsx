import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/*
  Video trong bài: tự phát (tắt tiếng) khi người xem kéo tới, tự dừng khi kéo đi chỗ khác.
  Bấm "Bật tiếng" để nghe. Trình duyệt chỉ cho tự phát khi tắt tiếng.
  - `src`: tệp video (mp4/webm) đặt trong website hoặc đường dẫn https.
  - `youtube`: mã video YouTube (ví dụ "dQw4w9WgXcQ").
  Người bật chế độ "giảm chuyển động" thì video không tự phát, họ tự bấm phát.
*/

const reduced = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

export default function AutoPlayVideo({ src, youtube, poster, caption, title = 'Video' }) {
	const boxRef = useRef(null);
	const mediaRef = useRef(null);
	const [muted, setMuted] = useState(true);
	const [started, setStarted] = useState(false);
	const visibleRef = useRef(false);
	const timersRef = useRef([]);

	const yt = (func, args = []) => {
		mediaRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
	};

	// Trình phát YouTube cần vài giây mới nhận lệnh: gửi lệnh phát nhiều lần (an toàn nếu trùng) khi video đang nằm trong tầm nhìn
	const ytPlay = () => {
		timersRef.current.forEach(clearTimeout);
		timersRef.current = [0, 700, 1600, 3200].map((ms) => setTimeout(() => {
			if (visibleRef.current) yt('playVideo');
		}, ms));
	};

	useEffect(() => {
		const box = boxRef.current;

		if (!box || reduced() || typeof IntersectionObserver === 'undefined') return undefined;

		const io = new IntersectionObserver(([entry]) => {
			const on = entry.isIntersecting && entry.intersectionRatio >= 0.5;
			visibleRef.current = on;

			if (youtube) {
				if (on) ytPlay();
				else {
					timersRef.current.forEach(clearTimeout);
					yt('pauseVideo');
				}
			} else if (mediaRef.current) {
				if (on) mediaRef.current.play().catch(() => {});
				else mediaRef.current.pause();
			}

			if (on) setStarted(true);
		}, { threshold: [0, 0.5, 1] });

		io.observe(box);

		return () => {
			io.disconnect();
			timersRef.current.forEach(clearTimeout);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [youtube, src]);

	const toggleSound = () => {
		const next = !muted;
		setMuted(next);

		if (youtube) yt(next ? 'mute' : 'unMute');
		else if (mediaRef.current) mediaRef.current.muted = next;
	};

	return (
		<figure className="zz-video" ref={boxRef}>
			<div className="zz-video__frame">
				{youtube ? (
					<iframe
						ref={mediaRef}
						title={title}
						src={`https://www.youtube-nocookie.com/embed/${youtube}?enablejsapi=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${youtube}`}
						allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
						allowFullScreen
						onLoad={() => { if (visibleRef.current) ytPlay(); }}
						loading="lazy"
						referrerPolicy="strict-origin-when-cross-origin"
					/>
				) : (
					<video ref={mediaRef} src={src} poster={poster} muted loop playsInline controls preload="metadata" aria-label={title} />
				)}

				{started ? (
					<button type="button" className="zz-video__sound" onClick={toggleSound} aria-pressed={!muted}>
						{muted ? <VolumeX /> : <Volume2 />} {muted ? 'Bật tiếng' : 'Tắt tiếng'}
					</button>
				) : null}
			</div>
			{caption ? <figcaption>{caption}</figcaption> : null}
		</figure>
	);
}
