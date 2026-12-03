import React, { useState } from 'react';
import { Star } from 'lucide-react';
import Pen from './Pen.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import { brandColors } from '../data/site.js';
import '../styles/crayon-box.css';

// "Vì sao chọn ZikZak": bốn lợi ích là bốn cây sáp trong một hộp. Bấm cây nào, cây đó rút lên và nội dung được "viết" ra giấy.
const MATERIALS = ['Sáp màu', 'Màu nước', 'Màu poster', 'Chì', 'Thủ công', 'iPad'];
const LEVELS = ['Starter', 'Junior', 'Master'];
const WEEK_COUNT = 4;
const MAX_KIDS = 10;
const MIN_KIDS = 6;

function WeeksExtra() {
	return (
		<div className="zz-sheet__weeks">
			<span className="zz-sheet__big">1</span>
			<span className="zz-sheet__caption">chủ đề mới mỗi tuần</span>
			<ol aria-label="Bốn tuần, mỗi tuần một chủ đề mới">
				{Array.from({ length: WEEK_COUNT }, (_, i) => <li key={i}>Tuần {i + 1}</li>)}
			</ol>
		</div>
	);
}

function KidsExtra() {
	return (
		<div className="zz-sheet__kids">
			<p><b>{MIN_KIDS}</b> đến <b>{MAX_KIDS}</b> bé mỗi lớp</p>
			<div aria-hidden="true">
				{Array.from({ length: MAX_KIDS }, (_, i) => <i key={i} className={i < MIN_KIDS ? 'is-filled' : undefined} style={{ '--i': i }} />)}
			</div>
		</div>
	);
}

function MaterialsExtra() {
	return (
		<ul className="zz-sheet__chips">
			{MATERIALS.map((name, i) => <li key={name} style={{ '--k': i }}>{name}</li>)}
		</ul>
	);
}

function LevelsExtra() {
	return (
		<ol className="zz-sheet__stairs" aria-label="Lộ trình Starter, Junior, Master">
			{LEVELS.map((name, i) => (
				<li key={name} style={{ '--k': i }}>
					{i === LEVELS.length - 1 ? <Star aria-hidden="true" /> : null}
					<span>{name}</span>
				</li>
			))}
		</ol>
	);
}

const BENEFITS = [
	{
		id: 'tuong-tuong',
		short: 'Tưởng tượng',
		title: 'Kích thích tưởng tượng',
		text: 'Học viên được tự do kể câu chuyện của riêng mình qua từng bài vẽ.',
		color: brandColors.yellow,
		pen: '#F2B800',
		tilt: -5,
		Extra: WeeksExtra,
	},
	{
		id: 'lop-nho',
		short: 'Đồng hành',
		title: 'Đồng hành từng bạn',
		text: 'Lớp thiếu nhi offline chia theo độ tuổi. Giáo viên góp ý cho từng bạn.',
		color: brandColors.blue,
		pen: brandColors.blue,
		tilt: 3,
		Extra: KidsExtra,
	},
	{
		id: 'chat-lieu',
		short: 'Chất liệu',
		title: 'Nhiều chất liệu',
		text: 'Học không bao giờ nhàm chán.',
		color: brandColors.green,
		pen: '#00B85A',
		tilt: -3,
		Extra: MaterialsExtra,
	},
	{
		id: 'tien-bo',
		short: 'Tiến bộ',
		title: 'Thấy rõ tiến bộ',
		text: 'Lớp online gửi báo cáo tiến độ cho cha mẹ.',
		color: brandColors.cyan,
		pen: '#00B7D4',
		tilt: 5,
		Extra: LevelsExtra,
	},
];

export default function CrayonBox() {
	const [activeId, setActiveId] = useState(BENEFITS[0].id);
	const active = BENEFITS.find((b) => b.id === activeId);
	const { Extra } = active;

	return (
		<Reveal className="zz-crayons">
			<div className="zz-crayonbox" role="group" aria-label="Bốn lợi ích khi học ở ZikZak">
				{BENEFITS.map((b, i) => (
					<button
						key={b.id}
						type="button"
						className="zz-crayon"
						aria-pressed={b.id === activeId}
						aria-label={b.title}
						style={{ '--c': b.color, '--tilt': b.tilt }}
						onClick={() => setActiveId(b.id)}
					>
						<span className="zz-crayon__tip" />
						<span className="zz-crayon__body">
							<span className="zz-crayon__label">0{i + 1} · {b.short}</span>
						</span>
					</button>
				))}
				<span className="zz-crayonbox__front" aria-hidden="true" />
			</div>

			<div className="zz-sheet" aria-live="polite" style={{ '--c': active.color, '--pen': active.pen }}>
				<div key={active.id} className="zz-sheet__page">
					<h3 className="zz-sheet__title">
						<span className="zz-sheet__write"><Pen kind="swoosh" color={active.pen} delay={500}>{active.title}</Pen></span>
					</h3>
					<p className="zz-sheet__text">{nb(active.text)}</p>
					<Extra />
				</div>
			</div>
		</Reveal>
	);
}
