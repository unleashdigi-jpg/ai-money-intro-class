import type { LandingContent } from '@/lib/intro-class/content';
import { Container, SectionTitle } from './ui';

export default function Agitation({
  content,
}: {
  content: LandingContent['agitation'];
}) {
  return (
    <section
      id="agitation"
      className="scroll-mt-20 border-t border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionTitle>
            {content.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </SectionTitle>

          <p className="mt-8 text-[1.02rem] leading-[1.85] text-mist sm:text-lg">
            {content.intro}
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {content.list.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-line/70 bg-ink-850/70 px-4 py-3.5 text-[0.96rem] leading-[1.7] text-cream sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] h-1.5 w-1.5 flex-none rounded-full bg-gold"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-line/60 pt-10 text-center">
            <p className="text-[1.02rem] leading-[1.8] text-mist sm:text-lg">
              {content.still}
            </p>

            <p className="mt-5 text-balance text-[1.75rem] font-bold leading-[1.5] text-cream sm:text-4xl">
              {content.quote}
            </p>

            <p className="mt-4 text-[1.02rem] leading-[1.8] text-mist sm:text-lg">
              {content.stillTail}
            </p>

            <p className="mt-9 text-balance text-[1.5rem] font-bold leading-[1.5] text-gold sm:text-3xl lg:text-[2.35rem]">
              {content.statement}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
