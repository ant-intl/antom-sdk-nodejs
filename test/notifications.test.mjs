import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
// Reviewed Java baseline and retained Credit Note conventions; never infer expectations from SDK types.
const contracts = JSON.parse(readFileSync(new URL('./resources/notification-contracts.json', import.meta.url), 'utf8'));
const models = { ...contracts.notifications, ...contracts.nestedModels };
const imports = [...new Set([
  ...Object.keys(models), ...contracts.sharedTypes,
  'AlipayCreditNoteResultNotify', 'InvoiceNotificationSubscriptionInfo',
])];

function inheritedFields(name) {
  const model = models[name];
  return { ...(model.extends ? inheritedFields(model.extends) : {}), ...model.fields };
}

function contractAssertions() {
  return Object.keys(models).map(name => {
    const fields = inheritedFields(name);
    const keys = Object.keys(fields).map(key => JSON.stringify(key)).join(' | ');
    return [
      `type ${name}Keys = Expect<Equal<keyof ${name}, ${keys}>>;`,
      ...Object.entries(fields).flatMap(([key, type]) => [
        `type ${name}_${key} = Expect<Equal<${name}[${JSON.stringify(key)}], (${type}) | undefined>>;`,
        `type ${name}_${key}_optional = Expect<{} extends Pick<${name}, ${JSON.stringify(key)}> ? true : false>;`,
      ]),
      ...(models[name].absent ?? []).map(key =>
        `type ${name}_${key}_absent = Expect<Equal<Extract<keyof ${name}, ${JSON.stringify(key)}>, never>>;`),
    ].join('\n');
  }).join('\n');
}

test('reviewed notification inventory covers the pinned Java baseline and Credit Note exception', () => {
  assert.equal(contracts.javaBaseline, '12148d26c34d1ba5acd07543fbc135280a7526c3');
  assert.ok(contracts.javaSource.includes(`/tree/${contracts.javaBaseline}/`));
  assert.equal(Object.keys(contracts.notifications).length, 21);
  assert.equal(contracts.notifications.AlipaySubscriptionPayNotify.extends, 'AlipayPayResultNotify');
  for (const name of ['AlipayCardBillNotify', 'AlipayCardStatusNotify', 'AlipayCardTransactionEventNotify']) {
    assert.equal(contracts.notifications[name].extends, null);
  }
  assert.equal(contracts.creditNoteException.alias, 'AlipayCreditNoteResultNotify');
  assert.equal(contracts.notifications.AlipayCreditNoteNotify.fields.notifyId, 'string');
  assert.equal(contracts.nestedModels.CreditNoteNotificationItem.fields.metadata, 'Record<string, string>');
});

