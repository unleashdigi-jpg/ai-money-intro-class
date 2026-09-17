'use client';

import { useEffect, useState } from 'react';
import CheckoutButton from './CheckoutButton';
import { buttonPrimary } from './ui';

/**
 * Mobile-only sticky CTA.
 *
 * - Appears after the visitor scrolls past the hero.
 * - Hides near the bottom of the page so it never covers the final CTA / footer.
 * - `fixed inset-x-0` plus `max-w-full` keeps the bar inside the viewport.
 * - Extra bottom padding on the page reserves space for it.
 */

export default function StickyCta({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const scrolled = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      const nearBottom =
        window.innerHeight + scrolled >= docHeight - 560;

      setVisible(scrolled > 520 && !nearBottom);
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 max-w-full border-t border-line/70 bg-ink-950/95 px-4 pb-[calc(0.7rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 ease-out md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <CheckoutButton
        className={`${buttonPrimary} w-full !py-3.5 !text-[0.95rem] sm:!text-base`}
        tabIndex={visible ? 0 : -1}
      >
        {label}
      </CheckoutButton>
    </div>
  );
}