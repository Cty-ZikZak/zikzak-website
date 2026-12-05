import React from 'react';
import { Star } from 'lucide-react';
import MascotOrb from './MascotOrb.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import { brandColors, mascots } from '../data/site.js';

const MATERIALS = [
	{ name: 'Sáp màu', color: brandColors.yellow, size: 92 },
	{ name: 'Màu nước', color: brandColors.cyan, size: 100 },
	{ name: 'Màu poster', color: brandColors.blue, size: 104, light: true },
	{ name: 'Chì', color: brandColors.lime, size: 76 },
	{ name: 'Thủ công', color: brandColors.yellow, size: 96 },
	{ name: 'iPad', color: brandColors.indigo, size: 84, light: true },
];
const LEVELS = ['Starter', 'Junior', 'Master'];
const WEEKS = [brandColors.blue, brandColors.green, brandColors.cyan, brandColors.indigo];
const KID_COLORS = [brandColors.yellow, brandColors.cyan, brandColors.lime, brandColors.green, brandColors.yellow, brandColors.cyan, brandColors.lime, brandColors.green];

// "Vì sao chọn ZikZak": bốn ô kính màu, mỗi ô một hình minh hoạ riêng (tem chủ đề tuần, khuôn mặt các bé, đám bong bóng chất liệu, bậc thang lộ trình).
export default function WhyZikZak() {
	return (
		<div className="zz-why">
			<Reveal className="zz-why__tile zz-why__tile--a zz-lg" style={{ '--c': brandColors.yellow }}>
				<span className="zz-cap" aria-hidden="true" />
				<div className="zz-why__main">
					<span className="zz-why__no">01</span>
					<h3>Kích thích tưởng tượng</h3>
					<p>{nb('Học viên được tự do kể câu chuyện của riêng mình qua từng bài vẽ.')}</p>
					<div className="zz-why__weeks">
						<span className="zz-why__stamp" aria-hidden="true">
							<small>mỗi tuần</small>
							<strong>1</strong>
							<small>chủ đề mới</small>
						</span>
						<ol aria-label="Bốn tuần, mỗi tuần một chủ đề mới">
							{WEEKS.map((c, i) => (
								<li key={c} style={{ '--w': c, '--k': i }}><i />Tuần {i + 1}</li>
							))}
						</ol>
					</div>
				</div>
				<MascotOrb src={mascots.painter} color={brandColors.cyan} size={190} float />
			</Reveal>

			<Reveal delay={90} className="zz-why__tile zz-why__tile--b zz-why__tile--dark zz-lg" style={{ '--c': brandColors.blue }}>
				<span className="zz-cap" aria-hidden="true" />
				<div className="zz-why__main">
					<span className="zz-why__no">02</span>
					<h3>Đồng hành từng bạn</h3>
					<p>{nb('Lớp thiếu nhi offline chia theo độ tuổi. Giáo viên góp ý cho từng bạn.')}</p>
					<div className="zz-why__range" aria-label="Từ 6 đến 10 bé mỗi lớp">
						<b>6</b><em>đến</em><b>10</b><span>bé mỗi lớp</span>
					</div>
					<div className="zz-why__kids" aria-hidden="true">
						{KID_COLORS.map((c, i) => <i key={i} style={{ '--f': c, '--i': i }} />)}
					</div>
				</div>
				<MascotOrb src={mascots.teacher} color={brandColors.cyan} size={160} float delay={0.5} />
			</Reveal>

			<Reveal delay={180} className="zz-why__tile zz-why__tile--c zz-lg" style={{ '--c': brandColors.green }}>
				<span className="zz-cap" aria-hidden="true" />
				<div className="zz-why__main">
					<span className="zz-why__no">03</span>
					<h3>Nhiều chất liệu</h3>
					<p>{nb('Học không bao giờ nhàm chán.')}</p>
					<ul className="zz-why__bubbles">
						{MATERIALS.map((m, i) => (
							<li
								key={m.name}
								className={m.light ? 'is-light' : undefined}
								style={{ '--b': m.color, '--s': `${m.size}px`, '--k': i }}
							>
								{m.name}
							</li>
						))}
					</ul>
				</div>
				<MascotOrb src={mascots.digital} color={brandColors.yellow} size={190} float delay={1} />
			</Reveal>

			<Reveal delay={270} className="zz-why__tile zz-why__tile--d zz-lg" style={{ '--c': brandColors.cyan }}>
				<span className="zz-cap" aria-hidden="true" />
				<div className="zz-why__main">
					<span className="zz-why__no">04</span>
					<h3>Thấy rõ tiến bộ</h3>
					<p>{nb('Lớp online gửi báo cáo tiến độ cho cha mẹ.')}</p>
					<ol className="zz-why__stairs" aria-label="Lộ trình Starter, Junior, Master">
						{LEVELS.map((l, i) => (
							<li key={l} style={{ '--k': i }}>
								{i === LEVELS.length - 1 ? <Star aria-hidden="true" /> : null}
								<span>{l}</span>
							</li>
						))}
					</ol>
				</div>
				<MascotOrb src={mascots.sketch} color={brandColors.green} size={190} float delay={1.5} />
			</Reveal>
		</div>
	);
}
