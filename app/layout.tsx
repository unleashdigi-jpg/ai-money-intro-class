import type { Metadata } from 'next';
import Script from 'next/script';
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
  other: {
    'mylead-verification': 'a1879154a4af5dca8dfe5d17c009c96f',
  },
};

/**
 * Individual landing-page sections declare their own language with lang attributes.
 * The shared document language defaults to English; the Malayalam landing page
 * overrides its main content language to Malayalam for assistive technology.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={malayalam.variable}>
      <body>
        {children}

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            fbq('init', '6404442742981267');
            fbq('track', 'PageView');
          `}
        </Script>

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=6404442742981267&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  );
}