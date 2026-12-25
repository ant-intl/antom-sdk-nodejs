/* Generated operation-scoped models for metereventcreate. */
/* Generated from the Antom OpenAPI schema. */
/** Wire-format MeterEventReceipt; property names match the API JSON. */
export interface MeterEventReceipt {
    "customerId"?: string;
    "eventName"?: string;
    "eventTimestamp"?: number;
    "idempotencyKey"?: string;
    "meterId"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode"?: string;
    "resultMessage"?: string;
    "resultStatus"?: string;
}
