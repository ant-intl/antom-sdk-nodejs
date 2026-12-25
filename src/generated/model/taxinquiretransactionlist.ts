/* Generated operation-scoped models for taxinquiretransactionlist. */
import type { Amount, ResultStatusType } from '../share.js';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}

/** Wire-format TaxTransaction; property names match the API JSON. */
export interface TaxTransaction {
    "failureReason"?: string;
    "postedAt"?: string;
    "referencePaymentId"?: string;
    "referenceRefundId"?: string;
    "status": string;
    "taxAmount": Amount;
    "taxCalculationId": string;
    "taxDate": string;
    "taxTransactionId": string;
    "type": string;
}
