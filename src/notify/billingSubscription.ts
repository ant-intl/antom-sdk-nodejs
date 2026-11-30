import type { Amount } from '../generated/share.js';
import type { AlipayNotify } from './base.js';

/** Billing subscription lifecycle notification payload. */
export interface AlipayBillingSubscriptionNotify extends AlipayNotify {
  subscriptionRequestId?: string;
  /** Event time in ISO 8601 text. */
  eventTime?: string;
  subscriptionId?: string;
  invoiceId?: string;
  status?: string;
  reason?: string;
  reasonDescription?: string;
  previousStatus?: string;
  /** Fixed amount per period for fixed pricing on CREATE events. */
  fixedAmount?: Amount;
}
