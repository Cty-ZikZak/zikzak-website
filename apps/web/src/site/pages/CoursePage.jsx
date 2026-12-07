import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import ProgramPage from './ProgramPage.jsx';
import { courseBySlug } from '../data/courses.js';
import { programById } from '../data/site.js';

/* Trang chi tiết khoá: chuyển dữ liệu khoá sang mẫu trang chương trình (cùng các khối, cùng phong cách) */
const toPage = (course) => {
	const related = course.related ? courseBySlug[course.related] : null;

	return {
		program: course.program,
		badge: programById[course.program]?.short || 'ZikZak Art',
		title: course.title,
		accent: course.badge,
		lead: course.lead,
		blocks: [
			{ type: 'stickers', band: 'lime', check: false, eyebrow: 'Thông tin lớp', title: 'Lớp học ở một cái nhìn', items: course.facts.map((fact) => `${fact.label}: ${fact.value}`) },
			{ type: 'numbers', eyebrow: 'Lợi ích', title: 'Học tại ZikZak, bé nhận được gì?', items: course.benefits.map((b) => ({ title: b.title, lines: [b.text] })) },
			{
				type: 'duo',
				band: 'cyan',
				eyebrow: 'Chương trình',
				title: 'Bé sẽ học gì?',
				items: [
					{ title: 'Nội dung học', lines: course.curriculum },
					course.format
						? { title: 'Hình thức học', lines: course.format }
						: { title: 'Thông tin lớp', lines: course.facts.map((fact) => `${fact.label}: ${fact.value}`) },
				],
			},
			...(course.levels?.length ? [{
				type: 'process',
				eyebrow: 'Lộ trình',
				title: 'Hành trình phát triển sáng tạo',
				items: course.levels.map((level) => ({ title: `${level.name} · ${level.title}`, text: level.text })),
			}] : []),
			...(course.pricing?.length ? [{ type: 'plans', eyebrow: 'Học phí', title: 'Chọn lịch học phù hợp', lead: course.pricingNote, items: course.pricing }] : []),
			...(related ? [{ type: 'courses', variant: 'mini', eyebrow: 'Có thể bạn quan tâm', title: `Xem ${related.badge.toLowerCase()}`, items: [{ name: `${related.title} · ${related.badge}`, to: `/khoa-hoc/${related.slug}` }] }] : []),
		],
	};
};

export default function CoursePage() {
	const { slug } = useParams();
	const course = courseBySlug[slug];

	return course ? <ProgramPage page={toPage(course)} /> : <Navigate to="/" replace />;
}
