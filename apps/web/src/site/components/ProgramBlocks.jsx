import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SectionHead from './SectionHead.jsx';
import ZigzagChain from './ZigzagChain.jsx';
import MascotOrb from './MascotOrb.jsx';
import Orb from './Orb.jsx';
import Pen from './Pen.jsx';
import Band from './Band.jsx';
import Reveal from './Reveal.jsx';
import { brandColors, mascots } from '../data/site.js';

/*
  Các khối của trang chương trình. Mỗi khối một "trạng thái" riêng để trang không đơn điệu:
  bong bóng thoại, đường uốn, số lớn, bậc thang, dải màu, tờ giấy ghim, nhãn dán, đường zikzak quy trình…
*/

const COLORS = [brandColors.yellow, brandColors.cyan, brandColors.green, brandColors.blue];
const BAND_COLORS = { yellow: undefined, cyan: 'var(--zz-cyan)', green: 'var(--zz-green)', lime: 'var(--zz-lime)' };

function Wrap({ band, className = '', head, children }) {
	const inner = (
		<div className="zz-container">
			{head}
			{children}
		</div>
	);

	if (band === 'dark') {
		return <Band dark className={className}>{inner}</Band>;
	}

	if (band) {
		return <Band color={BAND_COLORS[band]} className={`${className} zz-ph-band--${band}`}>{inner}</Band>;
	}

	return <section className="zz-section">{inner}</section>;
}

const head = (b) => (b.title ? <SectionHead eyebrow={b.eyebrow} title={b.title} lead={b.lead} /> : null);

/* "Nếu bạn đang…": bong bóng thoại lệch nhau trên dải xanh đậm */
function Bubbles({ block }) {
	return (
		<Wrap band="dark" className="zz-ph-pains-band" head={head(block)}>
			<div className="zz-ph-pains">
				{block.items.map((line, i) => <Reveal key={line} className="zz-ph-say" delay={i * 110}>{line}</Reveal>)}
				<span className="zz-ph-q zz-ph-q--a" aria-hidden="true">?</span>
				<span className="zz-ph-q zz-ph-q--b" aria-hidden="true">?</span>
			</div>
			{block.answer ? (
				<Reveal className="zz-ph-answer"><Pen kind="swoosh" color="var(--zz-yellow)">{block.answer}</Pen></Reveal>
			) : null}
		</Wrap>
	);
}

