import React from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import ScrollToTop from '@/components/ScrollToTop';
import LiquidLens from '@/site/components/LiquidLens.jsx';
import CustomSiteCode from '@/components/builder/CustomSiteCode';
import CookieConsent from '@/components/builder/CookieConsent';
import WhatsAppBubble from '@/components/builder/WhatsAppBubble';
import HomePage from '@/site/pages/HomePage';
import ProgramPage from '@/site/pages/ProgramPage';
import ComingSoonPage from '@/site/pages/ComingSoonPage';
import { programPages } from '@/site/data/programPages';
import CoursePage from '@/site/pages/CoursePage';
import GalleryPage from '@/site/pages/GalleryPage';
import RegisterPage from '@/site/pages/RegisterPage';
import NotFoundPage from '@/site/pages/NotFoundPage';
import LogoPage from '@/site/pages/LogoPage';
import NewsListPage from '@/site/pages/NewsListPage';
import NewsArticlePage from '@/site/pages/NewsArticlePage';
import { useViBinding } from '@/site/lib/useViBinding';
import '@/components/builder/styles/global.css';

// Đường dẫn cũ chuyển sang trang mới (giữ link đã chia sẻ trên mạng xã hội).
const redirects = {
	'/djang-ky-ngay': '/dang-ky',
	'/trien-lam-or-tranh-cua-hoc-vien': '/trien-lam',
	'/my-thuat-thieu-nhi-offline': '/khoa-hoc/my-thuat-thieu-nhi-offline',
	'/my-thuat-thieu-nhi-online': '/khoa-hoc/my-thuat-thieu-nhi-online',
	'/zikzak-shop': '/',
	'/product/:slug': '/',
};

function App() {
	useViBinding();

	return (
		<TooltipProvider>
				<Router basename={(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}>
					<ScrollToTop />
					<LiquidLens />
					<CustomSiteCode />
					<CookieConsent />
					<WhatsAppBubble />
					<Routes>
					<Route path="/" element={<HomePage />} />
					{programPages.filter((page) => page.path !== '/in-an').map((page) => ( // trang In ấn đang ẩn: dữ liệu giữ trong programPages.js
						<Route key={page.path} path={page.path} element={<ProgramPage path={page.path} />} />
					))}
					<Route path="/co-nho-mo-to" element={<ComingSoonPage title="Cọ Nhỏ Mơ To" />} />
					<Route path="/in-an" element={<ComingSoonPage title="In ấn" />} />
					<Route path="/zikzak-shop" element={<ComingSoonPage title="ZikZak Shop" />} />
					<Route path="/khoa-hoc/:slug" element={<CoursePage />} />
					<Route path="/trien-lam" element={<GalleryPage />} />
					<Route path="/dang-ky" element={<RegisterPage />} />
					<Route path="/logo-dong" element={<LogoPage />} />
					<Route path="/tin-tuc" element={<NewsListPage />} />
					<Route path="/tin-tuc/:slug" element={<NewsArticlePage />} />
					{Object.entries(redirects).map(([from, to]) => (
						<Route key={from} path={from} element={<Navigate to={to} replace />} />
					))}
					<Route path="*" element={<NotFoundPage />} />
					</Routes>
				</Router>
			<Toaster />
		</TooltipProvider>
	);
}

export default App;
