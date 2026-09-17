/**
 * ============================================================
 * PAYMENT
 * ============================================================
 * Single source of truth for the ₹249 Razorpay Payment Link.
 * Every CTA on the page (Hero, MoneyPaths, IntroClass, Offer, FinalCta, StickyCta)
 * renders through <CheckoutButton /> which reads this object. Do not duplicate the URL.
 */

export const PAYMENT_CONFIG = {
  amount: 249,
  currency: 'INR',
  displayPrice: '₹249',

  /** Real Razorpay Payment Link — ₹249 AI Money Intro Class. */
  checkoutUrl: 'https://rzp.io/rzp/iyPyrGN' as string | null,

  /**
   * Optional hook fired when a visitor taps the CTA if checkoutUrl is ever cleared.
   * Not used while a real link is configured.
   */
  onNotConfigured: undefined as (() => void) | undefined,
};

/**
 * ============================================================
 * BOOK
 * ============================================================
 * The AI Money book is ₹284 on Amazon. Add the real product URL when available.
 * Until then, the "Book അറിയാം →" CTA scrolls to the offer section (#join).
 */

export const BOOK_CONFIG = {
  title: 'AI MONEY',
  subtitle: 'Inspiring Insights on AI Wealth Generation',
  author: 'Askar Usman',
  authorDesignation: 'Chief Mentor, AI Money',
  amazonPrice: '₹284',
  amazonUrl: null as string | null,
};

/**
 * ============================================================
 * CLASS DETAILS
 * ============================================================
 * Intentionally empty. DO NOT invent dates, times, seat limits or platforms.
 * Fill these in only when confirmed, then render them where you need them.
 */

export const CLASS_CONFIG = {
  date: null as string | null,
  time: null as string | null,
  mode: null as string | null,
  language: 'മലയാളം',
};

/**
 * ============================================================
 * ASSETS
 * ============================================================
 * Real assets are loaded from /public/images.
 * Logo intentionally left null — supply the official asset later; do not fake one.
 */

export const ASSETS = {
  /** Add '/images/ai-money-logo.svg' when the official logo is supplied. */
  logo: null as string | null,

  /** Real AI MONEY book cover, placed at /public/images/ai-money-book-cover.png */
  bookCover: '/images/ai-money-book-cover.png' as string | null,

  /** Real mentor photo, placed at /public/images/askar-usman.jpg */
  mentorPhoto: '/images/askar-usman.jpg' as string | null,
};