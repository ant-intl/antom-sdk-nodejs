import type { Result } from '../result.js';
import type { Amount } from '../generated/share.js';

/** Java-compatible public name for the Credit Note v1.8 notification contract. */
export type AlipayCreditNoteNotify = AlipayCreditNoteResultNotify;

/** Credit-note lifecycle notification payload. */
export interface AlipayCreditNoteResultNotify {
  /** Notification type. Known value: CREDIT_NOTE_RESULT. */
  notifyType?: string;
  /** Standard Antom result for this notification. */
  result?: Result;
  /** Antom notification delivery ID. Retries reuse the same ID. */
  notifyId?: string;
  /** Merchant-assigned creation request ID shared across lifecycle events. Use it for correlation, not delivery deduplication. */
  creditNoteRequestId?: string;
  /** Lifecycle event: CREATED, VOIDED, REFUND_SUCCEEDED, or REFUND_FAILED. */
  creditNoteNotificationType?: string;
  /** Customer associated with the credit note. */
  customerId?: string;
  /** Credit-note state, amounts, refund details, reason, and items. */
  creditNote?: CreditNoteNotificationInfo;
  /** Associated invoice summary and point-in-time amounts. */
  invoice?: CreditNoteNotificationInvoiceInfo;
}

/** Credit-note information in a lifecycle notification. */
export interface CreditNoteNotificationInfo {
  /** Antom credit note ID. */
  creditNoteId?: string;
  /** PRE_PAYMENT adjusts an OPEN invoice; POST_PAYMENT credits a PAID invoice. */
  type?: string;
  /** Credit-note status: ISSUED, PROCESSING, REFUNDED, REFUND_FAILED, or VOIDED. */
  status?: string;
  /** Total credit amount. Amount.value retains quoted minor units. */
  totalAmount?: Amount;
  /** Saved planned original-method refund amount for refund-bearing POST_PAYMENT. Absent/null for note-only POST_PAYMENT and PRE_PAYMENT. Does not prove completion. */
  refundAmount?: Amount | null;
  /** Saved progress: REFUND_INITIATED, REFUND_SUCCEEDED, or REFUND_FAILED. Absent/null before progress and for note-only notes. PRE_PAYMENT uses NOT_APPLICABLE where represented. */
  refundStatus?: string | null;
  /** Saved payment-system reference when obtained. Absent/null beforehand, for note-only POST_PAYMENT and PRE_PAYMENT. Does not prove refund success. */
  refundId?: string | null;
  /** Original-method routing REFUND. Present when supplied at creation; absent/null otherwise. */
  refundDestination?: string | null;
  /** Structured reason: DUPLICATE, FRAUDULENT, ORDER_CHANGE, PRODUCT_UNSATISFACTORY, PRICE_ADJUSTMENT, or OTHER. */
  reason?: string;
  /** Merchant-authored free-text reason. May contain merchant-controlled personal information. */
  reasonDescription?: string;
  /** Customer-visible PDF note. May contain merchant-controlled personal information. */
  memo?: string;
  /** Effective date in ISO 8601 UTC midnight text. */
  effectiveDate?: string;
  /** Issue timestamp in ISO 8601 text. */
  issuedAt?: string;
  /** Refund-confirmed timestamp in ISO 8601 text. Present when status is REFUNDED. */
  refundedAt?: string;
  /** Void timestamp in ISO 8601 text. Present when status is VOIDED. */
  voidedAt?: string;
  /** Creation timestamp in ISO 8601 text. Not a lifecycle event ordering key. */
  createdAt?: string;
  /** Ordered line-item breakdown, up to 100 items. Empty when there are no items. */
  items?: CreditNoteNotificationItem[];
}

/** Line item in a credit-note lifecycle notification. */
export interface CreditNoteNotificationItem {
  /** Item business ID. */
  creditNoteItemId?: string;
  /** Item type: INVOICE_LINE_ITEM or CUSTOM_LINE_ITEM. */
  type?: string;
  /** Referenced invoice item. Present only for INVOICE_LINE_ITEM. */
  invoiceItemId?: string;
  /** Line-item description. Required for custom line items. */
  description?: string;
  /** Quantity credited, from 1 to 999. Present only in quantity mode. */
  quantity?: number;
  /** Money flow: C credits the customer; D debits the customer and subtracts itemAmount from the total. */
  direction?: string;
  /** Per-unit credit amount. Present only in quantity mode. */
  unitAmount?: Amount;
  /** Line-item magnitude. Equals unitAmount times quantity in quantity mode. */
  itemAmount?: Amount;
  /** Custom metadata for the credit note item. */
  metadata?: Record<string, string>;
}

/** Invoice summary in a credit-note lifecycle notification. */
export interface CreditNoteNotificationInvoiceInfo {
  /** Invoice adjusted by this credit note. */
  invoiceId?: string;
  /** Invoice lifecycle: DRAFT, OPEN, PAID, UNCOLLECTIBLE, or VOID. Typically OPEN for PRE_PAYMENT and PAID for POST_PAYMENT. */
  invoiceStatus?: string;
  /** Immutable finalized invoice total before credit-note changes. */
  originalAmount?: Amount;
  /** Cumulative non-voided PRE_PAYMENT credit notes that reduce the invoice total. Value is quoted zero when none exist. */
  prePaymentCreditNotesAmount?: Amount;
  /** Cumulative non-voided POST_PAYMENT credit-note amount, including processing/failed refunds until voided. Not the successfully refunded total; does not alter invoice total. */
  postPaymentCreditNotesAmount?: Amount;
  /** Invoice total after PRE_PAYMENT reductions. POST_PAYMENT does not change it. Reducing the total to zero triggers PAID. */
  adjustedAmount?: Amount;
}
