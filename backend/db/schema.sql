CREATE TABLE organizations (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  vertical TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE users (
  id UUID PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id),
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE roles_permissions (
  id UUID PRIMARY KEY,
  role_code TEXT NOT NULL,
  permission_code TEXT NOT NULL,
  organization_id UUID REFERENCES organizations(id)
);

CREATE TABLE customers (
  id UUID PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id),
  full_name TEXT NOT NULL,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE obligations (
  id UUID PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id),
  customer_id UUID REFERENCES customers(id),
  reference TEXT NOT NULL UNIQUE,
  total_amount BIGINT NOT NULL,
  paid_amount BIGINT NOT NULL DEFAULT 0,
  due_date DATE NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE installments (
  id UUID PRIMARY KEY,
  obligation_id UUID REFERENCES obligations(id),
  amount BIGINT NOT NULL,
  due_date DATE NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payment_intents (
  id UUID PRIMARY KEY,
  obligation_id UUID REFERENCES obligations(id),
  reference TEXT NOT NULL UNIQUE,
  amount BIGINT NOT NULL,
  channel TEXT NOT NULL,
  status TEXT NOT NULL,
  idempotency_key TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payment_events (
  id UUID PRIMARY KEY,
  payment_intent_id UUID REFERENCES payment_intents(id),
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE journal_entries (
  id UUID PRIMARY KEY,
  payment_intent_id UUID REFERENCES payment_intents(id),
  account_code TEXT NOT NULL,
  side TEXT NOT NULL,
  amount BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE receipts (
  id UUID PRIMARY KEY,
  payment_intent_id UUID REFERENCES payment_intents(id),
  reference TEXT NOT NULL UNIQUE,
  hash TEXT NOT NULL,
  signed_payload TEXT NOT NULL,
  qr_content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE agents (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  device_id TEXT,
  last_sync_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reconciliation_batches (
  id UUID PRIMARY KEY,
  batch_reference TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL,
  total_amount BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE notification_events (
  id UUID PRIMARY KEY,
  obligation_id UUID REFERENCES obligations(id),
  channel TEXT NOT NULL,
  template_code TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  actor_type TEXT NOT NULL,
  action TEXT NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE idempotency_keys (
  id UUID PRIMARY KEY,
  idempotency_key TEXT NOT NULL UNIQUE,
  request_hash TEXT NOT NULL,
  response_snapshot JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE offline_sync_queue (
  id UUID PRIMARY KEY,
  agent_id UUID,
  payload JSONB NOT NULL,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
