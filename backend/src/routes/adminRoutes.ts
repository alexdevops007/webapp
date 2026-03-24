import { Router } from 'express';

export const adminRoutes = Router();

adminRoutes.get('/platform/health', (_req, res) => {
  res.json({
    api: 'ok',
    queue: 'degraded',
    storage: 'ok',
    database: 'ok',
    checkedAt: new Date().toISOString(),
  });
});

adminRoutes.get('/platform/tenants/plans', (_req, res) => {
  res.json({
    tenants: [
      { name: 'Bongisa School Pilot', plan: 'SME', monthlyUsd: 99, feePercent: 1.2 },
      { name: 'Residence Kasa-Vubu', plan: 'Micro', monthlyUsd: 29, feePercent: 1.8 },
    ],
  });
});
