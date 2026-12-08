'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FormEvent, useState } from 'react';

type Locale = 'en' | 'ml';
const content = {
  en: {
    eyebrow: 'A practical guide to the AI opportunity',
    headline: 'AI is changing the way we work, create and build businesses.',
    subhead: 'Understand the possibilities. Explore useful tools. Find ways to turn skills into value.',
    intro: 'Get the digital edition of AI MONEY — Inspiring Insights on AI Wealth Generation by Askar Usman.',
    button: 'Get my free book',
    free: 'FREE DIGITAL COPY',
    bookTitle: 'AI MONEY',
    bookSubtitle: 'Inspiring Insights on AI Wealth Generation',
    author: 'Written by Askar Usman',
    inside: 'What you will explore inside',
    topics: [
      ['Understand the AI shift', 'A practical introduction to AI, generative AI and automation.'],
      ['Find your AI opportunity', 'Explore how skills, market needs and useful solutions connect.'],
      ['Create value with AI', 'Discover ways to package AI-powered services and digital products.'],
      ['100 AI product ideas', 'Ideas to help you think about practical applications of AI.'],
      ['AI and the investment world', 'Explore how AI is influencing businesses and markets.'],
      ['100 practical prompts', 'Prompt ideas to help you explore and work with AI tools.'],
    ],
    audience: 'Made for curious builders',
    audienceText: 'Entrepreneurs, business owners, freelancers, creators, professionals and anyone curious about how AI may change their work.',
    formTitle: 'Get your free AI MONEY book',
    formText: 'Enter your details. We will send the book link to your email and WhatsApp.',
    name: 'First name',
    email: 'Email address',
    phone: 'WhatsApp number (include country code)',
    consent: 'I agree to receive the AI MONEY book by email and WhatsApp.',
    marketing: 'I would also like occasional AI tips and relevant product recommendations. I can opt out at any time.',
    privacy: 'Your details are used to deliver the book. Marketing messages are sent only if you opt in.',
    submit: 'Send me the free book',
    sending: 'Sending…',
    received: 'Your request has been received.',
    emailSent: 'Check your inbox for the book link.',
    whatsappSent: 'The book has also been sent to your WhatsApp.',
    whatsappPending: 'WhatsApp delivery is not connected yet. Please use the email link for now.',
    pending: 'Your details were saved, but book delivery is not fully configured yet.',
    required: 'Please agree to receive the book by email and WhatsApp.',
    invalidPhone: 'Enter a valid phone number with country code, e.g. +91 98765 43210.',
    error: 'We could not submit your request. Please try again.',
    download: 'Download the book',
    privacyLink: 'Privacy policy',
    disclaimer: 'This book is educational. It does not promise or guarantee income, investment returns or business results. Outcomes depend on your decisions, skills, effort and circumstances.',
    affiliate: 'Some recommendations may contain affiliate links. If you buy through them, AI MONEY may earn a commission at no extra cost to you.',
    footer: 'AI MONEY · Learn AI. Explore opportunities. Create value.',
  },
  ml: {
    eyebrow: 'AI സാധ്യതകളെ മനസ്സിലാക്കാനുള്ള പ്രായോഗിക ഗൈഡ്',
    headline: 'നാം ജോലി ചെയ്യുന്നതും സൃഷ്ടിക്കുന്നതും ബിസിനസ് വളർത്തുന്നതും AI മാറ്റിക്കൊണ്ടിരിക്കുന്നു.',
    subhead: 'പുതിയ സാധ്യതകൾ മനസ്സിലാക്കൂ. പ്രയോജനകരമായ ടൂളുകൾ പരിചയപ്പെടൂ. നിങ്ങളുടെ കഴിവുകൾ മൂല്യമാക്കി മാറ്റാനുള്ള വഴികൾ കണ്ടെത്തൂ.',
    intro: 'Askar Usman എഴുതിയ AI MONEY — Inspiring Insights on AI Wealth Generation എന്ന പുസ്തകത്തിന്റെ ഡിജിറ്റൽ കോപ്പി സൗജന്യമായി നേടൂ.',
    button: 'സൗജന്യ പുസ്തകം നേടാം',
    free: 'സൗജന്യ ഡിജിറ്റൽ കോപ്പി',
    bookTitle: 'AI MONEY',
    bookSubtitle: 'Inspiring Insights on AI Wealth Generation',
    author: 'രചയിതാവ്: Askar Usman',
    inside: 'ഈ പുസ്തകത്തിൽ പരിചയപ്പെടുന്നത്',
    topics: [
      ['AI മാറ്റം മനസ്സിലാക്കാം', 'AI, Generative AI, Automation എന്നിവയുടെ പ്രായോഗിക ആമുഖം.'],
      ['നിങ്ങളുടെ AI അവസരം കണ്ടെത്താം', 'കഴിവുകൾ, വിപണി ആവശ്യങ്ങൾ, പ്രയോജനകരമായ പരിഹാരങ്ങൾ എന്നിവ തമ്മിലുള്ള ബന്ധം.'],
      ['AI ഉപയോഗിച്ച് മൂല്യം സൃഷ്ടിക്കാം', 'AI സേവനങ്ങളും ഡിജിറ്റൽ ഉൽപ്പന്നങ്ങളും രൂപപ്പെടുത്താനുള്ള വഴികൾ.'],
      ['100 AI ഉൽപ്പന്ന ആശയങ്ങൾ', 'AIയുടെ പ്രായോഗിക ഉപയോഗങ്ങളെക്കുറിച്ച് ചിന്തിക്കാൻ സഹായിക്കുന്ന ആശയങ്ങൾ.'],
      ['AIയും നിക്ഷേപ ലോകവും', 'ബിസിനസുകളിലും വിപണികളിലും AIയുടെ സ്വാധീനം.'],
      ['100 പ്രായോഗിക prompts', 'AI ടൂളുകൾ കൂടുതൽ ഫലപ്രദമായി ഉപയോഗിക്കാൻ സഹായിക്കുന്ന prompts.'],
    ],
    audience: 'പുതിയ കാര്യങ്ങൾ നിർമ്മിക്കാൻ താൽപര്യമുള്ളവർക്ക്',
    audienceText: 'സംരംഭകർ, ബിസിനസ് ഉടമകൾ, ഫ്രീലാൻസർമാർ, കണ്ടന്റ് ക്രിയേറ്റർമാർ, പ്രൊഫഷണലുകൾ, AIയുടെ മാറ്റങ്ങൾ അറിയാൻ ആഗ്രഹിക്കുന്നവർ.',
    formTitle: 'സൗജന്യ AI MONEY പുസ്തകം നേടൂ',
    formText: 'വിവരങ്ങൾ നൽകൂ. പുസ്തകത്തിന്റെ ലിങ്ക് ഇമെയിലിലും WhatsApp-ലും അയയ്ക്കും.',
    name: 'പേര്',
    email: 'ഇമെയിൽ വിലാസം',
    phone: 'WhatsApp നമ്പർ (രാജ്യകോഡ് ഉൾപ്പെടെ)',
    consent: 'AI MONEY പുസ്തകം ഇമെയിലിലും WhatsApp-ലും സ്വീകരിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു.',
    marketing: 'AI ടിപ്പുകളും പ്രസക്തമായ ഉൽപ്പന്ന നിർദ്ദേശങ്ങളും ഇടയ്ക്കിടെ ലഭിക്കാൻ താൽപര്യമുണ്ട്. എപ്പോൾ വേണമെങ്കിലും ഒഴിവാകാം.',
    privacy: 'പുസ്തകം അയയ്ക്കുന്നതിനാണ് നിങ്ങളുടെ വിവരങ്ങൾ ഉപയോഗിക്കുന്നത്. മാർക്കറ്റിംഗ് സന്ദേശങ്ങൾ നിങ്ങൾ സമ്മതിച്ചാൽ മാത്രമേ അയയ്ക്കൂ.',
    submit: 'സൗജന്യ പുസ്തകം അയയ്ക്കൂ',
    sending: 'അയയ്ക്കുന്നു…',
    received: 'നിങ്ങളുടെ അഭ്യർത്ഥന ലഭിച്ചു.',
    emailSent: 'പുസ്തക ലിങ്കിനായി ഇമെയിൽ പരിശോധിക്കൂ.',
    whatsappSent: 'പുസ്തകം WhatsApp-ലും അയച്ചിട്ടുണ്ട്.',
    whatsappPending: 'WhatsApp ഡെലിവറി ഇപ്പോൾ സജ്ജീകരിച്ചിട്ടില്ല. ഇമെയിലിലെ ലിങ്ക് ഉപയോഗിക്കൂ.',
    pending: 'നിങ്ങളുടെ വിവരങ്ങൾ ലഭിച്ചു. പുസ്തക ഡെലിവറി പൂർണ്ണമായി സജ്ജീകരിച്ചിട്ടില്ല.',
    required: 'പുസ്തകം ഇമെയിലിലും WhatsApp-ലും സ്വീകരിക്കാൻ സമ്മതം നൽകണം.',
    invalidPhone: 'രാജ്യകോഡ് ഉൾപ്പെടെയുള്ള ശരിയായ ഫോൺ നമ്പർ നൽകൂ. ഉദാ: +91 98765 43210.',
    error: 'അഭ്യർത്ഥന അയയ്ക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കൂ.',
    download: 'പുസ്തകം ഡൗൺലോഡ് ചെയ്യൂ',
    privacyLink: 'സ്വകാര്യതാ നയം',
    disclaimer: 'ഈ പുസ്തകം പഠനാവശ്യത്തിനുള്ളതാണ്. വരുമാനം, നിക്ഷേപ ലാഭം, ബിസിനസ് ഫലം എന്നിവയ്ക്ക് ഉറപ്പുനൽകുന്നില്ല. ഫലങ്ങൾ നിങ്ങളുടെ തീരുമാനങ്ങൾ, കഴിവുകൾ, പരിശ്രമം, സാഹചര്യങ്ങൾ എന്നിവയെ ആശ്രയിച്ചിരിക്കുന്നു.',
    affiliate: 'ചില ഉൽപ്പന്ന നിർദ്ദേശങ്ങളിൽ affiliate links ഉണ്ടായേക്കാം. അവ വഴി വാങ്ങുമ്പോൾ നിങ്ങൾക്ക് അധിക ചെലവില്ലാതെ AI MONEY-ക്ക് കമ്മീഷൻ ലഭിക്കാം.',
    footer: 'AI MONEY · AI പഠിക്കൂ. അവസരങ്ങൾ കണ്ടെത്തൂ. മൂല്യം സൃഷ്ടിക്കൂ.',
  },
} as const;

