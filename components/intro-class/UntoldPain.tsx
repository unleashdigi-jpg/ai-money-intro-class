import type { LandingContent } from '@/lib/intro-class/content';
import { Container, Lead, SectionTitle } from './ui';

export default function UntoldPain({
  content,
}: {
  content: LandingContent['pain'];
}) {
  return (
    <section
      id="pain"
      className="scroll-mt-20 border-t border-line/60 bg-ink-900 py-16 text-center sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl">

          {/* SECTION HEADLINE */}
          <SectionTitle>{content.headline}</SectionTitle>

          {/* EMPHASIS */}
          <p className="mx-auto mt-7 max-w-2xl text-balance text-[1.15rem] font-bold leading-[1.55] text-gold-light sm:mt-8 sm:text-[1.45rem] sm:leading-[1.55] lg:text-[1.85rem] lg:leading-[1.45]">
            {content.emphasis}
          </p>

          {/* COUNTER */}
          <div className="mx-auto mt-8 max-w-xl border-l-0 border-gold/40 pl-0 sm:mt-9">
            <ul className="space-y-1.5 text-[1rem] leading-[1.8] text-cream sm:text-lg">
              {content.counter.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <p className="mt-3 text-[1rem] font-semibold leading-[1.8] text-cream sm:text-lg">
              {content.counterTail}
            </p>
          </div>

          {/* SHIFT */}
          <div className="mx-auto mt-9 max-w-2xl space-y-2">
            {content.shift.map((line) => (
              <Lead key={line}>{line}</Lead>
            ))}
          </div>

          {/* QUESTIONS INTRO */}
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-mist">
            {content.questionsIntro}
          </p>

          {/* QUESTIONS */}
          <ul className="mx-auto mt-5 grid max-w-2xl gap-3 sm:grid-cols-2">
            {content.questions.map((question) => (
              <li
                key={question}
                className="rounded-xl border border-line/80 bg-ink-850 px-5 py-4 text-center text-[0.95rem] font-medium leading-[1.7] text-cream sm:text-base"
              >
                {question}
              </li>
            ))}
          </ul>

        </div>
      </Container>
    </section>
  );
}