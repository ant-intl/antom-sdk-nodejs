/* Generated operation-scoped models for promotioncodecreate. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format PromotionCodeCreateMinAmount; property names match the API JSON. */
export interface PromotionCodeCreateMinAmount {
    "currency": string;
    "value": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
