import type { LandingContent } from '@/lib/intro-class/content';
import { Container } from './ui';

export default function Footer({
  content,
}: {
  content: LandingContent['footer'];
}) {
  return (
    <footer className="border-t border-line/60 bg-ink-950 pb-14 pt-14 sm:pb-16 sm:pt-16">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">

          {/* BRAND */}
          <div>
            <p className="text-[1.05rem] font-bold uppercase tracking-[0.28em] text-cream">
              AI MONEY
            </p>

            <p className="mt-3 text-[0.92rem] text-mist">
              {content.tagline}
            </p>
          </div>

          {/* FOOTER LINKS */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:max-w-2xl">

              {content.links.map((link) => {
                const isBookLink =
                  link.label === 'Buy AI Money Book from Amazon';

                const isExternal = link.href.startsWith('http');

                return (
                  <li
                    key={link.href}
                    className={isBookLink ? 'basis-full text-center lg:text-left' : ''}
                  >
                    <a
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className={
                        isBookLink
                          ? 'inline-block text-[0.9rem] font-semibold text-gold-light transition-colors hover:text-cream'
                          : 'text-[0.9rem] text-mist transition-colors hover:text-gold-light'
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}

            </ul>

            {/* AMAZON AFFILIATE DISCLOSURE */}
            <p className="mt-2 max-w-md text-[0.65rem] leading-4 text-mist/60">
              As an Amazon Associate, I earn from qualifying purchases.
            </p>
          </nav>

          {/* LANGUAGE */}
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-mist/70">
              Language
            </p>

            <ul className="mt-3 flex items-center gap-3">
              {content.languages.map((language) => (
                <li key={language.label}>
                  <a
                    href={language.href}
                    hrefLang={language.href.endsWith('/en') ? 'en' : 'ml'}
                    aria-current={language.active ? 'true' : undefined}
                    className={`text-[0.9rem] transition-colors ${
                      language.active
                        ? 'font-semibold text-cream'
                        : 'text-mist hover:text-gold-light'
                    }`}
                  >
                    {language.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* COPYRIGHT */}
        <p className="mt-12 border-t border-line/60 pt-7 text-[0.78rem] text-mist/60">
          © {new Date().getFullYear()} AI Money. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}