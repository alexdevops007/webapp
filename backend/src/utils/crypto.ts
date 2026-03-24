import { createHash } from 'node:crypto';

export const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

export const signReceiptPayload = (payload: string, secret: string) => sha256(`${payload}:${secret}`);
