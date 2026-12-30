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
  /**
   * The optional original event time in ISO 8601 UTC format with second precision,
   * for example 2026-12-30T06:00:00Z. Omitted if the time is missing or cannot be parsed.
   */
  eventTimestamp?: string;
  payload?: EventPayload;
}

/** Meter event error notification payload. */
export interface AlipayMeterEventNotify extends AlipayNotify {
  eventName?: string;
  errorEvents?: ErrorEvent[];
}
