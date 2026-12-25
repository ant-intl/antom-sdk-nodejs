/* Generated operation-scoped models for verifyandcompletepayment. */
import type { ResultStatusType } from '../share.js';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format VerifyMethod; property names match the API JSON. */
export interface VerifyMethod {
    "otpValue"?: string;
    "verifyMethodType"?: string;
}
