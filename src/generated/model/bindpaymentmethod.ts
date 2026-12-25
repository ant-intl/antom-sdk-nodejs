/* Generated operation-scoped models for bindpaymentmethod. */
import type { ResultStatusType } from '../share.js';

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AgenticBindCard; property names match the API JSON. */
export interface AgenticBindCard {
    "cardBrand"?: string;
    "cardNo"?: string;
    "cvv"?: string;
    "expiryMonth"?: string;
    "expiryYear"?: string;
}

/** Wire-format AgenticBindPaymentMethod; property names match the API JSON. */
export interface AgenticBindPaymentMethod {
    "paymentMethodDetail"?: AgenticBindPaymentMethodDetail;
    "paymentMethodType"?: string;
}

/** Wire-format AgenticBindPaymentMethodDetail; property names match the API JSON. */
export interface AgenticBindPaymentMethodDetail {
    "card"?: AgenticBindCard;
    "cardToken"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
