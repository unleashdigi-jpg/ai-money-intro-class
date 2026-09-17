import type { LandingContent } from '@/lib/intro-class/content';
import { Container, SectionTitle } from './ui';

export default function Transformation({
  content,
}: {
  content: LandingContent['transformation'];
}) {
  return (
    <section
      id="transformation"
      className="scroll-mt-20 border-t border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionTitle>{content.headline}</SectionTitle>

          <ol className="mt-10 space-y-3">
            {content.steps.map((step, index) => (
              <li key={step}>
                <p className="text-balance text-[1.15rem] font-semibold leading-[1.6] text-cream sm:text-2xl">
                  {step}
                </p>
                {index < content.steps.length - 1 && (
                  <span aria-hidden="true" className="mt-3 block text-xl text-gold/60">
                    ↓
                  </span>
                )}
              </li>
            ))}
          </ol>

          <p className="mt-10 text-balance text-[1.05rem] font-semibold leading-[1.8] text-gold-light sm:text-xl">
            {content.closing}
          </p>
        </div>
      </Container>
    </section>
  );
}
