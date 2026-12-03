import React from 'react';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';

export function Eyebrow({ children }) {
	return (
		<span className="zz-eyebrow">{children}</span>
	);
}

export default function SectionHead({ eyebrow, title, lead, align = 'center', as: Heading = 'h2' }) {
	return (
		<Reveal className={['zz-section-head', align === 'left' ? 'zz-section-head--left' : ''].filter(Boolean).join(' ')}>
			{eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
			<Heading className="zz-title">{title}</Heading>
			{lead ? <p className="zz-lead">{nb(lead)}</p> : null}
		</Reveal>
	);
}
