import Image from 'next/image';

export const metadata = {
  title: 'Thank You | AI Money',
  description:
    'Thank you for joining the AI Money Intro Class. Download your AI Money Book.',
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-ink-950 text-cream">
      {/* Hero */}
      <section className="relative isolate overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
        {/* Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(115%_75%_at_50%_-8%,rgba(233,180,76,0.18),transparent_62%)]" />

          <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:radial-gradient(66%_56%_at_50%_16%,black,transparent)]" />
        </div>

        <div className="mx-auto w-full max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Brand */}
            <p className="text-[0.85rem] font-bold uppercase tracking-[0.3em] text-gold-light sm:text-sm">
              AI MONEY
            </p>

            <p className="mt-3 text-base font-semibold text-mist sm:text-lg">
              Monetize AI.
            </p>

            {/* Success */}
            <div className="mx-auto mt-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-gold/10 text-3xl text-gold-light">
              ✓
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-gold-light">
              Registration Successful
            </p>

            <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Thank You for Joining AI Money
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-[1.75] text-mist sm:text-xl">
              You have taken the first step towards discovering how AI skills
              can create new opportunities for you.
            </p>
          </div>

          {/* Book Card */}
          <div className="mx-auto mt-12 grid max-w-4xl items-center gap-10 rounded-3xl border border-line/80 bg-ink-900 p-6 shadow-2xl sm:p-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
            {/* Book */}
            <div className="mx-auto w-full max-w-[190px]">
              <Image
                src="/images/ai-money-book-cover.png"
                alt="AI MONEY — Inspiring Insights on AI Wealth Generation by Askar Usman"
                width={600}
                height={900}
                className="h-auto w-full rounded-lg shadow-xl"
                priority
              />
            </div>

            {/* Content */}
            <div className="text-center lg:text-left">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold-light">
                Your AI Money Book
              </p>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-cream sm:text-3xl">
                AI MONEY: Inspiring Insights on AI Wealth Generation
              </h2>

              <p className="mt-2 text-base font-semibold text-gold-light">
                By Askar Usman
              </p>

              <p className="mt-5 text-[1rem] leading-[1.8] text-mist sm:text-lg">
                Your AI Money Book is included with your Intro Class
                registration. Use it as your practical companion as you
                explore AI skills, opportunities, tools, business ideas and
                ways to create value with AI.
              </p>

              {/* Download Button */}
              <div className="mt-7">
                <a
                  href="/books/ai-money-standard.pdf"
                  download
                  className="inline-flex w-full items-center justify-center rounded-xl bg-gold px-7 py-4 text-base font-extrabold text-ink-950 shadow-[0_0_25px_rgba(233,180,76,0.2)] transition hover:brightness-110 sm:w-auto sm:text-lg"
                >
                  Download AI Money Book ↓
                </a>
              </div>

              <p className="mt-3 text-xs leading-5 text-mist/70">
                PDF format • Keep this book as your AI Money reference guide
              </p>
            </div>
          </div>

          {/* What Next */}
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="rounded-2xl border border-line/70 bg-ink-900 p-6 sm:p-8">
              <h2 className="text-center text-2xl font-bold text-cream sm:text-3xl">
                What happens next?
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-line/70 bg-ink-850 p-5 text-center">
                  <p className="text-2xl font-black text-gold-light">01</p>
                  <h3 className="mt-3 font-bold text-cream">
                    Read the Book
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-mist">
                    Start exploring the AI Money opportunity.
                  </p>
                </div>

                <div className="rounded-xl border border-line/70 bg-ink-850 p-5 text-center">
                  <p className="text-2xl font-black text-gold-light">02</p>
                  <h3 className="mt-3 font-bold text-cream">
                    Join the Intro Class
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-mist">
                    Discover how AI skills can become money-making skills.
                  </p>
                </div>

                <div className="rounded-xl border border-line/70 bg-ink-850 p-5 text-center">
                  <p className="text-2xl font-black text-gold-light">03</p>
                  <h3 className="mt-3 font-bold text-cream">
                    Find Your Opportunity
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-mist">
                    Identify where you can start using AI.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mentor */}
          <div className="mx-auto mt-12 max-w-3xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-gold/60">
              <Image
                src="/images/askar-usman.jpg"
                alt="Askar Usman"
                width={160}
                height={160}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-5 text-lg font-bold text-cream">
              Askar Usman
            </p>

            <p className="mt-1 text-sm text-gold-light">
              Chief Mentor & Author of AI Money
            </p>
          </div>

          {/* Support */}
          <div className="mx-auto mt-12 max-w-2xl border-t border-line/60 pt-8 text-center">
            <p className="text-sm leading-7 text-mist">
              Your registration details have been submitted through the
              payment process. Please keep this page available so you can
              download your book.
            </p>

            <p className="mt-5 text-sm font-semibold text-cream">
              Welcome to AI Money.
            </p>

            <p className="mt-2 text-sm font-semibold text-gold-light">
              Learn AI. Build with AI. Monetize AI.
            </p>
          </div>

          {/* Footer */}
          <footer className="mt-14 border-t border-line/60 pt-7 text-center">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.25em] text-cream">
              AI MONEY
            </p>

            <p className="mt-2 text-xs text-mist/60">
              © {new Date().getFullYear()} AI Money. All rights reserved.
            </p>
          </footer>
        </div>
      </section>
    </main>
  );
}