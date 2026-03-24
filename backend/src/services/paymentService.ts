import { v4 as uuid } from 'uuid';
import { db } from '../repositories/inMemoryDb.js';
import { sha256, signReceiptPayload } from '../utils/crypto.js';
import type { JournalEntry, PaymentEvent, PaymentIntent, PaymentStatus } from '../types/domain.js';

const RECEIPT_SECRET = 'bongisa-receipt-secret';

export const createPaymentIntent = (params: {
  obligationId: string;
  amount: number;
  channel: 'mobile_money' | 'agent' | 'cashdesk' | 'bank';
  idempotencyKey: string;
}) => {
  if (db.idempotencyKeys.has(params.idempotencyKey)) {
    const existing = Array.from(db.paymentIntents.values()).find((x) => x.idempotencyKey === params.idempotencyKey);
    if (!existing) throw new Error('Duplicate idempotency key');
    return existing;
  }

  const intent: PaymentIntent = {
    id: uuid(),
    obligationId: params.obligationId,
    reference: `TX-${Date.now()}`,
    amount: params.amount,
    channel: params.channel,
    status: 'pending',
    idempotencyKey: params.idempotencyKey,
    createdAt: new Date().toISOString(),
  };

  db.paymentIntents.set(intent.id, intent);
  db.idempotencyKeys.add(params.idempotencyKey);
  appendEvent(intent.id, 'created', { amount: params.amount });
  appendEvent(intent.id, 'pending', { provider: 'mock-mobile-money' });
  appendAudit('system', 'payment_intent_created', { paymentIntentId: intent.id });

  return intent;
};

export const appendPaymentStatus = (paymentIntentId: string, status: PaymentStatus) => {
  const paymentIntent = db.paymentIntents.get(paymentIntentId);
  if (!paymentIntent) throw new Error('Payment intent not found');

  paymentIntent.status = status;
  db.paymentIntents.set(paymentIntentId, paymentIntent);
  appendEvent(paymentIntentId, status, { status });

  if (status === 'success') {
    const obligation = db.obligations.get(paymentIntent.obligationId);
    if (obligation) {
      obligation.paidAmount += paymentIntent.amount;
      obligation.status = obligation.paidAmount >= obligation.totalAmount ? 'paid' : 'partially_paid';
      db.obligations.set(obligation.id, obligation);
    }

    addDoubleEntry(paymentIntent);
    const receipt = createReceipt(paymentIntent.id);
    appendAudit('institution', 'payment_success', { paymentIntentId, receiptReference: receipt.reference });
    return { paymentIntent, receipt };
  }

  appendAudit('system', `payment_${status}`, { paymentIntentId });
  return { paymentIntent };
};

export const verifyReceipt = (reference: string) => {
  const receipt = Array.from(db.receipts.values()).find((r) => r.reference === reference);
  if (!receipt) return null;

  const validHash = sha256(receipt.signedPayload) === receipt.hash;
  return {
    receipt,
    valid: validHash,
  };
};

const createReceipt = (paymentIntentId: string) => {
  const paymentIntent = db.paymentIntents.get(paymentIntentId);
  if (!paymentIntent) throw new Error('Payment intent not found for receipt');

  const payload = JSON.stringify({
    paymentIntentId,
    reference: paymentIntent.reference,
    amount: paymentIntent.amount,
    status: paymentIntent.status,
    at: new Date().toISOString(),
  });

  const signedPayload = signReceiptPayload(payload, RECEIPT_SECRET);
  const hash = sha256(signedPayload);

  const receipt = {
    id: uuid(),
    paymentIntentId,
    reference: `REC-${Date.now()}`,
    hash,
    signedPayload,
    qrContent: `bongisa://verify?receipt=${hash}`,
    createdAt: new Date().toISOString(),
  };

  db.receipts.set(receipt.id, receipt);
  return receipt;
};

const addDoubleEntry = (paymentIntent: PaymentIntent) => {
  const entries: JournalEntry[] = [
    {
      id: uuid(),
      paymentIntentId: paymentIntent.id,
      accountCode: '101-MOBILE-CASH',
      side: 'debit',
      amount: paymentIntent.amount,
      createdAt: new Date().toISOString(),
    },
    {
      id: uuid(),
      paymentIntentId: paymentIntent.id,
      accountCode: '401-OBLIGATION-REVENUE',
      side: 'credit',
      amount: paymentIntent.amount,
      createdAt: new Date().toISOString(),
    },
  ];

  db.journalEntries.set(paymentIntent.id, entries);
};

const appendEvent = (paymentIntentId: string, type: PaymentEvent['type'], payload: Record<string, unknown>) => {
  const events = db.paymentEvents.get(paymentIntentId) || [];
  events.push({
    id: uuid(),
    paymentIntentId,
    type,
    payload,
    createdAt: new Date().toISOString(),
  });
  db.paymentEvents.set(paymentIntentId, events);
};

const appendAudit = (actorType: 'agent' | 'client' | 'system' | 'institution', action: string, payload: Record<string, unknown>) => {
  db.auditLogs.push({
    id: uuid(),
    actorType,
    action,
    payload,
    createdAt: new Date().toISOString(),
  });
};
