import type { Metadata } from 'next';
import AiMoneyLeadMagnet from '@/components/ai-money/AiMoneyLeadMagnet';

export const metadata: Metadata = {
  title: 'സൗജന്യ AI MONEY പുസ്തകം | Askar Usman',
  description: 'Askar Usman എഴുതിയ AI MONEY പുസ്തകം സൗജന്യമായി നേടൂ. AI ടൂളുകൾ, അവസരങ്ങൾ, ഉൽപ്പന്ന ആശയങ്ങൾ, പ്രായോഗിക prompts എന്നിവ പരിചയപ്പെടൂ.',
  alternates: { canonical: '/ml-1', languages: { 'en-IN': '/eng-1', 'ml-IN': '/ml-1' } },
  openGraph: { title: 'സൗജന്യ AI MONEY പുസ്തകം', description: 'AI അവസരങ്ങളും ടൂളുകളും പ്രായോഗിക ആശയങ്ങളും പരിചയപ്പെടൂ.', url: '/ml-1', siteName: 'AI MONEY', type: 'website', images: ['/images/ai-money-book-cover.png'], locale: 'ml_IN' },
  robots: { index: true, follow: true },
};
export default function MalayalamAiMoneyPage() { return <AiMoneyLeadMagnet locale="ml" />; }
