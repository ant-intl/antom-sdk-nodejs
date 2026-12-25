import type { Result } from '../result.js';
import type { TransferFromDetail, TransferToDetail } from '../generated/share.js';
import type { AlipayNotify } from './base.js';

/** ABA transfer-result notification payload. */
export interface AlipayABATransferNotify extends AlipayNotify {
  transferRequestId?: string;
  transferId?: string;
  transferResult?: Result;
  /** Transfer finishing time in ISO 8601 text. */
  transferFinishTime?: string;
  transferFromDetail?: TransferFromDetail;
  transferToDetail?: TransferToDetail;
}
