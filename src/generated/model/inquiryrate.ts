/* Generated operation-scoped models for inquiryrate. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format InquiryRateCondition; property names match the API JSON. */
export interface InquiryRateCondition {
    "buyCurrency"?: string;
    "sellCurrency"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format RateResult; property names match the API JSON. */
export interface RateResult {
    "buyCurrency"?: string;
    "exchangeRate"?: string;
    "sellCurrency"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
