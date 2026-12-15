import type {
  AcquirerInfo, Amount, CustomizedInfo, PaymentResultInfo, PromotionResult, PspCustomerInfo, Quote,
} from '../generated/share.js';
import type * as PayQueryModels from '../generated/model/payquery.js';
import type { AlipayNotify } from './base.js';

/** Payment-result notification payload. Date and time fields retain ISO 8601 text. */
export interface AlipayPayResultNotify extends AlipayNotify {
  paymentRequestId?: string;
  paymentId?: string;
  paymentAmount?: Amount;
  paymentCreateTime?: string;
  paymentTime?: string;
  customsDeclarationAmount?: Amount;
  /** Settlement amount when the exchange rate is predetermined and locked for the transaction. */
  grossSettlementAmount?: Amount;
  /** Settlement exchange rate, returned with grossSettlementAmount. */
  settlementQuote?: Quote;
  pspCustomerInfo?: PspCustomerInfo;
  acquirerReferenceNo?: string;
  /** Payment result data. Fingerprint: 64 lowercase hex characters, stable per card and merchant. Returned when result.resultStatus is S and card details exist; otherwise omitted, never null. */
  paymentResultInfo?: PaymentResultInfo;
  acquirerInfo?: AcquirerInfo;
  promotionResult?: PromotionResult[];
  paymentMethodType?: string;
  customizedInfo?: CustomizedInfo;
  paymentQuote?: Quote;
  processingAmount?: Amount;
  /** Merchant metadata encoded as JSON text. */
  metadata?: string;
  subscriptionOrderId?: string;
  retryInfo?: PayQueryModels.RetryInfo;
  /** Update request ID for UPDATE_AMOUNT_RESULT. */
  updateRequestId?: string;
  /** Absolute pre-authorization expiry in ISO 8601 text. Amount updates do not reset this time. */
  authExpiryTime?: string;
  /** Tax association ID. Its presence does not indicate that tax has been posted. */
  taxCalculationId?: string;
  /** Review status: PROCESSING, ACCEPT, or REJECT. Wait for a final review before capture or fulfillment. */
  authReviewStatus?: string;
  /** Review source: ANTOM_SHIELD or PSP. Returned with authReviewStatus; channel review takes precedence. */
  authReviewSource?: string;
  popRiskDecisionResultInfo?: PayQueryModels.PopRiskDecisionResultInfo;
}

/** Capture-result notification payload. */
export interface AlipayCaptureResultNotify extends AlipayNotify {
  captureRequestId?: string;
  paymentId?: string;
  captureId?: string;
  captureAmount?: Amount;
  /** Capture time in ISO 8601 text. */
  captureTime?: string;
  acquirerReferenceNo?: string;
  acquirerInfo?: AcquirerInfo;
  paymentResultInfo?: PaymentResultInfo;
  /** Tax association ID. Its presence does not indicate that tax has been posted. */
  taxCalculationId?: string;
}
