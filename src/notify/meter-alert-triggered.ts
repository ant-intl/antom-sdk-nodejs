import type { AlipayNotify } from './base.js';

export interface AlipayMeterAlertTriggeredNotify extends AlipayNotify {
  /** Business notification type. */
  notifyType: string;
  /** Details of the meter alert that triggered this notification. */
  alertTriggered: MeterAlertTriggered;
}

export interface MeterAlertTriggered {
  /** Identifier of this alert occurrence. */
  triggerEventId: string;
  /** Identifier of the meter alert. */
  alertId: string;
  /** Title of the meter alert. */
  title: string;
  /** Configured threshold. Integers outside JavaScript's safe integer range may lose precision. */
  threshold: number;
  /** ISO 8601 time when the alert triggered. */
  triggerTime: string;
  /** Customer and meter usage associated with this occurrence. */
  payload: MeterAlertTriggeredPayload;
}

export interface MeterAlertTriggeredPayload {
  /** Identifier of the customer whose usage triggered the alert. */
  customerId: string;
  /** Identifier of the meter tracking usage. */
  meterId: string;
  /** Metered usage reported with the alert. */
  value: string;
}
