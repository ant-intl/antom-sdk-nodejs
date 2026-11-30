import type { AcquirerInfo, Amount } from '../generated/share.js';
import type { AlipayNotify } from './base.js';

/** Issuer and cardholder comments on a dispute. */
export interface IssuerComments {
  cardholderComments?: string;
  reasonOfInvalidAuthorization?: string;
  explanationOfCreditPresented?: string;
  judgeReason?: string;
}

/** Generated defense material metadata; the file body is not included. */
export interface DisputeDefenseFile {
  fileName?: string;
  /** Material format: PDF or WORD. */
  fileFormat?: string;
  /** MD5 of the material body, in lowercase hexadecimal text. */
  fileMd5?: string;
}

/** Evidence recommended for a dispute defense. */
export interface DisputeEvidenceRecommendation {
  evidenceTag?: string;
  /** Whether Antom has obtained the evidence. */
  obtained?: boolean;
  /** Contribution level: HIGH, MEDIUM, or LOW. */
  winRateContribution?: string;
}

/** Dispute notification payload. Date and time fields retain ISO 8601 text. */
export interface AlipayDisputeNotify extends AlipayNotify {
  paymentRequestId?: string;
  disputeId?: string;
  paymentId?: string;
  disputeTime?: string;
  /** Cancellation time for DISPUTE_CANCELLED. */
  disputeCancelledTime?: string;
  /** Defense acceptance time for DEFENSE_SUPPLIED. */
  defenseSuppliedTime?: string;
  disputeAmount?: Amount;
  /** Event: DISPUTE_CREATED, DISPUTE_JUDGED, DISPUTE_CANCELLED, DEFENSE_SUPPLIED, DEFENSE_DUE_ALERT, DISPUTE_ACCEPTED, or RDR_RESOLVED. */
  disputeNotificationType?: string;
  disputeReasonMsg?: string;
  disputeJudgedTime?: string;
  disputeJudgedAmount?: Amount;
  /** Judgment: ACCEPT_BY_CUSTOMER, ACCEPT_BY_MERCHANT, VALIDATE_SUCCESS, or VALIDATE_FAIL. */
  disputeJudgedResult?: string;
  defenseDueTime?: string;
  disputeReasonCode?: string;
  disputeSource?: string;
  arn?: string;
  /** Acceptance reason: MERCHANT_ACCEPTED, TIMEOUT, or MANUAL_PROCESSING_ACCEPTED. */
  disputeAcceptReason?: string;
  disputeAcceptTime?: string;
  disputeType?: string;
  defendable?: boolean;
  captureId?: string;
  autoDefendReason?: string;
  acquirerInfo?: AcquirerInfo;
  issuerComments?: IssuerComments;
}

/** Generated dispute defense document notification payload. */
export interface AlipayDefenseDocumentNotify extends AlipayNotify {
  disputeId?: string;
  /** Notification time in ISO 8601 text with timezone. */
  notifyTime?: string;
  defenseFile?: DisputeDefenseFile;
  winRateLevel?: string;
  /** Evidence tags mapped to requirement descriptions. */
  recommendedEvidence?: Record<string, string>;
  suggestionsForImprovement?: string;
}

/** Dispute defense strategy suggestion notification payload. */
export interface AlipayDefenseStrategySuggestionNotify extends AlipayNotify {
  disputeId?: string;
  /** Notification time in ISO 8601 text with timezone. */
  notifyTime?: string;
  /** Predicted win-rate level: HIGH, MEDIUM, or LOW. */
  winRateLevel?: string;
  evidenceList?: DisputeEvidenceRecommendation[];
  cardholderDisputeReason?: string;
  defenseStrategyDescription?: string;
}
