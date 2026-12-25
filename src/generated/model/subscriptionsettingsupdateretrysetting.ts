/* Generated operation-scoped models for subscriptionsettingsupdateretrysetting. */
import type { ResultStatusType } from '../share.js';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