export default function AiMoneyLeadMagnet({ locale }: { locale: Locale }) {
  const t = content[locale];
  const other = locale === 'en' ? '/ml-1' : '/eng-1';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bookConsent, setBookConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [startedAt] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{emailSent?: boolean; whatsappSent?: boolean; downloadUrl?: string} | null>(null);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!bookConsent) { setError(t.required); return; }
    const normalizedPhone = phone.replace(/[\s()-]/g, '');
    if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) { setError(t.invalidPhone); return; }
    setBusy(true);
    try {
      const qs = new URLSearchParams(window.location.search);
      const response = await fetch('/api/book-leads', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          firstName: name, email, phone: normalizedPhone, language: locale,
          bookConsent, marketingConsent, website, startedAt,
          utmSource: qs.get('utm_source'), utmMedium: qs.get('utm_medium'),
          utmCampaign: qs.get('utm_campaign'), referrer: document.referrer || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || t.error);
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : t.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main lang={locale === 'ml' ? 'ml' : 'en'} className="min-h-screen overflow-hidden bg-[#070b12] text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-cyan-400/10 blur-[110px]" />
        <div className="absolute -right-40 top-[30rem] h-[32rem] w-[32rem] rounded-full bg-amber-300/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>
      <header className="relative z-10 border-b border-white/10 bg-[#070b12]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="text-lg font-black tracking-[.12em]">AI <span className="text-amber-300">MONEY</span></a>
          <Link href={other} hrefLang={locale === 'en' ? 'ml' : 'en'} className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-amber-200 hover:bg-white/5">
            {locale === 'en' ? 'മലയാളം' : 'English'}
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2 text-xs font-bold text-amber-200"><span className="h-2 w-2 rounded-full bg-amber-300"/>{t.eyebrow}</p>
          <h1 className="text-balance text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-[3.6rem]">{t.headline}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">{t.subhead}</p>
          <p className="mt-5 max-w-xl leading-7 text-slate-400">{t.intro}</p>
          <a href="#get-book" className="mt-8 inline-flex items-center gap-3 rounded-full bg-amber-300 px-7 py-4 font-extrabold text-slate-950 shadow-lg shadow-amber-300/15 transition hover:-translate-y-0.5 hover:bg-amber-200">{t.button}<span aria-hidden="true">→</span></a>
          <p className="mt-4 text-xs font-bold uppercase tracking-[.18em] text-slate-500">{t.free}</p>
        </div>
        <div className="relative mx-auto w-full max-w-[510px]">
          <div className="absolute inset-8 rounded-full bg-cyan-300/10 blur-3xl"/>
          <div className="relative grid grid-cols-[1fr_.72fr] items-center gap-4 rounded-[2rem] border border-white/10 bg-white/[.045] p-4 shadow-2xl backdrop-blur-sm sm:p-7">
            <div className="relative aspect-[.82] overflow-hidden rounded-xl bg-slate-900 shadow-2xl">
              <Image src="/images/ai-money-book-cover.png" alt="AI MONEY — Inspiring Insights on AI Wealth Generation by Askar Usman" fill priority sizes="(max-width: 640px) 55vw, 260px" className="object-cover"/>
            </div>
            <div className="space-y-5">
              <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4"><p className="text-xs font-black uppercase tracking-widest text-amber-200">{t.bookTitle}</p><p className="mt-2 text-sm leading-6 text-slate-200">{t.bookSubtitle}</p></div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4"><p className="text-xs text-slate-500">{t.author}</p><p className="mt-1 font-bold">Askar Usman</p></div>
              <p className="text-xs font-semibold text-emerald-300">✓ {t.free}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/10 bg-white/[.025] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-amber-300">{t.inside}</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{t.bookTitle}: {t.bookSubtitle}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.topics.map(([title, description], i) => <article key={title} className="rounded-2xl border border-white/10 bg-[#0c1420] p-6 transition hover:border-amber-300/30"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300/10 text-sm font-black text-amber-300">0{i+1}</span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-cyan-300/[.08] via-white/[.025] to-amber-300/[.07] p-7 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <h2 className="text-3xl font-extrabold">{t.audience}</h2><p className="text-lg leading-8 text-slate-300">{t.audienceText}</p>
        </div>
      </section>

      <section id="get-book" className="relative z-10 scroll-mt-8 px-5 pb-20 pt-4 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div className="lg:pt-8"><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-300">{t.free}</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{t.formTitle}</h2><p className="mt-5 text-base leading-8 text-slate-400">{t.formText}</p><p className="mt-7 rounded-2xl border border-white/10 bg-white/[.035] p-4 text-sm leading-7 text-slate-400">{t.privacy}</p></div>
          <div className="rounded-[2rem] border border-white/10 bg-[#0d1521] p-6 shadow-2xl sm:p-9">
            {result ? <div role="status" aria-live="polite" className="py-5"><span className="text-3xl text-emerald-300">✓</span><h3 className="mt-5 text-2xl font-extrabold">{t.received}</h3><p className="mt-3 text-slate-300">{result.emailSent ? t.emailSent : t.pending}</p><p className="mt-2 text-sm text-slate-400">{result.whatsappSent ? t.whatsappSent : t.whatsappPending}</p>{result.downloadUrl && <a href={result.downloadUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-amber-300 px-6 py-3 font-bold text-slate-950">{t.download}</a>}</div> : <form onSubmit={submit} className="space-y-5">
              <div><label htmlFor="name" className="mb-2 block text-sm font-semibold">{t.name}</label><input id="name" name="name" autoComplete="given-name" required maxLength={80} value={name} onChange={e=>setName(e.target.value)} className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3.5 text-white outline-none focus:border-amber-300" /></div>
              <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">{t.email}</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3.5 text-white outline-none focus:border-amber-300"/></div>
              <div><label htmlFor="phone" className="mb-2 block text-sm font-semibold">{t.phone}</label><input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={20} value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210" className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3.5 text-white outline-none focus:border-amber-300"/></div>
              <div className="hidden" aria-hidden="true"><label htmlFor="website">Leave empty</label><input id="website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-300"><input type="checkbox" required checked={bookConsent} onChange={e=>setBookConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-amber-300"/><span>{t.consent}</span></label>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-400"><input type="checkbox" checked={marketingConsent} onChange={e=>setMarketingConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-amber-300"/><span>{t.marketing}</span></label>
              {error && <p role="alert" className="rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}
              <button type="submit" disabled={busy} className="w-full rounded-full bg-amber-300 px-6 py-4 font-extrabold text-slate-950 transition hover:bg-amber-200 disabled:opacity-60">{busy ? t.sending : t.submit} →</button>
              <p className="text-center text-xs leading-6 text-slate-500">{t.privacy} <Link href="/privacy" className="font-semibold text-amber-200 underline underline-offset-4">{t.privacyLink}</Link></p>
            </form>}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs leading-6 text-slate-500 sm:flex-row sm:justify-between"><p className="font-semibold text-slate-300">{t.footer}</p><div className="max-w-2xl space-y-2 sm:text-right"><p>{t.disclaimer}</p><p>{t.affiliate}</p><Link href="/privacy" className="font-semibold text-amber-200 underline underline-offset-4">{t.privacyLink}</Link></div></div></footer>
    </main>
  );
}
