/* Generated operation-scoped models for inquireaccountinfo. */
/* Generated from the Antom OpenAPI schema. */
/** Wire-format AgenticAccountAgentInfo; property names match the API JSON. */
export interface AgenticAccountAgentInfo {
    "agentId"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AgenticAccountEnv; property names match the API JSON. */
export interface AgenticAccountEnv {
    "clientIp"?: string;
    "deviceId"?: string;
    "deviceLanguage"?: string;
    "deviceTokenId"?: string;
    "extendInfo"?: string;
    "osType"?: string;
    "terminalType"?: string;
    "userAgent"?: string;
}

/** Wire-format AgenticBoundPaymentMethod; property names match the API JSON. */
export interface AgenticBoundPaymentMethod {
    "paymentMethodDetail": AgenticBoundPaymentMethodDetail;
    "paymentMethodId": string;
    "paymentMethodType": string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AgenticBoundPaymentMethodDetail; property names match the API JSON. */
export interface AgenticBoundPaymentMethodDetail {
    "cardBrand"?: string;
    "lastFour"?: string;
}
