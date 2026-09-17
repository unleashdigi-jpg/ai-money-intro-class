'use client';

import { forwardRef } from 'react';
import { PAYMENT_CONFIG } from '@/lib/intro-class/config';

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement>;

/**
 * The ONE place a payment is triggered.
 *
 * Connect the gateway by setting PAYMENT_CONFIG.checkoutUrl
 * (Razorpay / Cashfree / Stripe payment link / your own /api/checkout route).
 * No credentials are hard-coded anywhere on this page.
 */
const CheckoutButton = forwardRef<HTMLAnchorElement, Props>(
  function CheckoutButton(
    { children, className = '', onClick, ...rest },
    ref,
  ) {
    const configured = Boolean(PAYMENT_CONFIG.checkoutUrl);

    function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
      onClick?.(event);
      if (configured) return;

      console.warn(
        '[AI Money] Payment gateway not connected yet. Set PAYMENT_CONFIG.checkoutUrl in lib/intro-class/config.ts',
      );
      PAYMENT_CONFIG.onNotConfigured?.();
      // Anchor falls back to #join so the visitor is never sent to a dead link.
    }

    return (
      <a
        ref={ref}
        href={PAYMENT_CONFIG.checkoutUrl ?? '#join'}
        onClick={handleClick}
        rel="noopener"
        data-payment-configured={configured}
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  },
);

export default CheckoutButton;
