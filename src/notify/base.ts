import type { Result } from '../generated/share.js';

/** Common fields for business notifications that inherit AlipayNotify. */
export interface AlipayNotify {
  /** Business notification type. Unknown future values are supported. */
  notifyType?: string;
  /** Standard Antom result. */
  result?: Result;
}
