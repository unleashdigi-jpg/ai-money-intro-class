import { BOOK_CONFIG, ASSETS } from '@/lib/intro-class/config';
import type { LandingContent } from '@/lib/intro-class/content';
import {
  Container,
  Lead,
  MediaFrame,
  SectionTitle,
  buttonSecondary,
} from './ui';

export default function BookSection({
  content,
  cta,
}: {
  content: LandingContent['book'];
  cta: LandingContent['cta'];
}) {
  const bookHref = BOOK_CONFIG.amazonUrl ?? '#join';
  const isExternal = Boolean(BOOK_CONFIG.amazonUrl);

  return (
    <section
      id="book"
      className="scroll-mt-20 border-t border-line/60 bg-ink-900 py-16 sm:py-20 lg:py-24"
    >
      <Container>

        {/* SECTION TITLE */}
        <div className="mx-auto max-w-4xl text-center">
          <SectionTitle>
            {content.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </SectionTitle>
        </div>

        {/* BOOK CONTENT */}
        <div className="mx-auto mt-11 grid max-w-5xl items-center gap-9 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14">
          <MediaFrame
            src={ASSETS.bookCover}
            alt="AI MONEY — Inspiring Insights on AI Wealth Generation, by Askar Usman"
            placeholderLabel="AI MONEY book cover — add /public/images/ai-money-book-cover.jpg and set ASSETS.bookCover"
            aspect="aspect-[2/3]"
            sizes="(min-width: 1024px) 300px, 70vw"
            className="mx-auto w-full max-w-[240px] lg:max-w-none"
          />

          <div>
            <h3 className="text-[1.6rem] font-bold leading-tight tracking-tight text-cream sm:text-3xl">
              {BOOK_CONFIG.title}
            </h3>

            <p className="mt-2 text-[0.98rem] leading-[1.7] text-gold-light sm:text-lg">
              {BOOK_CONFIG.subtitle}
            </p>

            <div className="mt-5 border-t border-line/70 pt-5">
              <p className="text-[1rem] font-semibold text-cream sm:text-lg">
                {BOOK_CONFIG.author}
              </p>

              <p className="mt-0.5 text-[0.9rem] text-mist">
                {BOOK_CONFIG.authorDesignation}
              </p>
            </div>

            <Lead className="mt-6">
              {content.description}
            </Lead>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-line/80 bg-ink-850 px-5 py-4">
              <span className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-mist">
                {content.amazonLabel}
              </span>

              <span className="text-[1.05rem] font-bold text-cream sm:text-lg">
                {BOOK_CONFIG.amazonPrice}
              </span>
            </div>

            <div className="mt-7">
              <a
                href={bookHref}
                {...(isExternal
                  ? {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    }
                  : {})}
                className={buttonSecondary}
              >
                {cta.book}
              </a>
            </div>
          </div>
        </div>

      </Container>
    </section>
  );
}