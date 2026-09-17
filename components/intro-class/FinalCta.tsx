import { PAYMENT_CONFIG } from '@/lib/intro-class/config';
import type { LandingContent } from '@/lib/intro-class/content';
import CheckoutButton from './CheckoutButton';
import { Container, buttonPrimary } from './ui';

export default function FinalCta({
  content,
  cta,
}: {
  content: LandingContent['finalCta'];
  cta: LandingContent['cta'];
}) {
  return (
    <section
      id="final-cta"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-line/60 bg-ink-950 py-16 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_110%,rgba(233,180,76,0.18),transparent_60%)]" />
      </div>

      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-[1.7rem] font-bold leading-[1.45] tracking-tight text-cream sm:text-4xl lg:text-[2.6rem]">
            {content.headline}
          </h2>

          <p className="mt-5 text-[1.05rem] leading-[1.85] text-mist sm:text-lg">
            {content.subheadline}
          </p>

          <p className="mt-6 text-balance text-[1.05rem] font-semibold leading-[1.8] text-gold-light sm:text-xl">
            {content.promise}
          </p>

          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-line/80 bg-ink-850/80 p-6">
            <ul className="space-y-1.5">
              {content.offerItems.map((item) => (
                <li
                  key={item}
                  className="text-[0.98rem] font-medium leading-[1.7] text-cream"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-[2.5rem] font-bold leading-none tracking-tight text-cream sm:text-[3rem]">
              {PAYMENT_CONFIG.displayPrice}
            </p>
          </div>

          <div className="mt-9 flex flex-col items-center gap-4">
            <CheckoutButton className={buttonPrimary}>{cta.finalJoin}</CheckoutButton>
            <p className="text-[0.8rem] leading-relaxed text-mist/80 sm:text-[0.85rem]">
              {content.reassurance}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
