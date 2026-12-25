/* Generated operation-scoped models for inquirecard. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AbaCard; property names match the API JSON. */
export interface AbaCard {
    "assetId": string;
    "cardBrand": 'MASTERCARD';
    "cardNickName"?: string;
    "cardStatus": 'ACTIVE' | 'FROZEN' | 'CANCEL';
    "createdTime": string;
    "maskedCardNo": string;
    "updatedTime": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
