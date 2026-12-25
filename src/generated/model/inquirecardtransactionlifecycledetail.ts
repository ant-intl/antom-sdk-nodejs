/* Generated operation-scoped models for inquirecardtransactionlifecycledetail. */
import type { Amount, CardTransactionEvent, ResultStatusType } from '../share.js';

/** Wire-format CardTransactionLifecycleDetail; property names match the API JSON. */
export interface CardTransactionLifecycleDetail {
    "assetId": string;
    "cardProduct"?: string;
    "events"?: Array<CardTransactionEvent>;
    "lastUpdateTime": string;
    "latestEventStatus"?: string;
    "latestEventType"?: string;
    "lifecycleId": string;
    "maskedCardNo"?: string;
    "totalAuthAmount"?: Amount;
    "totalBillingAmount"?: Amount;
    "totalCancelAmount"?: Amount;
    "totalChargebackAmount"?: Amount;
    "totalRefundAmount"?: Amount;
    "transactionTime": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
