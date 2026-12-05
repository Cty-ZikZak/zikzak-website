import React from 'react';

const base = {
	xmlns: 'http://www.w3.org/2000/svg',
	viewBox: '0 0 24 24',
	'aria-hidden': true,
	focusable: false,
};

export function ZaloIcon(props) {
	return (
		<svg {...base} className="zz-zalo-ico" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
			<path d="M12 2.5c5.5 0 10 3.7 10 8.3s-4.5 8.3-10 8.3c-1 0-1.9-.1-2.8-.3L4.5 21.5l1.2-4C3.7 16 2 13.6 2 10.8 2 6.2 6.5 2.5 12 2.5Z" />
			<path d="M8 8h8l-8 6.5h8" />
		</svg>
	);
}

export function TikTokIcon(props) {
	return (
		<svg {...base} fill="currentColor" {...props}>
			<path d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.3 6.2V8.7a7.8 7.8 0 0 0 4.4 1.4V6.8a4.5 4.5 0 0 1-4.4-4.8Z" />
		</svg>
	);
}

export function FacebookIcon(props) {
	return (
		<svg {...base} fill="currentColor" {...props}>
			<path d="M13.5 21v-7.5H16l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z" />
		</svg>
	);
}
