/* Generated operation-scoped models for billingsubscriptioncreate. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format PriceItem; property names match the API JSON. */
export interface PriceItem {
    "priceId": string;
    "quantity"?: number;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
