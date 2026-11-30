import type { Amount, CustomizedInfo, Quote, RefundFromMethod } from '../generated/share.js';
import type { AlipayNotify } from './base.js';

/** Refund-result notification payload. */
export interface AlipayRefundNotify extends AlipayNotify {
  /** Refund result: SUCCESS or FAIL. */
  refundStatus?: string;
  refundRequestId?: string;
  refundId?: string;
  refundAmount?: Amount;
  /** Final refund time in ISO 8601 text. */
  refundTime?: string;
  grossSettlementAmount?: Amount;
  settlementQuote?: Quote;
  customizedInfo?: CustomizedInfo;
  arn?: string;
  actualRefundAmount?: Amount;
  /** Merchant metadata encoded as JSON text. */
  metadata?: string;
  /** Channel authorization code for successful refunds when the capability is enabled. */
  authorizationCode?: string;
}

/** Direct-refund notification payload. */
export interface AlipayDirectRefundNotify extends AlipayNotify {
  /** Refund status, including SUCCESS, PROCESSING, REFUND_AMOUNT_EXCEED, MERCHANT_BALANCE_NOT_ENOUGH, PROCESS_FAIL, PARAM_ILLEGAL, REFUND_WINDOW_EXCEED, ACCESS_DENIED, or INVALID_ACCESS_TOKEN. */
  refundStatus?: string;
  refundId?: string;
  paymentId?: string;
  refundRequestId?: string;
  /** Final refund time in ISO 8601 text. */
  refundTime?: string;
  refundFromMethod?: RefundFromMethod;
  refundToAmount?: Amount;
  refundFromAmount?: Amount;
}
