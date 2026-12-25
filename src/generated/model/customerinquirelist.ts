/* Generated operation-scoped models for customerinquirelist. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format Customer; property names match the API JSON. */
export interface Customer {
    "billingEmail"?: string;
    "country"?: string;
    "customerId"?: string;
    "customerRequestId"?: string;
    "email"?: string;
    "firstName"?: string;
    "gmtCreate"?: string;
    "lastName"?: string;
    "status"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
