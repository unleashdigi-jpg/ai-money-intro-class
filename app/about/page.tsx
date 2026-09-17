/* eslint-disable react/no-unescaped-entities */
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ink-950 text-cream">
      {/* HERO */}
      <section className="border-b border-line/60 bg-ink-950 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-light">
            UNLEASH ACADEMY
          </p>

          <h1 className="mt-5 text-pretty text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Learn. Build. Monetize. Grow.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-8 text-mist sm:text-xl">
            Practical learning for the AI-powered digital economy.
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-8 text-cream/80 sm:text-lg">
            The world of work, business and income is changing rapidly.
            Unleash Academy helps individuals, entrepreneurs and businesses
            understand these changes, develop practical digital and AI skills,
            and turn those skills into real opportunities.
          </p>
        </div>
      </section>

      {/* WHY */}
      <section className="border-b border-line/60 bg-ink-900 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Why Unleash Academy?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-8 text-mist sm:text-lg">
            Technology is changing faster than traditional learning.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-pretty text-base leading-8 text-cream/80 sm:text-lg">
            AI, digital platforms, social media and new business models are
            creating opportunities that didn't exist a few years ago.
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-8 text-cream/80 sm:text-lg">
            But knowing that these opportunities exist is not enough.
          </p>

          <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {[
              'What to learn',
              'What to build',
              'How to use the tools',
              'Where the opportunities are',
              'How to create value',
              'How to turn skills into income',
              'How to grow sustainably',
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-line/70 bg-ink-850 px-5 py-4 text-center text-sm font-medium text-cream sm:text-base"
              >
                {item}
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-pretty text-xl font-bold leading-8 text-gold-light sm:text-2xl">
            That's what Unleash Academy is built for.
          </p>
        </div>
      </section>

      {/* WHAT WE TEACH */}
      <section className="border-b border-line/60 bg-ink-950 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            What We Teach
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                title: 'AI & AI Money',
                text: 'Learn how AI can be used to create value, develop skills, build products and discover new income opportunities.',
              },
              {
                title: 'Digital Marketing',
                text: 'Understand the systems behind customer acquisition, content, advertising, social media and digital growth.',
              },
              {
                title: 'Business & Entrepreneurship',
                text: 'Learn how to identify opportunities, develop offers and build practical digital businesses.',
              },
              {
                title: 'Content & Creator Economy',
                text: 'Turn ideas, knowledge and creativity into content, audiences and business opportunities.',
              },
              {
                title: 'Digital Growth',
                text: 'Understand how websites, data, attention, marketing and technology work together to create growth.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line/70 bg-ink-900 p-6 text-center"
              >
                <h3 className="text-xl font-bold text-gold-light">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-mist sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARN BY DOING */}
      <section className="border-b border-line/60 bg-ink-900 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Learn by Doing
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-mist sm:text-lg">
            We believe learning should lead to action.
          </p>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-cream/80 sm:text-lg">
            Unleash Academy focuses on practical education rather than
            learning for certificates alone.
          </p>

          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-3">
            {['Learn', 'Apply', 'Build', 'Test', 'Improve', 'Grow'].map(
              (item, index, array) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="rounded-full border border-gold/60 bg-ink-850 px-5 py-3 text-sm font-bold text-gold-light sm:text-base">
                    {item}
                  </span>

                  {index < array.length - 1 && (
                    <span className="hidden text-mist sm:block">→</span>
                  )}
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="border-b border-line/60 bg-ink-950 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            The UnleashDG Ecosystem
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-mist sm:text-lg">
            Unleash Academy is part of the wider UnleashDG digital growth
            ecosystem.
          </p>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['AI Money', 'Monetize AI'],
              ['DQ', 'Measure Your Digital Quotient'],
              ['Views', 'Buy & Sell Digital Views & Attention'],
              ['SalesMaker', 'Generate Sales'],
              ['KDeals', 'Killer Deals for You'],
              ['Academy', 'Learn to Unleash Growth'],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-line/70 bg-ink-900 p-5"
              >
                <h3 className="font-bold text-gold-light">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-mist">{text}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 text-lg font-bold text-cream sm:text-xl">
            Learn → Measure → Reach → Sell → Discover → Grow
          </p>
        </div>
      </section>

      {/* WHO */}
      <section className="border-b border-line/60 bg-ink-900 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Who Is It For?
          </h2>

          <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
            {[
              'Students and professionals',
              'Freelancers',
              'Content creators',
              'Entrepreneurs',
              'Small-business owners',
              'Marketing professionals',
              'People looking to develop new income skills',
              'Anyone who wants to understand the AI-powered digital economy',
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-line/70 bg-ink-850 px-5 py-4 text-sm text-cream sm:text-base"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="border-b border-line/60 bg-ink-950 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Our Philosophy
          </h2>

          <p className="mt-8 text-xl font-bold text-gold-light sm:text-2xl">
            You don't need to know everything.
          </p>

          <p className="mt-5 text-base leading-8 text-mist sm:text-lg">
            You need to know what matters, learn it quickly, apply it, and
            keep adapting.
          </p>

          <p className="mt-5 text-base leading-8 text-cream/80 sm:text-lg">
            Technology will continue to change.
          </p>

          <p className="mt-6 text-xl font-bold leading-8 text-cream sm:text-2xl">
            Your ability to learn, adapt and create value is what matters.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink-950 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Unleash Your Growth?
          </h2>

          <p className="mt-5 text-base leading-8 text-mist sm:text-lg">
            Explore our programs, tools and learning resources.
          </p>

          <p className="mt-6 text-xl font-bold text-gold-light sm:text-2xl">
            Learn. Build. Monetize. Grow.
          </p>

          <Link
            href="/intro-class/ml"
            className="mt-8 inline-flex rounded-xl bg-gold px-6 py-3 text-sm font-bold text-ink-950 transition-opacity hover:opacity-90"
          >
            Explore AI Money
          </Link>
        </div>
      </section>
    </main>
  );
}