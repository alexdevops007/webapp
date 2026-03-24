import { Router } from 'express';
import { db } from '../repositories/inMemoryDb.js';

export const agentRoutes = Router();

agentRoutes.post('/offline-sync/push', (req, res) => {
  const events = Array.isArray(req.body?.events) ? req.body.events : [];
  const stamped = events.map((event: Record<string, unknown>) => ({
    ...event,
    pushedAt: new Date().toISOString(),
  }));

  db.offlineQueue.push(...stamped);

  res.json({
    accepted: stamped.length,
    queueDepth: db.offlineQueue.length,
  });
});

agentRoutes.get('/offline-sync/queue', (_req, res) => {
  res.json({ items: db.offlineQueue.slice(-100) });
});
