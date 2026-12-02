import React, { useState } from 'react';
import Band from './Band.jsx';
import SectionHead from './SectionHead.jsx';
import AgePicker from './AgePicker.jsx';
import MascotOrb from './MascotOrb.jsx';
import Pen from './Pen.jsx';
import { brandColors, mascots } from '../data/site.js';
import '../styles/age-theme.css';

// Bé chọn độ tuổi → cả dải đổi màu, chữ và nhân vật theo nhóm: nhỏ thì tươi vui, người lớn thì tối giản.
const DEFAULT_THEME = { band: '#FEF100', pen: brandColors.cyan };

const THEMES = {
	nhi: {
		band: '#FEF100',
		pen: brandColors.cyan,
		mascot: mascots.kidBrush,
		orb: brandColors.green,
		playful: true,
		line: 'Vẽ thật vui, nghĩ thật to!',
		lead: 'Bé làm quen màu sắc, hình khối và tự do kể chuyện bằng tranh.',
	},
	'thieu-nien': {
		band: brandColors.lime,
		pen: brandColors.blue,
		mascot: mascots.painter,
		orb: brandColors.cyan,
		playful: true,
		line: 'Tìm ra nét vẽ của riêng bạn',
		lead: 'Mỹ thuật chuyên sâu, luyện thi và workshop cho bạn bắt đầu có phong cách.',
	},
	'tu-15': {
		band: brandColors.indigo,
		dark: true,
		pen: brandColors.yellow,
		mascot: mascots.sketch,
		orb: brandColors.cyan,
		line: 'Chạm tới giấc mơ đại học và nghề nghiệp',
		lead: 'Luyện thi đại học, thiết kế đồ hoạ, vẽ kỹ thuật số và workshop.',
	},
	'nguoi-lon': {
		band: brandColors.cyan,
		pen: brandColors.yellow,
		mascot: mascots.digital,
		orb: brandColors.indigo,
		line: 'Vẽ và thiết kế theo mục tiêu của riêng bạn.',
		lead: 'Từ mỹ thuật chuyên sâu, thiết kế đồ hoạ đến vẽ kỹ thuật số và workshop.',
	},
};

export default function AgeSection() {
	const [activeId, setActiveId] = useState(null);
	const theme = activeId ? THEMES[activeId] : null;
	const look = theme ?? DEFAULT_THEME;

	return (
		<Band
			color={look.band}
			dark={Boolean(theme?.dark)}
			className="zz-band--solid zz-agesection"
			data-age={activeId ?? 'none'}
		>
			<div className="zz-container">
				<SectionHead
					title={<>Chọn lớp theo <Pen kind="circle" color={look.pen}>độ tuổi</Pen></>}
					lead="Chọn độ tuổi để xem chương trình phù hợp — từ bé mầm non đến học sinh ôn thi và người đi làm."
				/>

				{theme ? (
					<div key={activeId} className="zz-agestage" aria-live="polite">
						<MascotOrb src={theme.mascot} color={theme.orb} size={132} float={theme.playful} />
						<div className="zz-agestage__text">
							<p className="zz-agestage__line">{theme.line}</p>
							<p className="zz-agestage__lead">{theme.lead}</p>
						</div>
					</div>
				) : null}

				<AgePicker openId={activeId} onChange={setActiveId} />
			</div>
		</Band>
	);
}
