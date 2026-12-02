/* Generated operation-scoped models for inquirepaymenttoken. */
import type { AgenticGoods, AgenticOrderMerchant, Amount } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AgenticPaymentToken; property names match the API JSON. */
export interface AgenticPaymentToken {
    "dynamicDataType"?: string;
    "dynamicDataValue"?: string;
    "status"?: string;
    "token": string;
    "tokenExpiration": string;
    "tokenExpirationMonth"?: string;
    "tokenExpirationYear"?: string;
}

/** Wire-format AgenticTokenOrder; property names match the API JSON. */
export interface AgenticTokenOrder {
    "goods"?: Array<AgenticGoods>;
    "merchant"?: AgenticOrderMerchant;
    "paymentAmount"?: Amount;
    "referenceOrderId"?: string;
}
