import { Router } from 'express';

export const notificationRoutes = Router();

notificationRoutes.post('/notifications/reminders/run', (_req, res) => {
  const jobs = [
    { channel: 'whatsapp', status: 'queued', template: 'due_soon' },
    { channel: 'sms', status: 'queued', template: 'overdue_warning' },
    { channel: 'email', status: 'queued', template: 'receipt_share' },
  ];

  res.json({
    executedAt: new Date().toISOString(),
    jobs,
  });
});
