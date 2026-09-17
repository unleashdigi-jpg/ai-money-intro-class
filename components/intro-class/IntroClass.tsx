import type { LandingContent } from '@/lib/intro-class/content';
import CheckoutButton from './CheckoutButton';
import {
  Check,
  Container,
  Eyebrow,
  Lead,
  SectionTitle,
  buttonPrimary,
} from './ui';

export default function IntroClass({
  content,
  cta,
}: {
  content: LandingContent['introClass'];
  cta: LandingContent['cta'];
}) {
  return (
    <section
      id="intro-class"
      className="scroll-mt-20 border-t border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-gold/25 bg-gradient-to-b from-ink-850 to-ink-900 p-6 sm:p-9 lg:p-11">
            <Eyebrow>{content.eyebrow}</Eyebrow>

            <SectionTitle>{content.headline}</SectionTitle>

            <div className="mt-5 space-y-1.5">
              {content.copy.map((line) => (
                <Lead key={line}>{line}</Lead>
              ))}
            </div>

            <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              {content.exploreTitle}
            </p>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {content.explore.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[0.96rem] leading-[1.75] text-cream sm:text-[1rem]"
                >
                  <Check className="mt-[0.35em] text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex justify-center sm:justify-start">
              <CheckoutButton className={buttonPrimary}>{cta.join}</CheckoutButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
