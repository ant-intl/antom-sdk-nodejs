/* Generated operation-scoped models for submitattachment. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type AttachmentType = 'SIGNATURE_AUTHORIZATION_LETTER' | 'ARTICLES_OF_ASSOCIATION' | 'LOGO' | 'AUTHORIZER_SIGNATURE_CONFIRMATION_LETTER' | 'ASSOCIATION_ARTICLE' | 'FINANCIAL_REPORT' | 'OWNERSHIP_STRUCTURE_PIC' | 'ADDRESS_PROOF' | 'UBO_PROVE' | 'ENTERPRISE_REGISTRATION' | 'LICENSE_INFO' | 'ID_CARD' | 'PASSPORT' | 'DRIVING_LICENSE' | 'CPF' | 'CNPJ';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
