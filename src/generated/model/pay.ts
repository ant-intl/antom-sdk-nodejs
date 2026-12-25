/* Generated operation-scoped models for pay. */
import type { Amount, AutomaticTax, BillingDiscount, CodeDetail, ResultStatusType } from '../share.js';

/** Wire-format ChallengeActionForm; property names match the API JSON. */
export interface ChallengeActionForm {
    "challengeRenderValue"?: string;
    "challengeType"?: ChallengeType;
    "extendInfo"?: string;
    "triggerSource"?: ChallengeTriggerSourceType;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type ChallengeTriggerSourceType = 'AMS' | 'CHANNEL';

/* Generated from the Antom OpenAPI schema. */
/** Wire values accepted by the API. */
export type ChallengeType = 'SMS_OTP' | 'PLAINTEXT_CARD_NO' | 'CARD_EXPIRE_DATE';

/** Wire-format InlineCreatedSubscription; property names match the API JSON. */
export interface InlineCreatedSubscription {
    "billingCycleAnchor"?: string;
    "collectionMethod"?: string;
    "currentPeriodEnd"?: string;
    "currentPeriodStart"?: string;
    "customerId"?: string;
    "description"?: string;
    "discounts"?: Array<BillingDiscount>;
    "invoiceId"?: string;
    "sendReceipt"?: boolean;
    "status"?: string;
    "subscriptionId"?: string;
    "subscriptionItems"?: Array<InlineCreatedSubscriptionItem>;
    "subscriptionNotifyUrl"?: string;
    "trialEnd"?: string;
    "trialStart"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format InlineCreatedSubscriptionItem; property names match the API JSON. */
export interface InlineCreatedSubscriptionItem {
    "itemId"?: string;
    "priceId"?: string;
    "quantity"?: string;
}

/** Wire-format InlinePaySubscription; property names match the API JSON. */
export interface InlinePaySubscription {
    "automaticTax"?: AutomaticTax;
    "cancelAtPeriodEnd"?: boolean | null;
    "collectionMethod"?: string | null;
    "customerDetails"?: InlineSubscriptionCustomerDetails;
    "customerEmail"?: string | null;
    "customerId"?: string | null;
    "description"?: string | null;
    "discounts"?: Array<BillingDiscount> | null;
    "paymentBehavior"?: string | null;
    "priceItems"?: Array<InlineSubscriptionPriceItem>;
    "sendReceipt"?: boolean | null;
    "subscriptionNotifyUrl"?: string | null;
    "taxCalculationId"?: string | null;
    "trialSettings"?: InlineSubscriptionTrialSettings;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format InlineSubscriptionAddress; property names match the API JSON. */
export interface InlineSubscriptionAddress {
    "address"?: string | null;
    "addressDetail"?: string | null;
    "city"?: string | null;
    "country"?: string | null;
    "state"?: string | null;
    "zipcode"?: string | null;
}

/** Wire-format InlineSubscriptionCustomerDetails; property names match the API JSON. */
export interface InlineSubscriptionCustomerDetails {
    "billingAddress"?: InlineSubscriptionAddress;
    "shippingAddress"?: InlineSubscriptionAddress;
}

/** Wire-format InlineSubscriptionPriceItem; property names match the API JSON. */
export interface InlineSubscriptionPriceItem {
    "paymentWithSpecifiedAmount"?: Amount;
    "priceId"?: string;
    "quantity"?: number | null;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format InlineSubscriptionTrialSettings; property names match the API JSON. */
export interface InlineSubscriptionTrialSettings {
    "trialEnd"?: string | null;
    "trialPeriodDays"?: number | null;
}

/** Wire-format OrderCodeForm; property names match the API JSON. */
export interface OrderCodeForm {
    "codeDetails": Array<CodeDetail>;
    "expireTime": string;
    "extendInfo"?: string;
    "paymentMethodType"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format PayInvoiceCreation; property names match the API JSON. */
export interface PayInvoiceCreation {
    "enabled"?: string;
}

/* Generated from the Antom OpenAPI schema. */
/** Wire-format PaymentVerificationData; property names match the API JSON. */
export interface PaymentVerificationData {
    "authenticationCode"?: string;
    "verifyRequestId"?: string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
