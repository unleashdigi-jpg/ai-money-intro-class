import { BOOK_CONFIG, PAYMENT_CONFIG } from '@/lib/intro-class/config';
import type { LandingContent } from '@/lib/intro-class/content';
import CheckoutButton from './CheckoutButton';
import { Check, Container, SectionTitle, buttonPrimary } from './ui';

export default function Offer({
  content,
  cta,
}: {
  content: LandingContent['offer'];
  cta: LandingContent['cta'];
}) {
  return (
    <section
      id="join"
      className="scroll-mt-20 border-t border-line/60 bg-ink-900 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionTitle className="mx-auto max-w-2xl text-center">
          {content.headline}
        </SectionTitle>

        <div className="mx-auto mt-11 max-w-xl rounded-3xl border border-gold/30 bg-gradient-to-b from-ink-850 to-ink-900 p-6 text-center shadow-[0_30px_80px_-50px_rgba(233,180,76,0.55)] sm:p-9">
          <ul className="space-y-3">
            {content.items.map((item) => (
              <li
                key={item}
                className="flex items-center justify-center gap-3 text-[1.05rem] font-semibold leading-[1.6] text-cream sm:text-lg"
              >
                <Check className="text-gold" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-line/70 pt-7">
            <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-mist">
              {content.amazonLabel}
            </p>
            <p className="mt-1.5 text-[1.05rem] font-semibold text-mist line-through decoration-mist/50 sm:text-lg">
              {BOOK_CONFIG.amazonPrice}
            </p>

            <p className="mt-6 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-gold">
              {content.offerLabel}
            </p>

            <p className="mt-2 text-[3.25rem] font-bold leading-none tracking-tight text-cream sm:text-[4rem]">
              {PAYMENT_CONFIG.displayPrice}
            </p>

            <p className="mt-3 text-[0.9rem] text-mist sm:text-[0.95rem]">
              {content.priceNote}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <CheckoutButton className={buttonPrimary}>{cta.join}</CheckoutButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
