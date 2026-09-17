import type { LandingContent } from '@/lib/intro-class/content';
import CheckoutButton from './CheckoutButton';
import { Card, Container, SectionTitle, buttonPrimary } from './ui';

export default function MoneyPaths({
  content,
  cta,
}: {
  content: LandingContent['paths'];
  cta: LandingContent['cta'];
}) {
  return (
    <section
      id="paths"
      className="scroll-mt-20 border-t border-line/60 bg-ink-900 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionTitle className="mx-auto max-w-3xl text-center">
          {content.headline}
        </SectionTitle>

        <ul className="mt-11 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {content.cards.map((card) => (
            <li key={card.title}>
              <Card className="h-full">
                <h3 className="text-[1.05rem] font-bold leading-snug text-cream sm:text-lg">
                  {card.title}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-[1.8] text-mist sm:text-[0.95rem]">
                  {card.description}
                </p>
              </Card>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-11 max-w-2xl text-center">
          {content.closing.map((line) => (
            <p
              key={line}
              className="text-[1.02rem] leading-[1.85] text-mist sm:text-lg"
            >
              {line}
            </p>
          ))}
          <p className="mt-4 text-balance text-[1.2rem] font-bold leading-[1.6] text-cream sm:text-2xl">
            {content.closingQuestion}
          </p>

          <div className="mt-8 flex justify-center">
            <CheckoutButton className={buttonPrimary}>{cta.primary}</CheckoutButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
