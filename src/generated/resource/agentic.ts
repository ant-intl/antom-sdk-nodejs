/* Generated agentic requests, responses, operations, and resource factories. */
import { defineOperation } from '../../types.js';
import type { OperationExecutor } from '../../types.js';
import { bindOperation } from '../../resources.js';
import type { AgenticAgentInfo, AgenticMandate, AgenticMandateIntent, AgenticPaymentMethod, Env, Goods, Merchant, Order } from '../share.js';
import type * as BindPaymentMethodModels from '../model/bindpaymentmethod.js';
import type * as CreateAuthenticationSessionModels from '../model/createauthenticationsession.js';
import type * as CreateBindingSessionModels from '../model/createbindingsession.js';
import type * as InquireAccountInfoModels from '../model/inquireaccountinfo.js';
import type * as InquirePaymentTokenModels from '../model/inquirepaymenttoken.js';

/** Wire-format AlipayBindPaymentMethodRequest; property names match the API JSON. */
export interface AlipayBindPaymentMethodRequest {
    "agent"?: AgenticAgentInfo;
    "bindingNotificationUrl"?: string;
    "bindingRequestId"?: string;
    "env"?: Env;
    "paymentMethod"?: BindPaymentMethodModels.AgenticBindPaymentMethod;
    "redirectUrl"?: string;
    "userLoginId"?: string;
    "userRegion"?: string;
}

/** Wire-format AlipayCreateAuthenticationSessionRequest; property names match the API JSON. */
export interface AlipayCreateAuthenticationSessionRequest {
    "agent": AgenticAgentInfo;
    "authenticationNotificationUrl"?: string;
    "authenticationRequestId": string;
    "bindOnAuthorize"?: boolean;
    "env": Env;
    "mandate": AgenticAuthenticationMandateInput;
    "paymentMethod": AgenticPaymentMethod;
    "purchaseType": string;
    "redirectUrl"?: string;
    "userLoginId": string;
    "userRegion"?: string;
}

/** Derived input views for this Agentic operation; shared wire types retain their constraints.
 * The legacy union branch preserves assignments of existing typed SDK objects.
 * Conditional business requirements still belong to the service contract.
 */
export interface AgenticAuthenticationMerchantInput extends Omit<Merchant, 'referenceMerchantId'> {
    referenceMerchantId?: Merchant['referenceMerchantId'];
}

export interface AgenticAuthenticationGoodsInput extends Omit<Goods, 'referenceGoodsId' | 'goodsName'> {
    referenceGoodsId?: Goods['referenceGoodsId'];
    goodsName?: Goods['goodsName'];
}

export interface AgenticAuthenticationOrderBase extends Omit<Order, 'orderAmount' | 'referenceOrderId' | 'merchant' | 'goods' | 'paymentAmount'> {
    orderAmount?: Order['orderAmount'];
    referenceOrderId?: Order['referenceOrderId'];
    paymentAmount: NonNullable<Order['paymentAmount']>;
    merchant?: AgenticAuthenticationMerchantInput;
    goods?: AgenticAuthenticationGoodsInput[];
}

export type AgenticAuthenticationOrderInput = Order | AgenticAuthenticationOrderBase;

export interface AgenticAuthenticationIntentInput extends Omit<AgenticMandateIntent, 'preferredMerchant' | 'allowedMerchant'> {
    preferredMerchant?: AgenticAuthenticationMerchantInput;
    allowedMerchant?: AgenticAuthenticationMerchantInput[];
}

export interface AgenticAuthenticationMandateView extends Omit<AgenticMandate, 'order' | 'intent'> {
    order?: AgenticAuthenticationOrderInput;
    intent?: AgenticAuthenticationIntentInput;
}

export type AgenticAuthenticationMandateInput = AgenticMandate | AgenticAuthenticationMandateView;

