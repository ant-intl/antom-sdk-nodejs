/* Generated operation-scoped models for authapplytoken. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type GrantType = 'AUTHORIZATION_CODE' | 'REFRESH_TOKEN';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
