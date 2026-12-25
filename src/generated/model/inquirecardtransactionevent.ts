/* Generated operation-scoped models for inquirecardtransactionevent. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type CardTransactionEventFilterType = 'AUTH' | 'AUTH_CANCEL' | 'CAPTURE' | 'REFUND' | 'CHARGEBACK' | 'REPAYMENT';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type CardTransactionStatusFilterType = 'SUCCESS' | 'FAIL' | 'PROCESSING';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
