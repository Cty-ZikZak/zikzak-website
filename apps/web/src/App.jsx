import React from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import ScrollToTop from '@/components/ScrollToTop';
import LiquidLens from '@/site/components/LiquidLens.jsx';
import CustomSiteCode from '@/components/builder/CustomSiteCode';
import CookieConsent from '@/components/builder/CookieConsent';
import WhatsAppBubble from '@/components/builder/WhatsAppBubble';
import HinhHoaChiPage_system_z2CYaF from "@/pages/builder/hinh-hoa-chi/HinhHoaChiPage";
import KhoaAfterEffectsPage_system_z3BfB7 from "@/pages/builder/khoa-after-effects/KhoaAfterEffectsPage";
import TrangTriMauPage_system_z6lode from "@/pages/builder/trang-tri-mau/TrangTriMauPage";
import KhoaPremierPage_system_z7Ferm from "@/pages/builder/khoa-premier/KhoaPremierPage";
import GdKhoaChuyenSauPage_system_zASZ_x from "@/pages/builder/gd-khoa-chuyen-sau/GdKhoaChuyenSauPage";
import KhmPhThGiiGioDcMThutTiZikzakPage_system_zKf4dd from "@/pages/builder/khm-ph-th-gii-gio-dc-m-thut-ti-zikzak/KhmPhThGiiGioDcMThutTiZikzakPage";
import KhoaCanvaPage_system_zNqyRH from "@/pages/builder/khoa-canva/KhoaCanvaPage";
import KhoaVeProcreatePage_system_zO87Pm from "@/pages/builder/khoa-ve-procreate/KhoaVeProcreatePage";
import KhoaIndesignPage_system_zOPD35 from "@/pages/builder/khoa-indesign/KhoaIndesignPage";
import KhoaIllustrationPage_system_zQyil6 from "@/pages/builder/khoa-illustration/KhoaIllustrationPage";
import KhoaVeDigitalToanDienPage_system_zXKUGJ from "@/pages/builder/khoa-ve-digital-toan-dien/KhoaVeDigitalToanDienPage";
import KhoaVePhotoshopPage_system_zemG_W from "@/pages/builder/khoa-ve-photoshop/KhoaVePhotoshopPage";
import GdKhoaUxUiToanDienPage_system_zgCrnZ from "@/pages/builder/gd-khoa-ux-ui-toan-dien/GdKhoaUxUiToanDienPage";
import KhoaPhotoshopPage_system_zncVMJ from "@/pages/builder/khoa-photoshop/KhoaPhotoshopPage";
import KhoaCapcutPage_system_zoqgck from "@/pages/builder/khoa-capcut/KhoaCapcutPage";
import KhoaThietKeUiPage_system_zr6Jni from "@/pages/builder/khoa-thiet-ke-ui/KhoaThietKeUiPage";
import KhmPhThGiiNghThutCngZikzakPage_system_zytf_T from "@/pages/builder/khm-ph-th-gii-ngh-thut-cng-zikzak/KhmPhThGiiNghThutCngZikzakPage";
import HomePage from '@/site/pages/HomePage';
import ProgramPage from '@/site/pages/ProgramPage';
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
					{programPages.map((page) => (
						<Route key={page.path} path={page.path} element={<ProgramPage path={page.path} />} />
					))}
					<Route path="/khoa-hoc/:slug" element={<CoursePage />} />
					<Route path="/trien-lam" element={<GalleryPage />} />
					<Route path="/dang-ky" element={<RegisterPage />} />
					<Route path="/logo-dong" element={<LogoPage />} />
					<Route path="/tin-tuc" element={<NewsListPage />} />
					<Route path="/tin-tuc/:slug" element={<NewsArticlePage />} />
					{Object.entries(redirects).map(([from, to]) => (
						<Route key={from} path={from} element={<Navigate to={to} replace />} />
					))}
					<Route path={"/hinh-hoa-chi"} element={<HinhHoaChiPage_system_z2CYaF />} />
					<Route path={"/khoa-after-effects"} element={<KhoaAfterEffectsPage_system_z3BfB7 />} />
					<Route path={"/trang-tri-mau"} element={<TrangTriMauPage_system_z6lode />} />
					<Route path={"/khoa-premier"} element={<KhoaPremierPage_system_z7Ferm />} />
					<Route path={"/gd-khoa-chuyen-sau"} element={<GdKhoaChuyenSauPage_system_zASZ_x />} />
					<Route path={"/khm-ph-th-gii-gio-dc-m-thut-ti-zikzak"} element={<KhmPhThGiiGioDcMThutTiZikzakPage_system_zKf4dd />} />
					<Route path={"/khoa-canva"} element={<KhoaCanvaPage_system_zNqyRH />} />
					<Route path={"/khoa-ve-procreate"} element={<KhoaVeProcreatePage_system_zO87Pm />} />
					<Route path={"/khoa-indesign"} element={<KhoaIndesignPage_system_zOPD35 />} />
					<Route path={"/khoa-illustration"} element={<KhoaIllustrationPage_system_zQyil6 />} />
					<Route path={"/khoa-ve-digital-toan-dien"} element={<KhoaVeDigitalToanDienPage_system_zXKUGJ />} />
					<Route path={"/khoa-ve-photoshop"} element={<KhoaVePhotoshopPage_system_zemG_W />} />
					<Route path={"/gd-khoa-ux-ui-toan-dien"} element={<GdKhoaUxUiToanDienPage_system_zgCrnZ />} />
					<Route path={"/khoa-photoshop"} element={<KhoaPhotoshopPage_system_zncVMJ />} />
					<Route path={"/khoa-capcut"} element={<KhoaCapcutPage_system_zoqgck />} />
					<Route path={"/khoa-thiet-ke-ui"} element={<KhoaThietKeUiPage_system_zr6Jni />} />
					<Route path={"/khm-ph-th-gii-ngh-thut-cng-zikzak"} element={<KhmPhThGiiNghThutCngZikzakPage_system_zytf_T />} />
					<Route path="*" element={<NotFoundPage />} />
					</Routes>
				</Router>
			<Toaster />
		</TooltipProvider>
	);
}

export default App;
