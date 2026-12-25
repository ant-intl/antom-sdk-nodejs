/* Generated operation-scoped models for downloaddisputeevidence. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type DisputeEvidenceFormatType = 'PDF' | 'WORD' | 'ZIP' | 'JPG';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type DisputeEvidenceType = 'DISPUTE_EVIDENCE_TEMPLATE' | 'DISPUTE_EVIDENCE_FILE' | 'DISPUTE_EVIDENCE_AI';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
