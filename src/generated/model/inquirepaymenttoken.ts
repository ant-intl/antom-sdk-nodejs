/* Generated operation-scoped models for inquirepaymenttoken. */
import type { ResultStatusType } from '../share.js';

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

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
