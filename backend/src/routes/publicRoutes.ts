import { Router } from 'express';
import { verifyReceipt } from '../services/paymentService.js';

export const publicRoutes = Router();

publicRoutes.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'bongisa-api',
    timestamp: new Date().toISOString(),
  });
});

publicRoutes.get('/receipts/:reference/verify', (req, res) => {
  const result = verifyReceipt(req.params.reference);
  if (!result) {
    return res.status(404).json({ ok: false, message: 'Receipt not found' });
  }

  return res.json({ ok: true, ...result });
});
