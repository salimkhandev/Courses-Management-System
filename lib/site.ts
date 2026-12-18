/**
 * Central site configuration.
 *
 * Every user-facing brand string is driven by environment variables so the
 * same codebase can be deployed for any academy/instructor without code
 * changes. All values fall back to generic defaults — set the vars below in
 * `.env` (see env.example) to customize.
 */

export const SITE_NAME =
  process.env.NEXT_PUBLIC_SITE_NAME ?? 'Course Platform';

export const SITE_SHORT_NAME =
  process.env.NEXT_PUBLIC_SITE_SHORT_NAME ?? SITE_NAME;

export const SITE_TAGLINE =
  process.env.NEXT_PUBLIC_SITE_TAGLINE ?? 'Learn skills online — anytime, anywhere';

/** Support/contact email shown on legal pages, payment pages and emails. */
export const SUPPORT_EMAIL =
  process.env.SUPPORT_EMAIL ??
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL ??
  'support@example.com';

/**
 * Optional public contact details. Leave unset to hide the corresponding UI.
 * WHATSAPP_NUMBER must be digits only, including country code (e.g. 923001234567).
 */
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '';
export const LOCATION_LABEL = process.env.NEXT_PUBLIC_LOCATION_LABEL ?? '';
export const LOCATION_URL = process.env.NEXT_PUBLIC_LOCATION_URL ?? '';

/** Name shown on certificates as the issuing authority. Defaults to site name. */
export const INSTRUCTOR_NAME =
  process.env.NEXT_PUBLIC_INSTRUCTOR_NAME ?? SITE_NAME;

// ─── Payment instructions ────────────────────────────────────────────────────
// Manual payment flow (screenshot + admin approval). Each method is only shown
// to students when its env vars are configured.

export interface PaymentMethodConfig {
  key: 'easypaisa' | 'jazzcash' | 'bank';
  label: string;
  lines: string[];
}

const paymentTitle =
  process.env.NEXT_PUBLIC_PAYMENT_TITLE ?? SITE_NAME;

function buildPaymentMethods(): PaymentMethodConfig[] {
  const methods: PaymentMethodConfig[] = [];

  const easypaisa = process.env.NEXT_PUBLIC_EASYPAISA_NUMBER;
  if (easypaisa) {
    methods.push({
      key: 'easypaisa',
      label: 'EasyPaisa',
      lines: [`EasyPaisa: ${easypaisa}`, `Title: ${paymentTitle}`],
    });
  }

  const jazzcash = process.env.NEXT_PUBLIC_JAZZCASH_NUMBER;
  if (jazzcash) {
    methods.push({
      key: 'jazzcash',
      label: 'JazzCash',
      lines: [`JazzCash: ${jazzcash}`, `Title: ${paymentTitle}`],
    });
  }

  const bankAccount = process.env.NEXT_PUBLIC_BANK_ACCOUNT;
  if (bankAccount) {
    methods.push({
      key: 'bank',
      label: process.env.NEXT_PUBLIC_BANK_NAME ?? 'Bank Transfer',
      lines: [
        `${process.env.NEXT_PUBLIC_BANK_NAME ?? 'Bank'} Account: ${bankAccount}`,
        `Title: ${paymentTitle}`,
      ],
    });
  }

  return methods;
}

export const PAYMENT_METHODS: PaymentMethodConfig[] = buildPaymentMethods();
