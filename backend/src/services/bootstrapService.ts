import { v4 as uuid } from 'uuid';
import { db } from '../repositories/inMemoryDb.js';

export const bootstrapData = () => {
  if (db.organizations.size > 0) return;

  const orgId = uuid();
  db.organizations.set(orgId, {
    id: orgId,
    name: 'Bongisa School Pilot',
    vertical: 'school',
    status: 'active',
  });

  const customerId = uuid();
  db.customers.set(customerId, {
    id: customerId,
    organizationId: orgId,
    fullName: 'Famille Matondo',
    phone: '+243810000001',
  });

  const obligationId = uuid();
  db.obligations.set(obligationId, {
    id: obligationId,
    organizationId: orgId,
    customerId,
    reference: 'OBL-BOOT-0001',
    totalAmount: 450000,
    paidAmount: 120000,
    dueDate: '2026-04-05',
    status: 'partially_paid',
  });
};
