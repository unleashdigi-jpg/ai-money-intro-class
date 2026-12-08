import type { Metadata } from 'next';
import AiMoneyLeadMagnet from '@/components/ai-money/AiMoneyLeadMagnet';

export const metadata: Metadata = {
  title: 'Get the Free AI Money Book | AI Money by Askar Usman',
  description:
    'Explore AI tools, business opportunities, product ideas and practical prompts in AI MONEY: Inspiring Insights on AI Wealth Generation by Askar Usman. Get your free digital copy.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'AI MONEY',
    title: 'Get the Free AI Money Book',
    description:
      'A practical guide to understanding AI, discovering opportunities and exploring ways to create value with AI.',
    images: [
      {
        url: '/images/ai-money-book-cover.png',
        width: 681,
        height: 587,
        alt: 'AI MONEY — Inspiring Insights on AI Wealth Generation by Askar Usman',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Get the Free AI Money Book',
    description: 'Explore AI tools, business opportunities and practical prompts.',
    images: ['/images/ai-money-book-cover.png'],
  },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  return <AiMoneyLeadMagnet />;
}
