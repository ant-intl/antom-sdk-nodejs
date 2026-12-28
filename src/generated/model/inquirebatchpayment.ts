/* Generated operation-scoped models for inquirebatchpayment. */
import type { Amount, PaymentResultInfo, ResultStatusType } from '../share.js';

/** Wire-format AmsInquiryPaymentResult; property names match the API JSON. */
export interface AmsInquiryPaymentResult {
    "paymentAmount": Amount;
    "paymentId": string;
    "paymentRequestId": string;
    "paymentResultCode"?: string;
    "paymentResultInfo": PaymentResultInfo;
    "paymentResultMessage"?: string;
    "paymentStatus": string;
    "transactions"?: Array<BatchPaymentTransaction>;
}

/** Wire-format BatchPaymentTransaction; property names match the API JSON. */
export interface BatchPaymentTransaction {
    "transactionAmount": Amount;
    "transactionId": string;
    "transactionRequestId": string;
    "transactionResult": Result;
    "transactionStatus": string;
    "transactionType": string;
}

/** Wire-format Result; property names match the API JSON. */
export interface Result {
    "resultCode": string;
    "resultMessage"?: string;
    "resultStatus"?: ResultStatusType;
}
