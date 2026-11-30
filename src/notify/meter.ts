import type { AlipayNotify } from './base.js';

/** Original metering event payload. */
export interface EventPayload {
  /** Event amount in smallest units, encoded as an integer string. */
  value?: string;
  customerId?: string;
}

/** Details of a rejected metering event. */
export interface ErrorEvent {
  errorCode?: string;
  idempotencyKey?: string;
  /** Original event time as a 13-digit millisecond timestamp. */
  eventTimestamp?: number;
  payload?: EventPayload;
}

/** Meter event error notification payload. */
export interface AlipayMeterEventNotify extends AlipayNotify {
  eventName?: string;
  errorEvents?: ErrorEvent[];
}
