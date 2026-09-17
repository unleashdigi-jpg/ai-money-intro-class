import type { LandingContent } from '@/lib/intro-class/content';
import { ArrowRight, Container, Lead, SectionTitle } from './ui';

export default function UnexpectedGain({
  content,
}: {
  content: LandingContent['gain'];
}) {
  return (
    <section
      id="gain"
      className="scroll-mt-20 border-t border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionTitle>{content.headline}</SectionTitle>

          <Lead className="mt-6">{content.copy}</Lead>

          <p className="mt-9 text-sm font-semibold uppercase tracking-[0.16em] text-gold">
            {content.needIntro}
          </p>

          <ul className="mt-5 space-y-3">
            {content.needQuestions.map((question) => (
              <li
                key={question}
                className="flex items-center gap-3 text-[1.05rem] font-medium leading-[1.7] text-cream sm:text-lg"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 flex-none rounded-full bg-gold"
                />
                {question}
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border border-line/80 bg-ink-850 p-5 sm:p-8">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-4 sm:gap-x-4">
              {content.formula.map((step, index) => (
                <li key={step} className="flex items-center gap-2 sm:gap-4">
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-[0.82rem] font-bold uppercase tracking-[0.12em] text-gold-light sm:px-5 sm:text-sm">
                    {step}
                  </span>
                  {index < content.formula.length - 1 && (
                    <ArrowRight className="text-gold/50" />
                  )}
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-11 text-balance text-center text-[1.35rem] font-bold leading-[1.55] text-cream sm:text-2xl lg:text-[1.9rem]">
            {content.headlineEnd}
          </p>
        </div>
      </Container>
    </section>
  );
}
