/* Generated operation-scoped models for productinquirelist. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format Product; property names match the API JSON. */
export interface Product {
    "active": boolean;
    "createdAt": string;
    "deactivatedAt"?: string;
    "description"?: string;
    "images"?: Array<string>;
    "metadata"?: {
        [key: string]: any | null;
    };
    "name": string;
    "productId": string;
    "productRequestId"?: string;
    "type": string;
    "unitLabel"?: string;
    "updatedAt"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
