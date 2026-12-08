import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Payload = { firstName?: string; email?: string; phone?: string; language?: 'en'|'ml'; bookConsent?: boolean; marketingConsent?: boolean; website?: string; startedAt?: number; utmSource?: string|null; utmMedium?: string|null; utmCampaign?: string|null; referrer?: string|null };
const response = (body: object, status=200) => NextResponse.json(body,{status,headers:{'Cache-Control':'no-store'}});
const clean = (v: unknown, n=200) => typeof v === 'string' ? v.trim().slice(0,n) || null : null;
async function sendEmail(to:string, name:string, url:string, lang:'en'|'ml') {
 const key=process.env.RESEND_API_KEY, from=process.env.AI_MONEY_FROM_EMAIL; if(!key||!from) return false;
 const ml=lang==='ml'; const subject=ml?'നിങ്ങളുടെ AI MONEY പുസ്തകം തയ്യാറാണ്':'Your free AI MONEY book is ready';
 const intro=ml?'AI MONEY ഡിജിറ്റൽ പുസ്തകം ഇവിടെ നിന്ന് നേടാം:':'Your digital copy of AI MONEY is ready. Download it here:';
 const button=ml?'പുസ്തകം ഡൗൺലോഡ് ചെയ്യൂ':'Download your book';
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],subject,html:`<div style="font-family:Arial,sans-serif;background:#0b1220;color:#e8edf5;padding:32px"><div style="max-width:560px;margin:auto;padding:30px;border:1px solid #293447;border-radius:18px"><p style="color:#f3c85b;font-weight:bold;letter-spacing:2px">AI MONEY</p><h2>${ml?'നമസ്കാരം':'Hi'} ${name},</h2><p>${intro}</p><p style="margin:28px 0"><a href="${url}" style="background:#f3c85b;color:#111827;text-decoration:none;font-weight:bold;padding:15px 24px;border-radius:30px">${button}</a></p><small style="color:#94a3b8">${ml?'ഈ പുസ്തകം പഠനാവശ്യത്തിനുള്ളതാണ്. വരുമാനമോ നിക്ഷേപ ലാഭമോ ഉറപ്പുനൽകുന്നില്ല.':'This book is educational and does not guarantee income or investment returns.'}</small></div></div>`})}); return r.ok;
}
async function sendWhatsApp(to:string,url:string,lang:'en'|'ml') {
 const token=process.env.WHATSAPP_ACCESS_TOKEN, id=process.env.WHATSAPP_PHONE_NUMBER_ID, template=process.env.WHATSAPP_TEMPLATE_NAME;
 if(!token||!id||!template) return false;
 const version=process.env.WHATSAPP_API_VERSION||'v23.0'; const code=process.env.WHATSAPP_TEMPLATE_LANGUAGE||(lang==='ml'?'ml':'en_US');
 const r=await fetch(`https://graph.facebook.com/${version}/${id}/messages`,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify({messaging_product:'whatsapp',to:to.replace(/^\\+/,''),type:'template',template:{name:template,language:{code},components:[{type:'body',parameters:[{type:'text',text:url}]}]}})}); return r.ok;
}
export async function POST(req:Request) {
 try {
  const p=(await req.json()) as Payload;
  if(clean(p.website)) return response({ok:true});
  if(!p.startedAt||Date.now()-p.startedAt<2500) return response({message:'Please try again.'},400);
  const firstName=clean(p.firstName,80), email=clean(p.email,254)?.toLowerCase(), phone=clean(p.phone,20), language=p.language==='ml'?'ml':'en';
  if(!firstName||!email||!phone||!p.bookConsent) return response({message:'Please complete the required fields and consent.'},400);
  if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return response({message:'Enter a valid email address.'},400);
  if(!/^\\+[1-9]\\d{7,14}$/.test(phone)) return response({message:'Enter a valid WhatsApp number with country code.'},400);
  const supabase=process.env.SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY, bookUrl=process.env.AI_MONEY_BOOK_URL;
  if(!supabase||!key) return response({message:'Lead capture is being configured. Please try again shortly.'},503);
  const saved=await fetch(`${supabase.replace(/\\/$/,'')}/rest/v1/ai_money_book_leads`,{method:'POST',headers:{apikey:key,Authorization:`Bearer ${key}`,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({first_name:firstName,email,whatsapp_phone:phone,language,book_delivery_consent:true,marketing_consent:Boolean(p.marketingConsent),consented_at:new Date().toISOString(),source:'ai-money-landing-page',utm_source:clean(p.utmSource,120),utm_medium:clean(p.utmMedium,120),utm_campaign:clean(p.utmCampaign,120),referrer:clean(p.referrer,500)})});
  if(!saved.ok){console.error('AI Money lead save failed',saved.status,(await saved.text()).slice(0,300));return response({message:'We could not save your details. Please try again.'},502);}
  if(!bookUrl||!/^https:\\/\\//i.test(bookUrl)) return response({ok:true,emailSent:false,whatsappSent:false},202);
  const [emailSent,whatsappSent]=await Promise.all([sendEmail(email,firstName,bookUrl,language).catch(e=>{console.error('Email failed',e);return false;}),sendWhatsApp(phone,bookUrl,language).catch(e=>{console.error('WhatsApp failed',e);return false;})]);
  return response({ok:true,emailSent,whatsappSent,downloadUrl:bookUrl},202);
 } catch(e){console.error('AI Money lead API error',e);return response({message:'Something went wrong. Please try again.'},500);}
}
