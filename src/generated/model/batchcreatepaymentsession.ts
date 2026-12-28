/* Generated operation-scoped models for batchcreatepaymentsession. */
import type { Amount, Buyer, Merchant, ResultStatusType, SettlementStrategy } from '../share.js';

/** Wire-format BatchPaymentOrder; property names match the API JSON. */
export interface BatchPaymentOrder {
    "buyer"?: Buyer;
    "merchant"?: Merchant;
    "orderAmount"?: Amount;
    "orderDescription"?: string;
    "paymentRequestId"?: string;
    "referenceOrderId"?: string;
    "settlementStrategy"?: SettlementStrategy;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
