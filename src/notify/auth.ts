import type { AlipayNotify } from './base.js';

/** Authorization lifecycle notification payload. */
export interface AlipayAuthNotify extends AlipayNotify {
  authorizationNotifyType?: string;
  authClientId?: string;
  /** Access token for the corresponding user-resource scope. */
  accessToken?: string;
  authState?: string;
  /** Authorization code used to obtain an access token. */
  authCode?: string;
  /** Reason for authorization cancellation. */
  reason?: string;
  userLoginId?: string;
  userId?: string;
  passThroughInfo?: string;
}
