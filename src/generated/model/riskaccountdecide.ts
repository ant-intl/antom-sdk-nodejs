/* Generated operation-scoped models for riskaccountdecide. */
/* Generated from the Antom OpenAPI schema. */
/** Wire-format AccountRiskCustomer; property names match the API JSON. */
export interface AccountRiskCustomer {
    "customerId"?: string;
    "email"?: string;
    "firstName"?: string;
    "lastName"?: string;
    "referenceCustomerId"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AccountRiskEnv; property names match the API JSON. */
export interface AccountRiskEnv {
    "clientIp"?: string;
    "deviceTokenId"?: string;
    "terminalType"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AccountRiskSignal; property names match the API JSON. */
export interface AccountRiskSignal {
    "riskLevel"?: string;
    "riskScore"?: number;
    "riskType"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode"?: string;
    "resultMessage"?: string;
    "resultStatus"?: string;
}
