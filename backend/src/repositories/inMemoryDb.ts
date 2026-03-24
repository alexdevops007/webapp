import type { AuditLog, Customer, JournalEntry, Obligation, Organization, PaymentEvent, PaymentIntent, Receipt } from '../types/domain.js';

export const db = {
  organizations: new Map<string, Organization>(),
  customers: new Map<string, Customer>(),
  obligations: new Map<string, Obligation>(),
  paymentIntents: new Map<string, PaymentIntent>(),
  paymentEvents: new Map<string, PaymentEvent[]>(),
  journalEntries: new Map<string, JournalEntry[]>(),
  receipts: new Map<string, Receipt>(),
  idempotencyKeys: new Set<string>(),
  auditLogs: [] as AuditLog[],
  offlineQueue: [] as Array<Record<string, unknown>>,
};
