import type { AlipayNotify } from './base.js';

/** Notification sent when a meter alert triggers. */
export interface AlipayMeterAlertTriggeredNotify extends AlipayNotify {
  notifyType: string;
  alertTriggered: MeterAlertTriggered;
}

/** Details of the meter alert trigger event. */
export interface MeterAlertTriggered {
  triggerEventId: string;
  alertId: string;
  title: string;
  /** JavaScript numbers can lose precision outside the safe integer range. */
  threshold: number;
  /** ISO 8601 timestamp of the trigger event. */
  triggerTime: string;
  payload: MeterAlertTriggeredPayload;
}

/** Meter data for the trigger event. */
export interface MeterAlertTriggeredPayload {
  customerId: string;
  meterId: string;
  value: string;
}
