import type { Metadata } from 'next';
import { Noto_Sans_Malayalam } from 'next/font/google';
import './globals.css';

/**
 * Malayalam-first typography.
 * Noto Sans Malayalam has excellent Malayalam + Latin coverage and stays highly readable
 * at small sizes on mobile (where most Meta traffic lands).
 */
const malayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-malayalam',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aimoney.unleashdg.com'),
  title: {
    default: 'AI Money — Monetize AI',
    template: '%s | AI Money',
  },
};

/**
 * NOTE FOR MULTI-LANGUAGE:
 * When /intro-class/en is added, move this root layout into route groups
 * (app/(ml)/layout.tsx and app/(en)/layout.tsx) so <html lang> can differ per locale.
 * For now the whole site is Malayalam-first.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ml" className={malayalam.variable}>
      <body>{children}</body>
    </html>
  );
}
