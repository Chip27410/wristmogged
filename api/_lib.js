import { timingSafeEqual } from 'node:crypto';

export const clean = (s, max) =>
  String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

export function isAdmin(req) {
  const key = process.env.ADMIN_KEY || '';
  const given = String(req.headers['x-admin-key'] || '');
  if (key.length < 8 || given.length !== key.length) return false;
  return timingSafeEqual(Buffer.from(given), Buffer.from(key));
}

export async function readJson(url) {
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error('read failed');
  return r.json();
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
