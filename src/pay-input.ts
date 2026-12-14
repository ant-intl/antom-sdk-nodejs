/** Typed input for creating a Billing subscription within the existing pay operation. */
import type { AlipayPayRequest } from './generated/resource/pay.js';

type InlineSubscription = NonNullable<AlipayPayRequest['subscription']>;
type SubmittedDiscount = NonNullable<InlineSubscription['discounts']>[number];
type TaxSelection = NonNullable<InlineSubscription['automaticTax']>;

type InlineSubscriptionInput = Omit<InlineSubscription, 'automaticTax' | 'discounts'> & {
  automaticTax?: (Omit<TaxSelection, 'enabled'> & { enabled?: boolean | null }) | null;
  discounts?: Array<{ [K in keyof SubmittedDiscount]?: SubmittedDiscount[K] | null }> | null;
};

// Inline CARD metadata is a JSON object and can contain primitive flags such as is3DSAuthentication.
// Keep the shared, existing PaymentMethod interface unchanged for other operations.
type InlinePaymentMethod = Omit<AlipayPayRequest['paymentMethod'], 'paymentMethodMetaData'> & {
  paymentMethodMetaData?: Record<string, unknown>;
};

/** Inline creation omits order; an optional amount asserts, rather than overrides, the invoice total. */
export type AlipayInlineSubscriptionPayRequest = Omit<
  AlipayPayRequest, 'order' | 'paymentAmount' | 'paymentMethod' | 'subscription' | 'subscriptionId' | 'subscriptionInfo'
> & {
  subscription: InlineSubscriptionInput;
  paymentMethod: InlinePaymentMethod;
  order?: never;
  paymentAmount?: AlipayPayRequest['paymentAmount'] | null;
  subscriptionId?: never;
  subscriptionInfo?: never;
};

/** Existing payments retain their original request interface and required parameters. */
type ExistingPayInput = Omit<AlipayPayRequest, 'subscription'> & {
  subscription?: InlineSubscription | null;
};

export type AlipayPayInput = AlipayPayRequest | ExistingPayInput | AlipayInlineSubscriptionPayRequest;
