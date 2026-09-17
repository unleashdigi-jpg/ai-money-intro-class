import { ml } from './ml';

/** The shape every locale must satisfy. Add `en.ts` and it will be type-checked against this. */
export type LandingContent = typeof ml;

export type Locale = 'ml' | 'en';

export const LOCALES: Locale[] = ['ml', 'en'];
export const DEFAULT_LOCALE: Locale = 'ml';

const contentByLocale: Partial<Record<Locale, LandingContent>> = {
  ml,
  // en: en,  ← add app/intro-class/en/page.tsx and this import when the English copy is ready
};

export function getLandingContent(locale: Locale): LandingContent {
  const content = contentByLocale[locale];
  if (!content) {
    throw new Error(
      `[AI Money] No landing content registered for locale "${locale}". Add lib/intro-class/content/${locale}.ts`,
    );
  }
  return content;
}
