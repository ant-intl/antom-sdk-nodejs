import type { Result } from '../result.js';
import type { Amount, SubscriptionInfo } from '../generated/share.js';
import type { AlipayNotify } from './base.js';

/** Invoice payment attempt details. */
export interface InvoicePaymentInfo {
  /** Payment result; resultStatus is S for success or F for failure. */
  result?: Result;
  paymentId?: string;
  paymentAmount?: Amount;
  /** Successful payment time in ISO 8601 text. */
  paymentTime?: string;
}

/** Shared subscription details with the notification's nullable end time. */
export interface InvoiceNotificationSubscriptionInfo extends Omit<SubscriptionInfo, 'subscriptionEndTime'> {
  /** Subscription end in ISO 8601 text. Null when the subscription has no end time. */
  subscriptionEndTime?: string | null;
}

/** Invoice lifecycle notification payload. */
export interface AlipayInvoiceNotify extends AlipayNotify {
  invoiceRequestId?: string;
  invoiceId?: string;
  /** Current invoice status: PAID, UNPAID, VOID, or UNCOLLECTIBLE. */
  invoiceStatus?: string;
  invoiceAmount?: Amount;
  /** Payment attempt details. Null when no payment was attempted. */
  paymentInfo?: InvoicePaymentInfo | null;
  /** Associated subscription. Null for one-time payment invoices. */
  subscription?: InvoiceNotificationSubscriptionInfo | null;
  customerId?: string;
  reason?: string;
  /** Status-change description, including PAYMENT_SUCCESS, PAYMENT_FAILED, PAYMENT_TIMEOUT, MANUAL_VOID, or MANUAL_MARK_UNCOLLECTIBLE. */
  reasonDescription?: string;
}
