import type { LandingContent } from '@/lib/intro-class/content';
import { Card, Container, SectionTitle } from './ui';

export default function Shift({
  content,
}: {
  content: LandingContent['shift'];
}) {
  return (
    <section
      id="shift"
      className="scroll-mt-20 border-t border-line/60 bg-ink-900 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle>{content.headline}</SectionTitle>
          <div className="mt-5 space-y-1.5">
            {content.subLines.map((line) => (
              <p
                key={line}
                className="text-[1.02rem] leading-[1.85] text-mist sm:text-lg"
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        <ul className="mx-auto mt-11 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {content.cards.map((card) => (
            <li key={card.title}>
              <Card className="flex h-full flex-col items-center justify-center gap-1.5 py-7 text-center sm:py-9">
                <span className="text-[0.95rem] font-bold uppercase tracking-[0.18em] text-gold sm:text-base">
                  {card.title}
                </span>
                <span className="text-xs text-mist sm:text-sm">
                  {card.gloss}
                </span>
              </Card>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-11 max-w-2xl space-y-1.5 text-center">
          {content.closing.map((line) => (
            <p
              key={line}
              className="text-[1.05rem] font-semibold leading-[1.8] text-cream sm:text-xl"
            >
              {line}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
