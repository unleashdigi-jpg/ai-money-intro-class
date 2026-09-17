import type { LandingContent } from '@/lib/intro-class/content';
import { Card, Check, Container, SectionTitle } from './ui';

export default function WhoShouldJoin({
  content,
}: {
  content: LandingContent['whoShouldJoin'];
}) {
  return (
    <section
      id="who"
      className="scroll-mt-20 border-t border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionTitle className="mx-auto max-w-2xl text-center">
          {content.headline}
        </SectionTitle>

        <ul className="mt-11 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {content.cards.map((card) => (
            <li key={card}>
              <Card className="flex h-full items-start gap-3">
                <Check className="mt-[0.3em] text-gold" />
                <span className="text-[0.96rem] leading-[1.75] text-cream sm:text-[1rem]">
                  {card}
                </span>
              </Card>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-2xl text-center">
          {content.closing.map((line) => (
            <p
              key={line}
              className="text-[1.02rem] font-semibold leading-[1.8] text-cream sm:text-lg"
            >
              {line}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
