import type { Amount, Result } from '../generated/share.js';

/** CREDIT_NOTE_RESULT payload types. ACK uses the standard Result contract separately. */
export interface AlipayCreditNoteResultNotify {
  /** Notification discriminator CREDIT_NOTE_RESULT. Delivery notify_id belongs to the outer envelope, not this payload. */
  notifyType?: string;

  /** Standard Antom result containing resultCode, resultStatus, and resultMessage. */
  result?: Result;

  /** Merchant credit note creation request ID shared by all events for a credit note. Deduplicate deliveries using outer notify_id. */
  creditNoteRequestId?: string;

  /** Lifecycle event: CREATED, VOIDED, REFUND_SUCCEEDED, or REFUND_FAILED. */
  creditNoteNotificationType?: string;

  /** Customer ID associated with the credit note. */
  customerId?: string;

  /** Credit note notification projection. Detail-only merchant metadata is not included. */
  creditNote?: CreditNoteNotificationInfo;

  /** Associated invoice context and cumulative credit note amounts, captured at the event time. */
  invoice?: CreditNoteNotificationInvoiceInfo;
}

/** Credit note projection for current lifecycle notifications. */
export interface CreditNoteNotificationInfo {
  /** Antom credit note identifier. */
  creditNoteId?: string;

  /** Credit note type: PRE_PAYMENT against an OPEN invoice, or POST_PAYMENT against a PAID invoice. */
  type?: string;

  /** Credit note state: ISSUED, PROCESSING, REFUNDED, REFUND_FAILED, or VOIDED. */
  status?: string;

  /** Total credit amount in minor currency units. */
  totalAmount?: Amount;

  /** Saved planned original-method refund for refund-bearing POST_PAYMENT; absent/null for note-only POST_PAYMENT and PRE_PAYMENT. This amount does not prove completion. */
  refundAmount?: Amount | null;

  /** Saved refund progress: REFUND_INITIATED, REFUND_SUCCEEDED, or REFUND_FAILED. Absent/null before progress or for note-only notes; PRE_PAYMENT uses NOT_APPLICABLE where represented. */
  refundStatus?: string | null;

  /** Saved payment-system refund reference when obtained; absent/null beforehand, for note-only POST_PAYMENT and PRE_PAYMENT. A reference alone does not prove success. */
  refundId?: string | null;

  /** Original-method refund routing REFUND. Present when provided at creation; otherwise absent/null. */
  refundDestination?: string | null;

  /** Structured reason: DUPLICATE, FRAUDULENT, ORDER_CHANGE, PRODUCT_UNSATISFACTORY, PRICE_ADJUSTMENT, or OTHER. */
  reason?: string;

  /** Merchant-authored free-text reason; may contain merchant-controlled PII. */
  reasonDescription?: string;

  /** Merchant-authored customer-visible credit note PDF note; may contain merchant-controlled PII. */
  memo?: string;

  /** Effective date as ISO 8601 UTC midnight text. */
  effectiveDate?: string;

  /** ISO 8601 timestamp when the credit note was issued. */
  issuedAt?: string;

  /** ISO 8601 timestamp when refund was confirmed, present when status is REFUNDED. */
  refundedAt?: string;

  /** ISO 8601 timestamp when voided, present when status is VOIDED. */
  voidedAt?: string;

  /** ISO 8601 creation timestamp shared by all events for a credit note. Order lifecycle events using outer notify_time. */
  createdAt?: string;

  /** Credit note line items; [] when none, maximum 100. */
  items?: CreditNoteNotificationItem[];
}

/** Credit note line item for current lifecycle notifications. */
export interface CreditNoteNotificationItem {
  /** Credit note item business identifier. */
  creditNoteItemId?: string;

  /** Line item type: INVOICE_LINE_ITEM or CUSTOM_LINE_ITEM. */
  type?: string;

  /** Referenced invoice item ID, present only for INVOICE_LINE_ITEM. */
  invoiceItemId?: string;

  /** Line item description; required for CUSTOM_LINE_ITEM. */
  description?: string;

  /** Quantity credited, from 1 to 999; present only in quantity mode. */
  quantity?: number;

  /** Money flow: C credits the customer; D debits the customer. Always populated; service defaults to C at creation. D itemAmount is subtracted from the credit total. */
  direction?: string;

  /** Unit amount in quantity mode: system-resolved for INVOICE_LINE_ITEM, merchant-supplied for CUSTOM_LINE_ITEM. */
  unitAmount?: Amount;

  /** Line item amount; quantity mode derives unitAmount times quantity. D items subtract this magnitude from the credit total. */
  itemAmount?: Amount;
}

/** Invoice context and cumulative credit note amounts at the event time. */
export interface CreditNoteNotificationInvoiceInfo {
  /** Invoice adjusted by this credit note. */
  invoiceId?: string;

  /** Invoice lifecycle state at the event: DRAFT, OPEN, PAID, UNCOLLECTIBLE, or VOID. PRE_PAYMENT commonly carries OPEN; POST_PAYMENT carries PAID. */
  invoiceStatus?: string;

  /** Immutable original invoice total before credit notes. */
  originalAmount?: Amount;

  /** Cumulative non-voided PRE_PAYMENT credit note amount; quoted zero when none. */
  prePaymentCreditNotesAmount?: Amount;

  /** Cumulative non-voided POST_PAYMENT credit note amount, including processing and failed refunds until voided; not the successfully refunded amount. Quoted zero when none. */
  postPaymentCreditNotesAmount?: Amount;

  /** Current invoice total after PRE_PAYMENT reductions; equals totalAmount. POST_PAYMENT refunds do not change it. */
  adjustedAmount?: Amount;
}

