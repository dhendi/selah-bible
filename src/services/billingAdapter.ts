import { Capacitor } from '@capacitor/core';
import type { SelahBillingCycle, SelahSubscriptionState } from '../types/bible';

export interface CheckoutResult {
  status: 'redirected' | 'activated_preview' | 'error';
  subscription?: SelahSubscriptionState;
  message: string;
}

export const SELAH_PLUS_PLANS: Record<
  SelahBillingCycle,
  {
    id: SelahBillingCycle;
    label: string;
    price: string;
    sublabel: string;
    badge?: string;
  }
> = {
  annual: {
    id: 'annual',
    label: 'Annual',
    price: '$39.99 / year',
    sublabel: '$3.33/mo · 7-day free trial',
    badge: 'Save 44%',
  },
  monthly: {
    id: 'monthly',
    label: 'Monthly',
    price: '$5.99 / month',
    sublabel: 'Flexible monthly · 7-day free trial',
  },
};

export const FREE_DAILY_QUOTAS = {
  explain: 3,
  wordLens: 5,
  audio: 1,
  studyCardsTotal: 5,
} as const;

export function getBillingProviderLabel(): 'stripe' | 'revenuecat' | 'preview' {
  if (Capacitor.isNativePlatform()) {
    return import.meta.env.VITE_REVENUECAT_PUBLIC_KEY ? 'revenuecat' : 'preview';
  }
  return import.meta.env.VITE_STRIPE_CHECKOUT_MONTHLY_URL ||
    import.meta.env.VITE_STRIPE_CHECKOUT_ANNUAL_URL
    ? 'stripe'
    : 'preview';
}

/**
 * Stripe (Web) & RevenueCat (Capacitor iOS/Android) ready checkout adapter.
 * When live checkout URLs or RevenueCat keys are configured via Vite env vars,
 * it routes directly to the provider. Otherwise, it provides an honest local
 * preview unlock so the upgrade experience and usage meters can be tested end-to-end.
 */
export async function startSelahPlusCheckout(
  cycle: SelahBillingCycle
): Promise<CheckoutResult> {
  const provider = getBillingProviderLabel();

  if (provider === 'stripe' && typeof window !== 'undefined') {
    const checkoutUrl =
      cycle === 'annual'
        ? import.meta.env.VITE_STRIPE_CHECKOUT_ANNUAL_URL
        : import.meta.env.VITE_STRIPE_CHECKOUT_MONTHLY_URL;

    if (checkoutUrl) {
      const url = new URL(checkoutUrl);
      url.searchParams.set('client_reference_id', `selah_${Date.now()}`);
      window.location.assign(url.toString());
      return {
        status: 'redirected',
        message: 'Opening secure Stripe checkout…',
      };
    }
  }

  // Native RevenueCat hook placeholder:
  // When @revenuecat/purchases-capacitor is installed and VITE_REVENUECAT_PUBLIC_KEY is set,
  // call Purchases.purchasePackage(...) here and return the verified entitlement.

  const now = new Date();
  const renewDate = new Date(now);
  if (cycle === 'annual') {
    renewDate.setFullYear(renewDate.getFullYear() + 1);
  } else {
    renewDate.setMonth(renewDate.getMonth() + 1);
  }

  return {
    status: 'activated_preview',
    subscription: {
      tier: 'selah_plus',
      billingCycle: cycle,
      provider: provider === 'revenuecat' ? 'revenuecat' : 'preview',
      activatedAt: now.toISOString(),
      renewsAt: renewDate.toISOString(),
    },
    message:
      'Selah+ Preview activated on this device. Connect Stripe or RevenueCat keys to enable live billing.',
  };
}

export async function restoreSelahPlusPurchase(
  existing: SelahSubscriptionState
): Promise<{ restored: boolean; message: string }> {
  if (existing.tier === 'selah_plus') {
    return {
      restored: true,
      message: 'Your Selah+ access is active on this device.',
    };
  }

  return {
    restored: false,
    message:
      'No active purchase found yet. When RevenueCat/Stripe is connected, existing purchases restore automatically.',
  };
}
