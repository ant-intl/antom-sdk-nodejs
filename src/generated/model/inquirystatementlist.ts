/* Generated operation-scoped models for inquirystatementlist. */
import type { ResultStatusType } from '../share.js';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format TotalCount; property names match the API JSON. */
export interface TotalCount {
    "currentPageNumber"?: string;
    "totalPageNumber"?: string;
}