// Compile payloads for all 20 concrete Java public names, plus the base and retained Credit Note name.
// These check compile-time contracts, not signature verification or runtime payload validation.
const payloads = `
  const amount: Amount = { currency: 'USD', value: '100' };
  const result: Result = { resultCode: 'SUCCESS', resultStatus: 'S' };
  const time = '2026-11-30T00:00:00Z';
  const base: AlipayNotify = { notifyType: 'FUTURE_EVENT', result };
  const pay: AlipayPayResultNotify = {
    ...base, paymentRequestId: 'pay-request', paymentId: 'pay', paymentAmount: amount,
    paymentCreateTime: time, paymentTime: time, metadata: '{"order":"1"}',
    paymentQuote: { quoteCurrencyPair: 'USD/EUR', quotePrice: 0.95, guaranteed: true },
    promotionResult: [{ promotionType: 'DISCOUNT', discount: { savingsAmount: amount } }],
    retryInfo: { availableRetries: 1, orderId: 'order', paymentAttempts: [{ attemptAt: time, attemptResponse: 'SUCCESS' }] },
    paymentResultInfo: { authorizationCode: 'approved', incrementalAuthorizationAvailable: true },
    popRiskDecisionResultInfo: { postRiskDecision: 'FUTURE_DECISION' },
    authReviewStatus: 'FUTURE_REVIEW', authExpiryTime: time,
  };
  const capture: AlipayCaptureResultNotify = { ...base, captureRequestId: 'capture-request', captureAmount: amount, captureTime: time };
  const refund: AlipayRefundNotify = { ...base, refundStatus: 'FUTURE_STATUS', refundAmount: amount, metadata: '{}' };
  const directRefund: AlipayDirectRefundNotify = {
    ...base, refundToAmount: amount, refundFromAmount: amount,
    refundFromMethod: { customerId: 'customer', grantToken: 'example', refundFromMethodType: 'FUTURE_METHOD' },
  };
  const subscription: AlipaySubscriptionNotify = {
    ...base, subscriptionStatus: 'FUTURE_STATUS', subscriptionNotificationType: 'FUTURE_EVENT',
    allowAccumulate: false, periodRule: { periodType: 'MONTH', periodCount: 1, price: amount },
  };
  const subscriptionPay: AlipaySubscriptionPayNotify = {
    ...pay, subscriptionId: 'subscription', phaseNo: '1', periodStartTime: time, periodEndTime: time,
  };
  const inheritedAmount: Amount | undefined = subscriptionPay.paymentAmount;
  const inheritedMetadata: string | undefined = subscriptionPay.metadata;
  const inheritedRetry: PayQueryModels.RetryInfo | undefined = subscriptionPay.retryInfo;
  const subscriptionCancel: AlipaySubscriptionCancelNotify = {
    ...base, paymentAmount: amount, subscriptionOrderStatus: 'FUTURE_EVENT', subscriptionTransId: 'transaction',
  };
  const auth: AlipayAuthNotify = { ...base, authorizationNotifyType: 'FUTURE_EVENT', authState: 'state', passThroughInfo: '{}' };
  const billing: AlipayBillingSubscriptionNotify = { ...base, status: 'FUTURE_STATUS', eventTime: time, fixedAmount: amount };
  const invoice: AlipayInvoiceNotify = {
    ...base, invoiceStatus: 'FUTURE_STATUS', invoiceAmount: amount,
    paymentInfo: { result, paymentId: 'pay', paymentAmount: amount, paymentTime: time },
    subscription: { subscriptionStartTime: time, subscriptionEndTime: null, allowRetry: true },
  };
  const invoiceWithoutPayment: AlipayInvoiceNotify = { paymentInfo: null, subscription: null };
  const dispute: AlipayDisputeNotify = {
    ...base, disputeNotificationType: 'FUTURE_EVENT', disputeJudgedResult: 'FUTURE_JUDGMENT',
    disputeAcceptReason: 'FUTURE_REASON', defendable: true, disputeAmount: amount,
    issuerComments: { cardholderComments: 'comment', reasonOfInvalidAuthorization: 'reason', explanationOfCreditPresented: 'credit', judgeReason: 'judgment' },
  };
  const document: AlipayDefenseDocumentNotify = {
    ...base, defenseFile: { fileName: 'defense.pdf', fileFormat: 'FUTURE_FORMAT', fileMd5: 'digest' },
    recommendedEvidence: { RECEIPT: 'Provide a receipt' },
  };
  const strategy: AlipayDefenseStrategySuggestionNotify = {
    ...base, evidenceList: [{ evidenceTag: 'RECEIPT', obtained: false, winRateContribution: 'FUTURE_LEVEL' }],
  };
  const bill: AlipayCardBillNotify = { billNo: 'bill', billStatus: 'FUTURE_STATUS', tradeAmount: amount, billFailReason: { errorCode: 'DECLINED', errorDesc: 'declined' }, metadata: { order: '1' } };
  const cardStatus: AlipayCardStatusNotify = { assetId: 'card', operateType: 'FUTURE_OPERATION', cardStatus: 'FUTURE_STATUS', createdTime: time };
  const cardTransaction: AlipayCardTransactionEventNotify = {
    eventId: 'event', lifecycleId: 'lifecycle', eventType: 'FUTURE_EVENT', status: 'FUTURE_STATUS',
    transactionTime: time, transactionAmount: amount, exchangeRate: '0.95',
    merchantInfo: { name: 'Shop', region: 'US', mcc: '5411' }, metadata: { order: '1' },
  };
  const transfer: AlipayABATransferNotify = {
    ...base, transferResult: result, transferFinishTime: time,
    transferFromDetail: { transferFromAmount: amount, transferFromMethod: { paymentMethodType: 'BALANCE' } },
    transferToDetail: { transferToCurrency: 'USD', purposeCode: 'GSD', transferToMethod: { paymentMethodType: 'BALANCE' }, actualTransferToAmount: amount },
  };
  const vaulting: AlipayVaultingNotify = { ...base, paymentMethodDetail: { paymentMethodType: 'CARD', extendInfo: '{}' }, metadata: '{}', vaultingCreateTime: time };
  const meter: AlipayMeterEventNotify = {
    ...base, eventName: 'usage', errorEvents: [{ errorCode: 'REJECTED', idempotencyKey: 'event', eventTimestamp: '2026-12-30T06:00:00Z', payload: { value: '100', customerId: 'customer' } }, { errorCode: 'REJECTED' }],
  };
  const credit: AlipayCreditNoteNotify = {
    ...base, notifyId: 'delivery', creditNoteRequestId: 'credit-request', creditNoteNotificationType: 'FUTURE_EVENT',
    creditNote: { status: 'FUTURE_STATUS', refundAmount: null, refundStatus: null, refundId: null, refundDestination: null,
      items: [{ creditNoteItemId: 'item', quantity: 2, direction: 'C', unitAmount: amount, itemAmount: amount, metadata: { order: '1' } }] },
    invoice: { originalAmount: amount, prePaymentCreditNotesAmount: amount, postPaymentCreditNotesAmount: amount, adjustedAmount: amount },
  };
  const retainedCredit: AlipayCreditNoteResultNotify = credit;
  const retainedCreditFields: AlipayCreditNoteResultNotify = {
    ...retainedCredit, notifyId: 'delivery', creditNote: { items: [{ metadata: { order: '1' } }] },
  };
  type CreditAlias = Expect<Equal<AlipayCreditNoteNotify, AlipayCreditNoteResultNotify>>;
  type InvoiceSubscriptionEnd = Expect<Equal<InvoiceNotificationSubscriptionInfo['subscriptionEndTime'], string | null | undefined>>;
  type SharedSubscriptionEnd = Expect<Equal<SubscriptionInfo['subscriptionEndTime'], string | undefined>>;
  type InvoiceSubscriptionKeys = Expect<Equal<keyof InvoiceNotificationSubscriptionInfo, keyof SubscriptionInfo>>;
  type OtherSubscriptionFields = Expect<Equal<Omit<InvoiceNotificationSubscriptionInfo, 'subscriptionEndTime'>, Omit<SubscriptionInfo, 'subscriptionEndTime'>>>;

  // @ts-expect-error Minor-unit amounts remain strings.
  const numericAmount: AlipayPayResultNotify = { paymentAmount: { currency: 'USD', value: 100 } };
  // @ts-expect-error Quote prices retain the shared numeric contract.
  const stringQuote: AlipayRefundNotify = { settlementQuote: { quoteCurrencyPair: 'USD/EUR', quotePrice: '0.95' } };
  // @ts-expect-error Credit Note v1.8 item quantity is numeric.
  const stringQuantity: AlipayCreditNoteNotify = { creditNote: { items: [{ quantity: '2' }] } };
  // @ts-expect-error Payment metadata is JSON text, not an object.
  const objectPaymentMetadata: AlipayPayResultNotify = { metadata: { order: '1' } };
  // @ts-expect-error Refund metadata is JSON text.
  const objectRefundMetadata: AlipayRefundNotify = { metadata: {} };
  // @ts-expect-error Vaulting metadata is JSON text.
  const objectVaultingMetadata: AlipayVaultingNotify = { metadata: {} };
  // @ts-expect-error Card metadata is a map, not JSON text.
  const stringCardMetadata: AlipayCardBillNotify = { metadata: '{}' };
  // @ts-expect-error Map values must be strings.
  const numericMapValue: AlipayCardTransactionEventNotify = { metadata: { count: 1 } };
  // @ts-expect-error Event timestamps must be strings when present.
  const numericTimestamp: AlipayMeterEventNotify = { errorEvents: [{ eventTimestamp: 1795996800000 }] };
  // @ts-expect-error Meter payload has known fields, not an arbitrary dictionary.
  const unknownMeterPayload: AlipayMeterEventNotify = { errorEvents: [{ payload: { unexpected: 'value' } }] };
  // @ts-expect-error Accumulation flags are native booleans.
  const stringAccumulate: AlipaySubscriptionNotify = { allowAccumulate: 'true' };
  // @ts-expect-error Dispute flags are native booleans.
  const stringDefendable: AlipayDisputeNotify = { defendable: 'false' };
  // @ts-expect-error Evidence flags are native booleans.
  const stringObtained: AlipayDefenseStrategySuggestionNotify = { evidenceList: [{ obtained: 'true' }] };
  // @ts-expect-error Evidence entries are structured objects, not strings.
  const invalidEvidence: AlipayDefenseStrategySuggestionNotify = { evidenceList: ['RECEIPT'] };
  // @ts-expect-error Known evidence objects do not admit arbitrary fields.
  const unknownEvidenceField: AlipayDefenseStrategySuggestionNotify = { evidenceList: [{ unknownEvidence: 'value' }] };
  // @ts-expect-error Card bills do not inherit AlipayNotify.
  const billWithNotifyType: AlipayCardBillNotify = { notifyType: 'CARD' };
  // @ts-expect-error Card status does not inherit AlipayNotify.
  const cardStatusWithResult: AlipayCardStatusNotify = { result };
  // @ts-expect-error Card transactions do not inherit AlipayNotify.
  const transactionWithNotifyType: AlipayCardTransactionEventNotify = { notifyType: 'CARD' };
  // @ts-expect-error Credit Note notification IDs are strings.
  const numericNotifyId: AlipayCreditNoteNotify = { notifyId: 1 };
  // @ts-expect-error Credit Note item metadata values must be strings.
  const numericItemMetadata: AlipayCreditNoteResultNotify = { creditNote: { items: [{ metadata: { count: 1 } }] } };
  // @ts-expect-error ISO dates remain strings.
  const dateObject: AlipayInvoiceNotify = { paymentInfo: { paymentTime: new Date() } };
`;

