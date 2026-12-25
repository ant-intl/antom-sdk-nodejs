/* Generated operation-scoped models for taxinquireregistrationlist. */
import type { ResultStatusType, TaxJurisdiction } from '../share.js';

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}

/** Wire-format TaxRegistration; property names match the API JSON. */
export interface TaxRegistration {
    "activeFrom": string;
    "expireAt"?: string;
    "jurisdiction": TaxJurisdiction;
    "registrationType": string;
    "status": string;
    "taxId": string;
    "taxRegistrationId": string;
    "taxType": string;
}
