import { Router } from 'express';
import { z } from 'zod';
import { db } from '../repositories/inMemoryDb.js';
import { appendPaymentStatus, createPaymentIntent } from '../services/paymentService.js';

export const backofficeRoutes = Router();

backofficeRoutes.get('/organizations', (_req, res) => {
  res.json({ items: Array.from(db.organizations.values()) });
});

backofficeRoutes.get('/customers', (_req, res) => {
  res.json({ items: Array.from(db.customers.values()) });
});

backofficeRoutes.get('/obligations', (_req, res) => {
  res.json({ items: Array.from(db.obligations.values()) });
});

const createIntentSchema = z.object({
  obligationId: z.string().min(1),
  amount: z.number().positive(),
  channel: z.enum(['mobile_money', 'agent', 'cashdesk', 'bank']),
  idempotencyKey: z.string().min(6),
});

backofficeRoutes.post('/payment-intents', (req, res) => {
  const payload = createIntentSchema.parse(req.body);
  const intent = createPaymentIntent(payload);
  res.status(201).json(intent);
});

const statusSchema = z.object({
  status: z.enum(['pending', 'success', 'failed', 'reversed']),
});

backofficeRoutes.post('/payment-intents/:id/events', (req, res) => {
  const payload = statusSchema.parse(req.body);
  const result = appendPaymentStatus(req.params.id, payload.status);
  res.json(result);
});

backofficeRoutes.get('/transactions', (_req, res) => {
  res.json({ items: Array.from(db.paymentIntents.values()) });
});

backofficeRoutes.get('/transactions/:id/events', (req, res) => {
  res.json({ items: db.paymentEvents.get(req.params.id) || [] });
});

backofficeRoutes.get('/audit-logs', (_req, res) => {
  res.json({ items: db.auditLogs });
});

backofficeRoutes.get('/reconciliation/batches/current', (_req, res) => {
  const successfulPayments = Array.from(db.paymentIntents.values()).filter((x) => x.status === 'success');
  const total = successfulPayments.reduce((sum, tx) => sum + tx.amount, 0);
  res.json({
    batchReference: `RB-${new Date().toISOString().slice(0, 10)}`,
    count: successfulPayments.length,
    total,
    status: 'open',
  });
});

backofficeRoutes.get('/journal-entries', (_req, res) => {
  res.json({ items: Array.from(db.journalEntries.values()).flat() });
});
