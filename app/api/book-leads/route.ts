import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Payload = {
  firstName?: string;
  email?: string;
  phone?: string;
  language?: 'en' | 'ml';
  bookConsent?: boolean;
  marketingConsent?: boolean;
  website?: string;
  startedAt?: number;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  referrer?: string | null;
};

const json = (body: object, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function clean(value: unknown, max = 200): string | null {
  if (typeof value !== 'string') return null;
  return value.trim().slice(0, max) || null;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char] || char);
}

async function sendEmail(to: string, firstName: string, bookUrl: string, language: 'en' | 'ml') {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.AI_MONEY_FROM_EMAIL;
  if (!key || !from) return false;

  const safeName = escapeHtml(firstName);
  const safeUrl = escapeHtml(bookUrl);
  const isMalayalam = language === 'ml';
  const subject = isMalayalam ? 'നിങ്ങളുടെ AI MONEY പുസ്തകം തയ്യാറാണ്' : 'Your free AI MONEY book is ready';
  const greeting = isMalayalam ? `നമസ്കാരം ${safeName},` : `Hi ${safeName},`;
  const intro = isMalayalam
    ? 'AI MONEY ഡിജിറ്റൽ പുസ്തകം ഇവിടെ നിന്ന് ഡൗൺലോഡ് ചെയ്യാം:'
    : 'Your digital copy of AI MONEY is ready. Download it using the link below:';
  const button = isMalayalam ? 'പുസ്തകം ഡൗൺലോഡ് ചെയ്യൂ' : 'Download your book';
  const note = isMalayalam
    ? 'ഈ പുസ്തകം പഠനാവശ്യത്തിനുള്ളതാണ്. വരുമാനമോ നിക്ഷേപ ലാഭമോ ഉറപ്പുനൽകുന്നില്ല.'
    : 'This book is educational and does not guarantee income or investment returns.';

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      html: `<!doctype html><html><body style="margin:0;background:#070b12;color:#e8edf5;font-family:Arial,sans-serif;padding:32px"><div style="max-width:560px;margin:auto;background:#101a28;border:1px solid #293447;border-radius:18px;padding:32px"><p style="color:#f3c85b;font-weight:bold;letter-spacing:2px">AI MONEY</p><h1 style="font-size:25px">${greeting}</h1><p style="line-height:1.7;color:#cbd5e1">${intro}</p><p style="margin:28px 0"><a href="${safeUrl}" style="display:inline-block;background:#f3c85b;color:#111827;text-decoration:none;font-weight:bold;padding:15px 24px;border-radius:30px">${button}</a></p><p style="font-size:12px;line-height:1.6;color:#94a3b8">${note}</p><p style="font-size:12px;color:#64748b">AI MONEY · Inspiring Insights on AI Wealth Generation · Askar Usman</p></div></body></html>`,
    }),
  });
  return response.ok;
}

async function sendWhatsApp(to: string, bookUrl: string, language: 'en' | 'ml') {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  if (!token || !phoneNumberId || !templateName) return false;

  const apiVersion = process.env.WHATSAPP_API_VERSION || 'v23.0';
  const templateLanguage = language === 'ml'
    ? (process.env.WHATSAPP_TEMPLATE_LANGUAGE_ML || 'ml')
    : (process.env.WHATSAPP_TEMPLATE_LANGUAGE_EN || 'en_US');

  const response = await fetch(
    `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: to.replace(/^\+/, ''),
        type: 'template',
        template: {
          name: templateName,
          language: { code: templateLanguage },
          components: [{
            type: 'body',
            parameters: [{ type: 'text', text: bookUrl }],
          }],
        },
      }),
    },
  );
  return response.ok;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Payload;

    // Honeypot and minimum completion time deter basic automated submissions.
    if (clean(payload.website, 200)) return json({ ok: true });
    if (!payload.startedAt || Date.now() - payload.startedAt < 2500) {
      return json({ message: 'Please try again.' }, 400);
    }

    const firstName = clean(payload.firstName, 80);
    const email = clean(payload.email, 254)?.toLowerCase();
    const phone = clean(payload.phone, 20);
    const language = payload.language === 'ml' ? 'ml' : 'en';

    if (!firstName || !email || !phone || payload.bookConsent !== true) {
      return json({ message: 'Please complete the required fields and consent.' }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ message: 'Enter a valid email address.' }, 400);
    }
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      return json({ message: 'Enter a valid WhatsApp number with country code.' }, 400);
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const bookUrl = process.env.AI_MONEY_BOOK_URL;

    if (!supabaseUrl || !serviceKey) {
      return json({ message: 'Lead capture is not configured yet. Please try again shortly.' }, 503);
    }
    if (!bookUrl || !/^https:\/\//i.test(bookUrl)) {
      return json({ message: 'Book delivery is not configured yet. Please try again shortly.' }, 503);
    }

    const saved = await fetch(
      `${supabaseUrl.replace(/\/$/, '')}/rest/v1/ai_money_book_leads`,
      {
        method: 'POST',
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          first_name: firstName,
          email,
          whatsapp_phone: phone,
          language,
          book_delivery_consent: true,
          marketing_consent: Boolean(payload.marketingConsent),
          consented_at: new Date().toISOString(),
          source: 'ai-money-landing-page',
          utm_source: clean(payload.utmSource, 120),
          utm_medium: clean(payload.utmMedium, 120),
          utm_campaign: clean(payload.utmCampaign, 120),
          referrer: clean(payload.referrer, 500),
        }),
      },
    );

    if (!saved.ok) {
      console.error('AI Money lead save failed:', saved.status, (await saved.text()).slice(0, 300));
      return json({ message: 'We could not save your details. Please try again.' }, 502);
    }

    const [emailSent, whatsappSent] = await Promise.all([
      sendEmail(email, firstName, bookUrl, language).catch((error) => {
        console.error('AI Money email delivery failed:', error);
        return false;
      }),
      sendWhatsApp(phone, bookUrl, language).catch((error) => {
        console.error('AI Money WhatsApp delivery failed:', error);
        return false;
      }),
    ]);

    return json({ ok: true, emailSent, whatsappSent, downloadUrl: bookUrl }, 202);
  } catch (error) {
    console.error('AI Money lead capture error:', error);
    return json({ message: 'Something went wrong. Please try again.' }, 500);
  }
}
