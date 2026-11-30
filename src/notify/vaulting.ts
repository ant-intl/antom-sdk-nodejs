import type { AcquirerInfo, CustomizedInfo, PaymentMethodDetail } from '../generated/share.js';
import type { AlipayNotify } from './base.js';

/** Payment method vaulting notification payload. */
export interface AlipayVaultingNotify extends AlipayNotify {
  vaultingRequestId?: string;
  paymentMethodDetail?: PaymentMethodDetail;
  /** Vaulting creation time in ISO 8601 text. */
  vaultingCreateTime?: string;
  acquirerInfo?: AcquirerInfo;
  customizedInfo?: CustomizedInfo;
  /** Merchant metadata encoded as JSON text. */
  metadata?: string;
}
