import type { LandingContent } from '@/lib/intro-class/content';
import CheckoutButton from './CheckoutButton';
import { Container, buttonPrimary } from './ui';

export default function Hero({
  content,
  cta,
}: {
  content: LandingContent['hero'];
  cta: LandingContent['cta'];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-24">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(115%_75%_at_50%_-8%,rgba(233,180,76,0.16),transparent_62%)]" />

        <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:radial-gradient(66%_56%_at_50%_16%,black,transparent)]" />
      </div>

      <Container>
        <div className="mx-auto max-w-3xl min-w-0 text-center">

          {/* HEADER */}
          <div className="mb-7 sm:mb-9">
            <p className="text-[1.05rem] font-semibold leading-[1.8] text-mist sm:text-xl">
              എന്താണ് AI?
            </p>

            <p className="text-[1.05rem] font-semibold leading-[1.8] text-mist sm:text-xl">
              AI എന്നെ എങ്ങിനെ ബാധിക്കും?
            </p>
          </div>

          {/* MAIN HEADLINE */}
          <div className="mt-2 sm:mt-4">
            <h1 className="text-pretty font-extrabold tracking-tight">

              {/* AIയെ അറിയാന്‍ */}
              <span className="block text-[2.4rem] leading-[0.95] sm:text-5xl lg:text-[4rem]">
                <span className="text-gold-light">AI</span>
                <span className="text-cream">യെ അറിയാന്‍</span>
              </span>

              {/* AI Skill-നെ */}
              <span className="-mt-1 block text-[2.2rem] leading-[0.95] sm:-mt-1 sm:text-5xl lg:text-[3.7rem]">
                <span className="text-gold-light">AI Skill-നെ</span>
              </span>

              {/* പണമാക്കാന്‍ — Prominent Text */}
              <span className="-mt-1 block sm:-mt-1">
                <span className="text-[2.8rem] font-black leading-[0.95] tracking-tight text-cream sm:text-6xl lg:text-[4.5rem]">
                  പണമാക്കാന്‍
                </span>
              </span>

            </h1>
          </div>

          {/* AI MONEY MASTERY PROGRAM */}
          <div className="mt-12 sm:mt-16">
            <div className="mx-auto inline-flex max-w-full rounded-2xl border-2 border-gold px-5 py-3 shadow-[0_0_25px_rgba(233,180,76,0.18)] sm:rounded-3xl sm:px-9 sm:py-4">
              <p className="text-base font-extrabold leading-tight text-cream sm:text-xl lg:text-2xl">
                AI Money Mastery Program
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 flex flex-col items-center gap-3 sm:mt-6">
            <CheckoutButton className={buttonPrimary}>
              {cta.primary}
            </CheckoutButton>

            <p className="text-sm font-semibold text-mist sm:text-base">
              Start Your AI Money Journey Now
            </p>
          </div>

          {/* QUESTIONS AFTER CTA */}
          <div className="mt-9 border-t border-line/70 pt-8 sm:mt-11 sm:pt-9">
            <ul className="mx-auto max-w-xl space-y-2 text-[1.02rem] leading-[1.8] text-mist sm:text-lg">
              <li>
                AI കാരണം നിങ്ങളുടെ ജോലി പോകുമോ?
              </li>

              <li>
                നിങ്ങളുടെ Business-ന് എന്ത് സംഭവിക്കും?
              </li>

              <li>
                AI പഠിക്കാതെ നിങ്ങൾ പിന്നിലാകുമോ?
              </li>
            </ul>

            <p className="mx-auto mt-7 max-w-2xl text-pretty text-[1.1rem] font-bold leading-[1.75] text-gold-light sm:text-xl">
              അതോ... AI നിങ്ങൾക്ക് ഒരു പുതിയ അവസരം തുറക്കുകയാണോ?
            </p>
          </div>

        </div>
      </Container>

      {/* UNLEASH ACADEMY LOGO */}
      <div className="mx-auto mt-10 flex w-full justify-center sm:mt-16">
        <img
          src="/images/unleashacademy-logo.png"
          alt="Unleash Academy"
          className="h-auto w-[120px] max-w-full opacity-90 sm:w-[150px]"
        />
      </div>
    </section>
  );
}