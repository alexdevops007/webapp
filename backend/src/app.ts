import cors from 'cors';
import express from 'express';
import { z } from 'zod';
import { bootstrapData } from './services/bootstrapService.js';
import { publicRoutes } from './routes/publicRoutes.js';
import { backofficeRoutes } from './routes/backofficeRoutes.js';
import { agentRoutes } from './routes/agentRoutes.js';
import { notificationRoutes } from './routes/notificationRoutes.js';
import { adminRoutes } from './routes/adminRoutes.js';

bootstrapData();

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1', publicRoutes);
app.use('/api/v1', backofficeRoutes);
app.use('/api/v1', agentRoutes);
app.use('/api/v1', notificationRoutes);
app.use('/api/v1', adminRoutes);

app.post('/api/v1/auth/login', (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  });
  const payload = schema.parse(req.body);

  res.json({
    accessToken: `access_${Buffer.from(payload.email).toString('base64')}`,
    refreshToken: `refresh_${Date.now()}`,
    user: { email: payload.email, role: 'admin' },
  });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = error instanceof Error ? error.message : 'Unexpected error';
  res.status(400).json({ ok: false, message });
});
