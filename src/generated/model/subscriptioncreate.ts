/* Generated operation-scoped models for subscriptioncreate. */
import type { Amount, ResultStatusType } from '../share.js';

/** Wire-format CreateSubscriptionInfo; property names match the API JSON. */
export interface CreateSubscriptionInfo {
    "allowRetry"?: boolean;
    "fixedAmount"?: Amount;
    "maxAmountFloor"?: Amount;
    "retryMode"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
