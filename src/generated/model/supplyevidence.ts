/* Generated operation-scoped models for supplyevidence. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format DisputeEvidenceResult; property names match the API JSON. */
export interface DisputeEvidenceResult {
    "evidenceTag": string;
    "failedFieldPath"?: string;
    "resultCode"?: string;
    "success": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
