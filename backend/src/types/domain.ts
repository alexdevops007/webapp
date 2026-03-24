export type PaymentStatus = 'pending' | 'success' | 'failed' | 'reversed';

export interface Organization {
  id: string;
  name: string;
  vertical: 'school' | 'rent' | 'health' | 'cotisation' | 'merchant' | 'recovery';
  status: 'active' | 'suspended';
}

export interface Customer {
  id: string;
  organizationId: string;
  fullName: string;
  phone?: string;
}

export interface Obligation {
  id: string;
  organizationId: string;
  customerId: string;
  reference: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string;
  status: 'open' | 'partially_paid' | 'paid' | 'overdue';
}

export interface PaymentIntent {
  id: string;
  obligationId: string;
  reference: string;
  amount: number;
  channel: 'mobile_money' | 'agent' | 'cashdesk' | 'bank';
  status: PaymentStatus;
  idempotencyKey: string;
  createdAt: string;
}

export interface PaymentEvent {
  id: string;
  paymentIntentId: string;
  type: 'created' | 'pending' | 'success' | 'failed' | 'reversed';
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  paymentIntentId: string;
  accountCode: string;
  side: 'debit' | 'credit';
  amount: number;
  createdAt: string;
}

export interface Receipt {
  id: string;
  paymentIntentId: string;
  reference: string;
  hash: string;
  signedPayload: string;
  qrContent: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorType: 'agent' | 'client' | 'system' | 'institution';
  action: string;
  payload: Record<string, unknown>;
  createdAt: string;
}
