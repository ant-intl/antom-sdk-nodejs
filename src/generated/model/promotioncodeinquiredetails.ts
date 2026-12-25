/* Generated operation-scoped models for promotioncodeinquiredetails. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format PromotionCodeInquireDetailsMinAmount; property names match the API JSON. */
export interface PromotionCodeInquireDetailsMinAmount {
    "currency": string;
    "value": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
