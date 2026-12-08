/** Prepare pay wire values without mutating caller-owned objects. */
export function preparePayDeclaration(path: string, body: unknown): unknown {
  if (path !== '/ams/api/v1/payments/pay' && path !== '/ams/sandbox/api/v1/payments/pay'
    && path !== '/v1/payments/pay') return body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) return body;
  const request = body as Record<string, unknown>;
  const order = request.order;
  if (!order || typeof order !== 'object' || Array.isArray(order)) return body;
  const fields = order as Record<string, unknown>;
  if (typeof fields.needDeclaration !== 'boolean') return body;
  return { ...request, order: { ...fields, needDeclaration: fields.needDeclaration ? 'true' : 'false' } };
}
