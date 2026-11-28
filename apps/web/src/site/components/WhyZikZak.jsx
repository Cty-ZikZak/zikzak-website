import React from 'react';
import MascotOrb from './MascotOrb.jsx';
import Reveal from './Reveal.jsx';
import { nb } from '../lib/text.js';
import { brandColors, mascots } from '../data/site.js';

const MATERIALS = ['Sáp màu', 'Màu nước', 'Màu poster', 'Chì', 'Thủ công', 'iPad'];
const LEVELS = ['Starter', 'Junior', 'Master'];

// "Vì sao chọn ZikZak": bốn ô kính màu, mỗi ô có một hình minh hoạ trực quan (con số lớn, chấm học viên, nhãn chất liệu, bậc lộ trình).
export default function WhyZikZak() {
	return (
		<div className="zz-why">
			<Reveal className="zz-why__tile zz-why__tile--a zz-lg" style={{ '--c': brandColors.yellow }}>
				<div className="zz-why__main">
					<span className="zz-why__no">01</span>
					<h3>Kích thích tưởng tượng</h3>
					<p>{nb('Học viên được tự do kể câu chuyện của riêng mình qua từng bài vẽ.')}</p>
					<div className="zz-why__stat"><strong>1</strong><span>chủ đề mới<br />mỗi tuần</span></div>
				</div>
				<MascotOrb src={mascots.kidBrush} color={brandColors.yellow} size={150} float />
			</Reveal>

			<Reveal delay={90} className="zz-why__tile zz-why__tile--b zz-why__tile--dark zz-lg" style={{ '--c': brandColors.blue }}>
				<div className="zz-why__main">
					<span className="zz-why__no">02</span>
					<h3>Lớp nhỏ, kèm sát</h3>
					<p>{nb('Lớp thiếu nhi offline chia theo độ tuổi. Giáo viên góp ý cho từng bạn.')}</p>
					<div className="zz-why__stat">
						<strong>6–10</strong>
						<span>bé<br />mỗi lớp</span>
					</div>
					<div className="zz-why__kids" aria-hidden="true">
						{Array.from({ length: 8 }, (_, i) => <i key={i} />)}
					</div>
				</div>
				<MascotOrb src={mascots.teacher} color={brandColors.cyan} size={150} float delay={0.5} />
			</Reveal>

			<Reveal delay={180} className="zz-why__tile zz-why__tile--c zz-lg" style={{ '--c': brandColors.green }}>
				<div className="zz-why__main">
					<span className="zz-why__no">03</span>
					<h3>Nhiều chất liệu</h3>
					<p>{nb('Học không bao giờ nhàm chán.')}</p>
					<ul className="zz-why__chips">
						{MATERIALS.map((m, i) => <li key={m} style={{ '--k': i }}>{m}</li>)}
					</ul>
				</div>
				<MascotOrb src={mascots.craft} color={brandColors.yellow} size={150} float delay={1} />
			</Reveal>

			<Reveal delay={270} className="zz-why__tile zz-why__tile--d zz-lg" style={{ '--c': brandColors.cyan }}>
				<div className="zz-why__main">
					<span className="zz-why__no">04</span>
					<h3>Thấy rõ tiến bộ</h3>
					<p>{nb('Lớp online gửi báo cáo tiến độ cho cha mẹ.')}</p>
					<ol className="zz-why__steps">
						{LEVELS.map((l, i) => (
							<li key={l} style={{ '--k': i }}>
								<i />
								<span>{l}</span>
							</li>
						))}
					</ol>
				</div>
				<MascotOrb src={mascots.digital} color={brandColors.green} size={150} float delay={1.5} />
			</Reveal>
		</div>
	);
}
