import type { Amount, EventMerchantInfo } from '../generated/share.js';

/** Card bill failure details. */
export interface FailReason {
  errorCode?: string;
  errorDesc?: string;
}

/** Standalone card bill notification; it does not inherit AlipayNotify. */
export interface AlipayCardBillNotify {
  billNo?: string;
  assetId?: string;
  maskedCardNo?: string;
  orderNo?: string;
  cardNickName?: string;
  /** Transaction time in ISO 8601 text. */
  transactionTime?: string;
  merchantName?: string;
  tradeAmount?: Amount;
  inAmount?: Amount;
  outAmount?: Amount;
  exchangeRate?: string;
  billType?: string;
  tradeCountry?: string;
  billStatus?: string;
  billFailReason?: FailReason;
  lastUpdate?: string;
  metadata?: Record<string, string>;
}

/** Standalone card status notification; it does not inherit AlipayNotify. */
export interface AlipayCardStatusNotify {
  requestId?: string;
  assetId?: string;
  /** Operation: ADD, FREEZE, UNFREEZE, or CANCEL. */
  operateType?: string;
  /** Card status: ACTIVE, FROZEN, or CANCEL. */
  cardStatus?: string;
  /** Creation time in ISO 8601 text. */
  createdTime?: string;
  /** Update time in ISO 8601 text. */
  updatedTime?: string;
  cardBrand?: string;
}

/** Flat card transaction event payload. Use eventId for callback deduplication. */
export interface AlipayCardTransactionEventNotify {
  eventId?: string;
  lifecycleId?: string;
  /** Event: AUTH, AUTH_CANCEL, CAPTURE, REFUND, CHARGEBACK, or REPAYMENT. Future values remain supported. */
  eventType?: string;
  /** Channel-correlated authorization time in ISO 8601 text. Omitted for AUTH or when unavailable. */
  authTime?: string;
  /** Authorization expiry in ISO 8601 text, for AUTH when available. */
  authExpireTime?: string;
  /** Authorization type: AUTH or PRE_AUTH, for AUTH events when available. */
  authType?: string;
  authCode?: string;
  /** Antom-normalized failure code for FAIL when a mapping exists. */
  failureReason?: string;
  /** Terminal event status: SUCCESS or FAIL. CAPTURE is SUCCESS-only. */
  status?: string;
  /** Balance: ANTOM_BIZ_ACCOUNT or ANTOM_FUND_ACCOUNT. CAPTURE uses ANTOM_BIZ_ACCOUNT. */
  balanceType?: string;
  /** Business event time in ISO 8601 text with timezone. */
  transactionTime?: string;
  /** CARD_PAYMENT for AUTH, CAPTURE, and REPAYMENT; CARD_REFUND for AUTH_CANCEL, REFUND, and CHARGEBACK. */
  billType?: string;
  /** Successful AUTH, CAPTURE, or REPAYMENT outflow. CAPTURE carries quoted zero in billing currency. */
  outAmount?: Amount;
  /** Successful AUTH_CANCEL, REFUND, or CHARGEBACK inflow when available. Omitted for CAPTURE. */
  inAmount?: Amount;
  /** BASE/QUOTE currency pair, sent with exchangeRate for cross-currency transactions when available. */
  exchangeCurrencyPair?: string;
  /** Quoted decimal rate: one major BASE unit equals this many QUOTE units. */
  exchangeRate?: string;
  /** Current event amount in original currency. CAPTURE uses the captured amount. */
  transactionAmount?: Amount;
  assetId?: string;
  maskedCardNo?: string;
  /** Original transaction program code, preserved across later card-profile changes. */
  cardProduct?: string;
  merchantInfo?: EventMerchantInfo;
  /** Approved context map. Notification profile v2.1 approves no keys, so this field is omitted. */
  metadata?: Record<string, string>;
}
