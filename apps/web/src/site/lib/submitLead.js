/*
  Gửi form đăng ký tư vấn.
  - Mặc định: gửi về hệ thống zikzakedu.net (mục "Đăng ký học thử"); đổi địa chỉ bằng VITE_LEADS_URL.
  - Có biến môi trường VITE_FORM_WEBHOOK_URL (Google Sheets, Make, Zapier…): gửi về webhook đó.
*/
const LEADS_URL = import.meta.env.VITE_LEADS_URL || 'https://edutime-backend-h3tv.onrender.com/student-portal/leads';

export async function submitLead(data) {
	const webhookUrl = import.meta.env.VITE_FORM_WEBHOOK_URL;

	if (webhookUrl) {
		const response = await fetch(webhookUrl, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				formId: 'zikzak-lead',
				collectionName: 'leads',
				submittedAt: new Date().toISOString(),
				page: typeof window !== 'undefined' ? window.location.pathname : '',
				data,
			}),
		});

		if (!response.ok) {
			throw new Error(`Webhook HTTP ${response.status}`);
		}

		return;
	}

	const response = await fetch(LEADS_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ ...data, page: typeof window !== 'undefined' ? window.location.pathname : '' }),
	});

	if (!response.ok) {
		throw new Error(`Leads HTTP ${response.status}`);
	}
}
