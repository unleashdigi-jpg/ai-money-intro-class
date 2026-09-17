import type { Metadata } from 'next';

import { getLandingContent } from '@/lib/intro-class/content';

import Hero from '@/components/intro-class/Hero';
import UntoldPain from '@/components/intro-class/UntoldPain';
import Agitation from '@/components/intro-class/Agitation';
import Shift from '@/components/intro-class/Shift';
import UnexpectedGain from '@/components/intro-class/UnexpectedGain';
import MoneyPaths from '@/components/intro-class/MoneyPaths';
import IntroClass from '@/components/intro-class/IntroClass';
import BookSection from '@/components/intro-class/BookSection';
import Testimonials from '@/components/intro-class/Testimonials';
import Offer from '@/components/intro-class/Offer';
import WhoShouldJoin from '@/components/intro-class/WhoShouldJoin';
import AboutMentor from '@/components/intro-class/AboutMentor';
import Transformation from '@/components/intro-class/Transformation';
import FinalCta from '@/components/intro-class/FinalCta';
import Footer from '@/components/intro-class/Footer';
import StickyCta from '@/components/intro-class/StickyCta';

const content = getLandingContent('ml');

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  keywords: content.meta.keywords,
  alternates: {
    canonical: '/intro-class/ml',
    languages: {
      'ml-IN': '/intro-class/ml',
      // 'en-IN': '/intro-class/en',  ← enable once the English page is live
      'x-default': '/intro-class/ml',
    },
  },
  openGraph: {
    type: 'website',
    url: '/intro-class/ml',
    siteName: 'AI Money',
    locale: 'ml_IN',
    title: content.meta.title,
    description: content.meta.description,
    images: [
      {
        url: content.meta.ogImage,
        width: 1200,
        height: 630,
        alt: content.meta.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: content.meta.title,
    description: content.meta.description,
    images: [content.meta.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AiMoneyIntroClassMalayalamPage() {
  return (
    <main lang="ml">
      {/* 1 — HERO */}
      <Hero content={content.hero} cta={content.cta} />

      {/* 2 — UNTOLD PAIN */}
      <UntoldPain content={content.pain} />

      {/* 3 — AGITATION */}
      <Agitation content={content.agitation} />

      {/* 4 — THE SHIFT */}
      <Shift content={content.shift} />

      {/* 5 — UNEXPECTED GAIN */}
      <UnexpectedGain content={content.gain} />

      {/* 6 — AI MONEY PATHS (CTA follows) */}
      <MoneyPaths content={content.paths} cta={content.cta} />

      {/* 7 — INTRO CLASS */}
      <IntroClass content={content.introClass} cta={content.cta} />

      {/* 8 — WOW / DEMO SECTION INTENTIONALLY REMOVED — do not re-add */}

      {/* 9 — BOOK */}
      <BookSection content={content.book} cta={content.cta} />

      {/* 10 — TESTIMONIALS (sample placeholders — replace before publishing) */}
      <Testimonials content={content.testimonials} />

      {/* 11 — VALUE / OFFER */}
      <Offer content={content.offer} cta={content.cta} />

      {/* 12 — WHO SHOULD JOIN */}
      <WhoShouldJoin content={content.whoShouldJoin} />

      {/* 13 — ABOUT MENTOR */}
      <AboutMentor content={content.mentor} />

      {/* 14 — TRANSFORMATION */}
      <Transformation content={content.transformation} />

      {/* 15 — FINAL CTA */}
      <FinalCta content={content.finalCta} cta={content.cta} />

      <Footer content={content.footer} />

      {/* Spacer so the sticky mobile CTA never covers footer content */}
      <div aria-hidden="true" className="h-20 md:hidden" />

      {/* Mobile sticky CTA */}
      <StickyCta label={content.cta.join} />
    </main>
  );
}
