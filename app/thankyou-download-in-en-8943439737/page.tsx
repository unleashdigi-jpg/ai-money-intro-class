import Image from 'next/image';

export default function ThankYouPage() {
  const bookDownloadUrl =
    'https://drive.google.com/uc?export=download&id=1ZWBPvuxJZTKukkNuyaLpsPHRRzk8brJM';

  return (
    <main className="min-h-screen bg-ink-950 text-white">
      <section className="border-b border-line/60">
        <div className="mx-auto max-w-4xl px-6 py-16 text-center sm:py-20">
          <div className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            AI MONEY
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Thank You for Joining AI Money
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Your Intro Class registration is confirmed.
            <br />
            Your AI Money Book is ready for you below.
          </p>
        </div>
      </section>

      <section className="px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="grid items-center gap-10 rounded-3xl border border-line/70 bg-ink-900 p-6 shadow-2xl sm:p-10 md:grid-cols-[260px_1fr]">
            
            <div className="mx-auto w-full max-w-[260px]">
              <Image
                src="/images/ai-money-book-cover.png"
                alt="AI Money Book by Askar Usman"
                width={600}
                height={800}
                className="h-auto w-full rounded-xl"
                priority
              />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-emerald-400">
                Your Bonus Book
              </p>

              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                AI MONEY
              </h2>

              <p className="mt-2 text-lg text-slate-300">
                Inspiring Insights on AI Wealth Generation
              </p>

              <p className="mt-5 leading-7 text-slate-400">
                By Askar Usman
              </p>

              <p className="mt-6 leading-7 text-slate-300">
                Explore practical insights on AI skills, opportunities,
                digital products, content, business, freelancing, marketing,
                tools and different ways to create value and explore
                monetization opportunities with AI.
              </p>

              <a
                href={bookDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-6 py-4 text-base font-bold text-ink-950 transition hover:bg-emerald-300 sm:w-auto"
              >
                Download AI Money Book →
              </a>

              <p className="mt-4 text-sm leading-6 text-slate-500">
                The book will open/download from Google Drive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-ink-900/50 px-6 py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            What Happens Next?
          </h2>

          <div className="mt-8 grid gap-5 text-left sm:grid-cols-3">
            <div className="rounded-2xl border border-line/60 bg-ink-900 p-6">
              <div className="text-2xl font-bold text-emerald-400">01</div>
              <h3 className="mt-3 font-semibold">Read the Book</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Start exploring the AI Money opportunities and ideas.
              </p>
            </div>

            <div className="rounded-2xl border border-line/60 bg-ink-900 p-6">
              <div className="text-2xl font-bold text-emerald-400">02</div>
              <h3 className="mt-3 font-semibold">Join the Intro Class</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Discover how AI skills can become practical income
                opportunities.
              </p>
            </div>

            <div className="rounded-2xl border border-line/60 bg-ink-900 p-6">
              <div className="text-2xl font-bold text-emerald-400">03</div>
              <h3 className="mt-3 font-semibold">Find Your AI Money Path</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Identify the opportunities that fit your skills and goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 text-center sm:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            AI MONEY
          </p>

          <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
            Learn AI. Create Value. Monetize.
          </h2>

          <p className="mt-4 leading-7 text-slate-400">
            Your AI Money journey starts here.
          </p>
        </div>
      </section>

      <footer className="border-t border-line/60 px-6 py-8">
        <div className="mx-auto max-w-5xl text-center text-sm text-slate-500">
          © {new Date().getFullYear()} AI Money. All rights reserved.
        </div>
      </footer>
    </main>
  );
}