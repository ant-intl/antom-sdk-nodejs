import type { Amount, PeriodRule } from '../generated/share.js';
import type { AlipayNotify } from './base.js';
import type { AlipayPayResultNotify } from './payment.js';

/** Subscription lifecycle notification payload. Date and time fields retain ISO 8601 text. */
export interface AlipaySubscriptionNotify extends AlipayNotify {
  subscriptionRequestId?: string;
  subscriptionId?: string;
  /** Subscription status: ACTIVE, CANCELLED, or TERMINATED. */
  subscriptionStatus?: string;
  /** Lifecycle event: CREATE, CHANGE, CANCEL, UPDATE, or TERMINATE. */
  subscriptionNotificationType?: string;
  subscriptionStartTime?: string;
  subscriptionEndTime?: string;
  periodRule?: PeriodRule;
  allowAccumulate?: boolean;
  maxAccumulateAmount?: Amount;
}

/** Subscription payment notification, including all payment-result fields. */
export interface AlipaySubscriptionPayNotify extends AlipayPayResultNotify {
  subscriptionRequestId?: string;
  subscriptionId?: string;
  /** Period start in ISO 8601 text. */
  periodStartTime?: string;
  /** Period end in ISO 8601 text. */
  periodEndTime?: string;
  phaseNo?: string;
}

/** Subscription cancellation notification payload. Date and time fields retain ISO 8601 text. */
export interface AlipaySubscriptionCancelNotify extends AlipayNotify {
  paymentAmount?: Amount;
  paymentCreateTime?: string;
  paymentTime?: string;
  periodEndTime?: string;
  phaseNo?: string;
  subscriptionId?: string;
  subscriptionOrderId?: string;
  /** Subscription event: CREATE, CHANGE, CANCEL, UPDATE, or TERMINATE. */
  subscriptionOrderStatus?: string;
  subscriptionRequestId?: string;
  subscriptionTransId?: string;
}