/** Wire-format AlipayCreateBindingSessionRequest; property names match the API JSON. */
export interface AlipayCreateBindingSessionRequest {
    "agent": AgenticAgentInfo;
    "authorizeOnBind": boolean;
    "bindingNotificationUrl"?: string;
    "bindingRequestId": string;
    "env": Env;
    "mandate"?: AgenticBindingMandateInput;
    "paymentMethod": AgenticPaymentMethod;
    "purchaseType"?: string;
    "redirectUrl"?: string;
    "userLoginId": string;
    "userRegion"?: string;
}

/** Derived input views for this Agentic operation; shared wire types retain their constraints.
 * The legacy union branch preserves assignments of existing typed SDK objects.
 * Conditional business requirements still belong to the service contract.
 */
export interface AgenticBindingMerchantInput extends Omit<Merchant, 'referenceMerchantId'> {
    referenceMerchantId?: Merchant['referenceMerchantId'];
}

export interface AgenticBindingGoodsInput extends Omit<Goods, 'referenceGoodsId' | 'goodsName'> {
    referenceGoodsId?: Goods['referenceGoodsId'];
    goodsName?: Goods['goodsName'];
}

export interface AgenticBindingOrderBase extends Omit<Order, 'orderAmount' | 'referenceOrderId' | 'merchant' | 'goods'> {
    orderAmount?: Order['orderAmount'];
    referenceOrderId?: Order['referenceOrderId'];
    merchant: AgenticBindingMerchantInput;
    goods?: AgenticBindingGoodsInput[];
}

export type AgenticBindingOrderInput = Order | AgenticBindingOrderBase;

export interface AgenticBindingIntentInput extends Omit<AgenticMandateIntent, 'preferredMerchant' | 'allowedMerchant'> {
    preferredMerchant?: AgenticBindingMerchantInput;
    allowedMerchant?: AgenticBindingMerchantInput[];
}

export interface AgenticBindingMandateView extends Omit<AgenticMandate, 'order' | 'intent'> {
    order?: AgenticBindingOrderInput;
    intent?: AgenticBindingIntentInput;
}

export type AgenticBindingMandateInput = AgenticMandate | AgenticBindingMandateView;

/** Wire-format AlipayInquireAccountInfoRequest; property names match the API JSON. */
export interface AlipayInquireAccountInfoRequest {
    "agent": AgenticAgentInfo;
    "env": Env;
    "requestId": string;
    "userLoginId": string;
}

/** Wire-format AlipayInquirePaymentTokenRequest; property names match the API JSON. */
export interface AlipayInquirePaymentTokenRequest {
    "agent": AgenticAgentInfo;
    "mandateId": string;
    "metadata"?: string;
    "order"?: AgenticTokenOrderInput;
    "paymentMethod": AgenticPaymentMethod;
    "paymentTokenRequestId": string;
    "userLoginId": string;
}

/** Derived input views for this Agentic operation; shared wire types retain their constraints.
 * The legacy union branch preserves assignments of existing typed SDK objects.
 * Conditional business requirements still belong to the service contract.
 */
export interface AgenticTokenGoodsView extends Omit<Goods, 'referenceGoodsId' | 'goodsName' | 'goodsUnitAmount' | 'goodsQuantity'> {
    referenceGoodsId?: Goods['referenceGoodsId'];
    goodsName: Goods['goodsName'];
    goodsUnitAmount: NonNullable<Goods['goodsUnitAmount']>;
    goodsQuantity: NonNullable<Goods['goodsQuantity']>;
}

export type AgenticTokenGoodsInput = Goods | AgenticTokenGoodsView;

export interface AgenticTokenOrderBase extends Omit<Order, 'orderAmount' | 'referenceOrderId' | 'merchant' | 'goods' | 'paymentAmount'> {
    orderAmount?: Order['orderAmount'];
    referenceOrderId?: Order['referenceOrderId'];
    paymentAmount: NonNullable<Order['paymentAmount']>;
    merchant?: Merchant;
    goods?: AgenticTokenGoodsInput[];
}