/* "Dành cho ai": bong bóng số và chữ tự do, so le trái phải */
function Path({ block }) {
	return (
		<Wrap head={head(block)}>
			<div className="zz-ph-who">
				{block.items.map((line, i) => (
					<Reveal key={line} className="zz-ph-who__item" delay={i * 90}>
						<Orb color={COLORS[i % COLORS.length]} size={86} label={String(i + 1)} />
						<p>{line}</p>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Số viền khổng lồ, chữ tự do trên dải màu */
function Numbers({ block }) {
	return (
		<Wrap band={block.band || 'yellow'} head={head(block)}>
			<div className="zz-ph-why">
				{block.items.map((item, i) => (
					<Reveal key={item.title} className="zz-ph-why__item" delay={i * 80}>
						<span className="zz-ph-why__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
						<h3>{item.title}</h3>
						{item.lines.map((line) => <p key={line}>{line}</p>)}
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Ba mảng màu như bậc thang đi lên */
function Steps({ block }) {
	return (
		<Wrap head={head(block)}>
			<div className="zz-ph-steps">
				{block.items.map((level, i) => (
					<Reveal key={level.name} className={`zz-ph-step zz-ph-step--${i + 1}`} delay={i * 120}>
						<span className="zz-ph-step__name">{level.name}</span>
						<h3>{level.title}</h3>
						<ul>{level.points.map((line) => <li key={line}>{line}</li>)}</ul>
						<p className="zz-ph-step__meta">{level.meta.join(' · ')}</p>
						<p className="zz-ph-step__result">{level.result}</p>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Số khổng lồ so le trên dải xanh đậm */
function Results({ block }) {
	return (
		<Wrap band={block.band || 'dark'} head={head(block)}>
			<div className="zz-ph-outcomes">
				{block.items.map((item, i) => (
					<Reveal key={item.text} className="zz-ph-outcome" delay={i * 90}>
						<span className="zz-ph-outcome__num" style={{ '--c': COLORS[i % COLORS.length] }} aria-hidden="true">{i + 1}</span>
						<div>
							<p>{item.text}</p>
							{item.chips ? (
								<div className="zz-ph-chips">
									{item.chips.map((chip, k) => <span key={chip} style={{ '--c': COLORS[(k + 1) % COLORS.length] }}>{chip}</span>)}
								</div>
							) : null}
						</div>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Chọn lớp: hai mảng màu hữu cơ với nhân vật, lệch nhau */
const CHOICE_COLORS = { orange: ['#ffb36b', '#ff8a1f'], yellow: ['#fff27a', '#ffd400'], green: ['#6df08a', '#19c64a'], lime: ['#d9ff7a', '#9be52c'] };

function Choice({ block, page, interest }) {
	return (
		<Wrap head={head(block)}>
			<div className="zz-ph-choice">
				{block.items.map((item, i) => {
					const [from, to] = CHOICE_COLORS[item.color] || CHOICE_COLORS.yellow;
					return (
						<Reveal key={item.name} className="zz-ph-choice__item" delay={i * 140} style={{ '--from': from, '--to': to }}>
							<div className="zz-ph-choice__mascot" aria-hidden="true">
								<MascotOrb src={mascots[item.mascotKey] || page.mascot} color={to} size={150} float delay={i * 400} />
							</div>
							<div className="zz-ph-choice__copy">
								<small>{item.label}</small>
								<strong>{item.name}</strong>
								<div className="zz-actions">
									<Link to={`/dang-ky?khoa=${encodeURIComponent(interest)}`} className="zz-btn zz-btn--primary">Đăng ký ngay</Link>
									<Link to={item.to} className="zz-btn">Tìm hiểu thêm <ArrowRight /></Link>
								</div>
							</div>
						</Reveal>
					);
				})}
			</div>
		</Wrap>
	);
}

/* Môn học: hai tờ giấy ghim băng dính, nghiêng nhau */
function Sheets({ block }) {
	return (
		<Wrap head={head(block)}>
			<div className="zz-ph-sheets">
				{block.items.map((sheet, i) => (
					<Reveal key={sheet.title} className="zz-ph-sheet" delay={i * 120}>
						<span className="zz-ph-sheet__tape" aria-hidden="true" />
						<span className="zz-ph-sheet__tag" style={{ '--c': COLORS[(i + 1) % COLORS.length] }}>{sheet.tag}</span>
						<h3>{sheet.title}</h3>
						<ul>{sheet.points.map((line) => <li key={line}>{line}</li>)}</ul>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Nhãn dán nhiều màu, nghiêng nhẹ */
function Stickers({ block }) {
	const check = block.check !== false;

	return (
		<Wrap band={block.band} head={head(block)}>
			<div className="zz-ph-stickers">
				{block.items.map((line, i) => (
					<Reveal key={line} className="zz-ph-sticker" delay={i * 70} style={{ '--c': COLORS[i % COLORS.length] }}>
						{check ? <Check size={20} aria-hidden="true" /> : null}
						<span>{line}</span>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Hoạt động dạng chữ lớn, tự do */
function Tags({ block }) {
	return (
		<Wrap band={block.band} head={head(block)}>
			<div className="zz-ph-tags">
				{block.items.map((line, i) => <Reveal key={line} className="zz-ph-tag" delay={i * 70} style={{ '--c': COLORS[i % COLORS.length] }}>{line}</Reveal>)}
			</div>
		</Wrap>
	);
}

/* Hai cột chữ tự do, đường kẻ nét đứt ở giữa */
function Duo({ block }) {
	return (
		<Wrap band={block.band} head={head(block)}>
			<div className="zz-ph-duo">
				{block.items.map((col, i) => (
					<Reveal key={col.title} className="zz-ph-duo__col" delay={i * 110}>
						<h3>{col.title}</h3>
						{col.lines.map((line) => <p key={line}>{line}</p>)}
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Đoạn văn kể chuyện, có mảng ảnh/ nhân vật bên cạnh */
function Story({ block, page, color }) {
	return (
		<Wrap head={null}>
			<div className={['zz-ph-story', block.flip ? 'zz-ph-story--flip' : ''].join(' ')}>
				<div className="zz-ph-story__art" aria-hidden="true">
					<span className="zz-ph-blob" style={{ '--c': color }} />
					{page.photo && !block.flip ? <img src={page.photo} alt="" loading="lazy" /> : <MascotOrb src={block.flip ? mascots.kidBrush : page.mascot} color={color} size={190} float />}
				</div>
				<Reveal className="zz-ph-story__copy">
					{block.eyebrow ? <span className="zz-eyebrow">{block.eyebrow}</span> : null}
					<h2 className="zz-title">{block.title}</h2>
					{block.paragraphs.map((text) => <p key={text} className="zz-lead">{text}</p>)}
				</Reveal>
			</div>
		</Wrap>
	);
}

/* Danh sách dịch vụ: mỗi mục một bong bóng số, lệch trái phải */
function Services({ block }) {
	return (
		<Wrap band="yellow" className="zz-ph-svc-band" head={head(block)}>
			<div className="zz-ph-svc">
				{block.items.map((item, i) => (
					<Reveal key={item.title} className="zz-ph-svc__item" delay={60}>
						<span className="zz-ph-svc__num" style={{ '--c': COLORS[i % COLORS.length] }} aria-hidden="true">{i + 1}</span>
						<div>
							<h3>{item.title}</h3>
							{item.lines.map((line) => <p key={line}>{line}</p>)}
						</div>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Quy trình: bong bóng nối nhau bằng đường zikzak */
function Process({ block }) {
	return (
		<Wrap band="dark" head={head(block)}>
			<ZigzagChain className="zz-ph-proc">
				{block.items.map((step, i) => (
					<Reveal key={step.title} className="zz-ph-proc__item" delay={i * 100}>
						<Orb color={COLORS[i % COLORS.length]} size={84} label={String(i + 1)} data-zz-node="" />
						<h3>{step.title}</h3>
						<p>{step.text}</p>
					</Reveal>
				))}
			</ZigzagChain>
		</Wrap>
	);
}

/* Khoá học: viên thuốc nhỏ (mini) hoặc mảng màu lớn có bong bóng giá (big) */
function Courses({ block, interest }) {
	if (block.variant === 'mini') {
		return (
			<Wrap band={block.band} head={head(block)}>
				<div className="zz-ph-mini">
					{block.items.map((item, i) => (
						<Reveal key={item.name} delay={i * 50} className="zz-ph-mini__wrap">
							<Link to={item.to} className="zz-ph-mini__item" style={{ '--c': COLORS[i % COLORS.length] }}>
								<strong>{item.name}</strong>
								<small>{[item.sessions, item.price].filter(Boolean).join(' · ')}</small>
							</Link>
						</Reveal>
					))}
				</div>
			</Wrap>
		);
	}

	return (
		<Wrap band={block.band} head={head(block)}>
			<div className="zz-ph-big">
				{block.items.map((item, i) => (
					<Reveal key={item.name} className={`zz-ph-big__item zz-ph-big__item--${(i % 3) + 1}`} delay={i * 110}>
						<span className="zz-ph-big__price" aria-label={`${item.sessions}, ${item.price}`}>
							<b>{item.sessions}</b>
							<em>{item.price}</em>
						</span>
						<h3>{item.name}</h3>
						{item.text ? <p>{item.text}</p> : null}
						{item.points ? <ul>{item.points.map((line) => <li key={line}>{line}</li>)}</ul> : null}
						<div className="zz-actions">
							<Link to={item.to} className="zz-btn">Xem chi tiết <ArrowRight /></Link>
							<Link to={`/dang-ky?khoa=${encodeURIComponent(interest)}`} className="zz-btn zz-btn--primary">Đăng ký</Link>
						</div>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Trường đang hợp tác: nhãn tên trường trong hai nhóm */
function Schools({ block }) {
	return (
		<Wrap head={head(block)}>
			<div className="zz-ph-schools">
				{block.groups.map((group, g) => (
					<Reveal key={group.name} className="zz-ph-schools__group" delay={g * 120}>
						<h3><Orb color={COLORS[g % COLORS.length]} size={34} /> {group.name}</h3>
						<ul>
							{group.items.map(([name, area], i) => (
								<li key={name} style={{ '--c': COLORS[(i + g) % COLORS.length] }}><strong>{name}</strong><small>{area}</small></li>
							))}
						</ul>
					</Reveal>
				))}
			</div>
			{block.note ? <p className="zz-ph-schools__note">{block.note}</p> : null}
		</Wrap>
	);
}

/* Lộ trình: các mảng trắng hữu cơ đánh số, so le trái phải trên dải màu */
function Roadmap({ block }) {
	return (
		<Wrap band={block.band || 'dark'} head={head(block)}>
			<div className="zz-ph-road">
				{block.items.map((step, i) => (
					<Reveal key={step.title} className="zz-ph-road__item" delay={(i % 2) * 90}>
						<span className="zz-ph-road__num" style={{ '--c': COLORS[i % COLORS.length] }} aria-hidden="true">{i + 1}</span>
						{step.tag ? <small className="zz-ph-road__tag">{step.tag}</small> : null}
						<h3>{step.title}</h3>
						<ul>{step.points.map((line) => <li key={line}>{line}</li>)}</ul>
						{step.notes ? step.notes.map(([label, text]) => <p key={label} className="zz-ph-road__note"><b>{label}:</b> {text}</p>) : null}
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

/* Học phí: tờ giấy cho từng hình thức học, giá theo buổi dạng số lớn, ưu đãi viết tay */
function Fees({ block }) {
	return (
		<Wrap band="lime" head={head(block)}>
			<div className="zz-ph-fees">
				{block.columns.map((col, i) => (
					<Reveal key={col.name} className="zz-ph-fee" delay={i * 110}>
						<span className="zz-ph-fee__label">{col.name}</span>
						{col.groups.map((group) => (
							<div key={group.name} className="zz-ph-fee__group">
								<h3>{group.name}</h3>
								<ul>{group.rows.map(([price, note]) => <li key={price}><strong>{price}</strong><span>{note}</span></li>)}</ul>
								{group.save ? <p className="zz-ph-fee__save">{group.save}</p> : null}
							</div>
						))}
					</Reveal>
				))}
			</div>
			<Reveal className="zz-ph-session">
				<h3>{block.perSession.name}</h3>
				<div>
					{block.perSession.rows.map(([range, price], i) => (
						<p key={range} style={{ '--c': COLORS[i % COLORS.length] }}><small>{range}</small><strong>{price}</strong></p>
					))}
				</div>
			</Reveal>
			<ul className="zz-ph-perks">{block.perks.map((line) => <li key={line}>{line}</li>)}</ul>
		</Wrap>
	);
}

/* Gói học phí: bong bóng giá hữu cơ, gói nổi bật to hơn */
function Plans({ block }) {
	return (
		<Wrap band={block.band || 'cyan'} head={head(block)}>
			<div className="zz-ph-plans">
				{block.items.map((plan, i) => (
					<Reveal key={plan.name} className={`zz-ph-plan${plan.highlight ? ' zz-ph-plan--hot' : ''}`} delay={i * 100} style={{ '--c': COLORS[i % COLORS.length] }}>
						{plan.highlight ? <em>Phổ biến nhất</em> : null}
						<small>{plan.name}</small>
						<strong>{plan.price}</strong>
						<span>{plan.unit}</span>
						<p>{plan.note}</p>
					</Reveal>
				))}
			</div>
		</Wrap>
	);
}

const RENDERERS = { bubbles: Bubbles, path: Path, numbers: Numbers, steps: Steps, results: Results, choice: Choice, sheets: Sheets, stickers: Stickers, tags: Tags, duo: Duo, story: Story, services: Services, process: Process, courses: Courses, schools: Schools, roadmap: Roadmap, fees: Fees, plans: Plans };

export default function ProgramBlock({ block, ...context }) {
	const Component = RENDERERS[block.type];

	return Component ? <Component block={block} {...context} /> : null;
}
