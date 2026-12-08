import type { Metadata } from 'next';
import AiMoneyLeadMagnet from '@/components/ai-money/AiMoneyLeadMagnet';

export const metadata: Metadata = {
  title: 'Get the Free AI MONEY Book | Askar Usman',
  description: 'Get AI MONEY: Inspiring Insights on AI Wealth Generation by Askar Usman. Explore AI tools, opportunities, product ideas and practical prompts.',
  alternates: { canonical: '/eng-1', languages: { 'en-IN': '/eng-1', 'ml-IN': '/ml-1' } },
  openGraph: { title: 'Get the Free AI MONEY Book', description: 'Explore AI tools, opportunities and practical prompts.', url: '/eng-1', siteName: 'AI MONEY', type: 'website', images: ['/images/ai-money-book-cover.png'] },
  robots: { index: true, follow: true },
};
export default function EnglishAiMoneyPage() { return <AiMoneyLeadMagnet locale="en" />; }
