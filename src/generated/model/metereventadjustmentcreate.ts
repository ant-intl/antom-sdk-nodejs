/* Generated operation-scoped models for metereventadjustmentcreate. */
/* Generated from the Antom OpenAPI schema. */
/** Wire-format MeterAdjustmentInvoiceItem; property names match the API JSON. */
export interface MeterAdjustmentInvoiceItem {
    "invoiceId"?: string;
    "meterId"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format MeterEventCancel; property names match the API JSON. */
export interface MeterEventCancel {
    "idempotencyKey"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode"?: string;
    "resultMessage"?: string;
    "resultStatus"?: string;
}