for (const [label, entry] of Object.entries({
  source: './src/index.js', commonjs: './dist/cjs/index.js', esm: './dist/esm/index.js',
})) {
  test(`${label} exposes all notification contracts and accepts representative typed payloads`, () => {
    const file = join(root, '.notifications-consumer.mts');
    const content = `
      import type { ${imports.join(', ')} } from ${JSON.stringify(entry)};
      type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends
        (<T>() => T extends B ? 1 : 2) ? true : false;
      type Expect<T extends true> = T;
      ${contractAssertions()}
      ${payloads}
    `;
    const options = {
      strict: true, noEmit: true, target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.Node16, moduleResolution: ts.ModuleResolutionKind.Node16,
      typeRoots: [join(root, 'node_modules/@types')],
    };
    const host = ts.createCompilerHost(options);
    const getSourceFile = host.getSourceFile.bind(host);
    host.getSourceFile = (name, languageVersion, onError, shouldCreate) => name === file
      ? ts.createSourceFile(name, content, languageVersion, true)
      : getSourceFile(name, languageVersion, onError, shouldCreate);
    host.writeFile = () => { throw new Error('Notification type checks must not emit files.'); };
    const program = ts.createProgram([file], options, host);
    const diagnostics = ts.getPreEmitDiagnostics(program);
    assert.deepEqual(diagnostics.map(d => {
      const position = d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start) : undefined;
      return `${d.file?.fileName ?? ''}:${position ? position.line + 1 : ''} ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`;
    }), []);
  });
}