export type AgenticTokenOrderInput = Order | AgenticTokenOrderBase;

/** Wire-format AlipayBindPaymentMethodResponse; property names match the API JSON. */
export interface AlipayBindPaymentMethodResponse {
    "bindingSessionData"?: string;
    "bindingSessionExpiryTime"?: string;
    "normalUrl"?: string;
    "result"?: BindPaymentMethodModels.Result;
}

/** Wire-format AlipayCreateAuthenticationSessionResponse; property names match the API JSON. */
export interface AlipayCreateAuthenticationSessionResponse {
    "authenticationSessionExpiryTime"?: string;
    "normalUrl"?: string;
    "result": CreateAuthenticationSessionModels.Result;
    "sdHash"?: string;
}

/** Wire-format AlipayCreateBindingSessionResponse; property names match the API JSON. */
export interface AlipayCreateBindingSessionResponse {
    "bindingSessionData"?: string;
    "bindingSessionExpiryTime"?: string;
    "normalUrl"?: string;
    "result": CreateBindingSessionModels.Result;
}

/** Wire-format AlipayInquireAccountInfoResponse; property names match the API JSON. */
export interface AlipayInquireAccountInfoResponse {
    "paymentMethods"?: Array<InquireAccountInfoModels.AgenticBoundPaymentMethod>;
    "result": InquireAccountInfoModels.Result;
}

/** Wire-format AlipayInquirePaymentTokenResponse; property names match the API JSON. */
export interface AlipayInquirePaymentTokenResponse {
    "paymentToken"?: InquirePaymentTokenModels.AgenticPaymentToken;
    "result": InquirePaymentTokenModels.Result;
}

/** Typed BindPaymentMethod operation for the signed Antom client. */
export const bindPaymentMethod = /*#__PURE__*/ defineOperation<AlipayBindPaymentMethodRequest, AlipayBindPaymentMethodResponse>("/ams/api/v1/agenticPayment/bindPaymentMethod");

/** Typed CreateAuthenticationSession operation for the signed Antom client. */
export const createAuthenticationSession = /*#__PURE__*/ defineOperation<AlipayCreateAuthenticationSessionRequest, AlipayCreateAuthenticationSessionResponse>("/ams/api/v1/agenticPayment/createAuthenticationSession");

/** Typed CreateBindingSession operation for the signed Antom client. */
export const createBindingSession = /*#__PURE__*/ defineOperation<AlipayCreateBindingSessionRequest, AlipayCreateBindingSessionResponse>("/ams/api/v1/agenticPayment/createBindingSession");

/** Typed InquireAccountInfo operation for the signed Antom client. */
export const inquireAccountInfo = /*#__PURE__*/ defineOperation<AlipayInquireAccountInfoRequest, AlipayInquireAccountInfoResponse>("/ams/api/v1/agenticPayment/inquireAccountInfo");

/** Typed InquirePaymentToken operation for the signed Antom client. */
export const inquirePaymentToken = /*#__PURE__*/ defineOperation<AlipayInquirePaymentTokenRequest, AlipayInquirePaymentTokenResponse>("/ams/api/v1/agenticPayment/inquirePaymentToken");

/** Create the immutable agentic resource tree. */
export function createAgenticResource(execute: OperationExecutor) {
    return Object.freeze({
        agenticPaymentBindPaymentMethod: bindOperation(execute, bindPaymentMethod),
        agenticPaymentCreateAuthenticationSession: bindOperation(execute, createAuthenticationSession),
        agenticPaymentCreateBindingSession: bindOperation(execute, createBindingSession),
        agenticPaymentInquireAccountInfo: bindOperation(execute, inquireAccountInfo),
        agenticPaymentInquirePaymentToken: bindOperation(execute, inquirePaymentToken)
    });
}

/** Public methods available on the agentic resource. */
export type AgenticResource = ReturnType<typeof createAgenticResource>;
