import Image from 'next/image';
import type { ReactNode } from 'react';

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-6xl min-w-0 px-5 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold sm:text-xs ${className}`}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-pretty text-[1.6rem] font-bold leading-[1.5] tracking-tight text-cream sm:text-3xl lg:text-[2.35rem] lg:leading-[1.4] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lead({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`break-words text-[1.02rem] leading-[1.85] text-mist sm:text-lg ${className}`}
    >
      {children}
    </p>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`min-w-0 max-w-full rounded-2xl border border-line/80 bg-ink-850 p-5 transition-colors duration-200 hover:border-gold/30 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Shared primary button styling so every CTA looks identical.
 *
 * Mobile notes:
 * - `max-w-full` prevents any stray intrinsic width from pushing past its parent.
 * - `px-5` (instead of px-7) on mobile gives the Malayalam CTA text more room to
 *   wrap gracefully at 320px without the button overflowing its container.
 * - `w-full` collapses to `sm:w-auto` on tablet+ so desktop layout is unchanged.
 */

export const buttonPrimary =
  'inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-4 text-center text-[0.95rem] font-bold leading-snug text-ink-950 shadow-[0_14px_34px_-16px_rgba(233,180,76,0.85)] transition duration-200 hover:bg-gold-light active:scale-[0.985] sm:w-auto sm:px-7 sm:text-lg';

export const buttonSecondary =
  'inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full border border-line bg-ink-850 px-5 py-3.5 text-center text-[0.95rem] font-semibold text-cream transition duration-200 hover:border-gold/40 hover:text-gold-light sm:w-auto sm:px-7';

export function Check({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`h-[1.15em] w-[1.15em] flex-none ${className}`}
    >
      <circle
        cx="10"
        cy="10"
        r="9"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.35"
      />
      <path
        d="M6 10.3l2.6 2.6L14 7.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`h-[1em] w-[1em] flex-none ${className}`}
    >
      <path
        d="M5 12h13m0 0l-5.2-5.2M18 12l-5.2 5.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Renders an optimised next/image when a real asset path is provided.
 * Falls back to a clearly labelled placeholder so nothing ever renders broken.
 *
 * `max-w-full` + `min-w-0` on the wrapper guarantee the frame can never
 * exceed its parent column, even if a long placeholder label is passed in.
 */

export function MediaFrame({
  src,
  alt,
  placeholderLabel,
  aspect = 'aspect-[2/3]',
  sizes = '(min-width: 1024px) 320px, 70vw',
  className = '',
  priority = false,
}: {
  src: string | null;
  alt: string;
  placeholderLabel: string;
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div
        className={`relative min-w-0 max-w-full overflow-hidden rounded-2xl border border-line bg-ink-850 ${aspect} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={placeholderLabel}
      className={`flex min-w-0 max-w-full items-center justify-center rounded-2xl border border-dashed border-line bg-ink-850/60 p-4 text-center ${aspect} ${className}`}
    >
      <span className="break-words text-[0.7rem] leading-relaxed text-mist/70">
        {placeholderLabel}
      </span>
    </div>
  );
}