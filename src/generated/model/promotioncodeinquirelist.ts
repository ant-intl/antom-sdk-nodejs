/* Generated operation-scoped models for promotioncodeinquirelist. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format PromotionCodeInfo; property names match the API JSON. */
export interface PromotionCodeInfo {
    "code"?: string;
    "createTime": string;
    "expiryTime"?: string;
    "maxRedemptions"?: number;
    "promotionCodeId"?: string;
    "redeemedCount"?: number;
    "status"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
