/* Generated risk requests, responses, operations, and resource factories. */
import { defineOperation } from '../../types.js';
import type { OperationExecutor } from '../../types.js';
import { bindOperation } from '../../resources.js';
import type * as RiskAccountDecideModels from '../model/riskaccountdecide.js';
import type * as RiskSendAccountResultModels from '../model/risksendaccountresult.js';

/** Wire-format AlipayRiskAccountDecideRequest; property names match the API JSON. */
export interface AlipayRiskAccountDecideRequest {
    "customer"?: RiskAccountDecideModels.AccountRiskCustomer;
    "env"?: RiskAccountDecideModels.AccountRiskEnv;
    "evaluationRequestId"?: string;
    "eventType"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format AlipayRiskSendAccountResultRequest; property names match the API JSON. */
export interface AlipayRiskSendAccountResultRequest {
    "evaluationRequestId"?: string;
    "merchantAction"?: string;
}

/** Wire-format AlipayRiskAccountDecideResponse; property names match the API JSON. */
export interface AlipayRiskAccountDecideResponse {
    "accountRiskSignals"?: Array<RiskAccountDecideModels.AccountRiskSignal>;
    "decision"?: string;
    "result"?: RiskAccountDecideModels.Result;
}

/** Wire-format AlipayRiskSendAccountResultResponse; property names match the API JSON. */
export interface AlipayRiskSendAccountResultResponse {
    "result"?: RiskSendAccountResultModels.Result;
}

/** Typed RiskAccountDecide operation for the signed Antom client. */
export const riskAccountDecide = /*#__PURE__*/ defineOperation<AlipayRiskAccountDecideRequest, AlipayRiskAccountDecideResponse>("/ams/api/v1/risk/accounts/decide");

/** Typed RiskSendAccountResult operation for the signed Antom client. */
export const riskSendAccountResult = /*#__PURE__*/ defineOperation<AlipayRiskSendAccountResultRequest, AlipayRiskSendAccountResultResponse>("/ams/api/v1/risk/accounts/sendAccountResult");

/** Create the immutable risk resource tree. */
export function createRiskResource(execute: OperationExecutor) {
    return Object.freeze({
        accountsDecide: bindOperation(execute, riskAccountDecide),
        accountsSendAccountResult: bindOperation(execute, riskSendAccountResult)
    });
}

/** Public methods available on the risk resource. */
export type RiskResource = ReturnType<typeof createRiskResource>;
