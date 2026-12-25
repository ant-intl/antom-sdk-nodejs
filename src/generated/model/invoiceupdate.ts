/* Generated operation-scoped models for invoiceupdate. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format InvoiceCustomField; property names match the API JSON. */
export interface InvoiceCustomField {
    "label": string;
    "value": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
